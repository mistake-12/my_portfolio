"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const SESSION_KEY = "jm_loaded";
const MIN_REVEAL_MS = 450;
const MAX_TIMEOUT_MS = 1500;
const FADE_DURATION_MS = 400;
const FONTS_CAP_MS = 600;

type LoadingPhase = "idle" | "showing" | "fading" | "done";

function hasLoadedInSession(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function markLoadedInSession(): void {
  try {
    sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

export default function LoadingScreen() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<LoadingPhase>("idle");
  const [progress, setProgress] = useState(0);
  const completedRef = useRef(false);

  useEffect(() => {
    if (pathname !== "/") {
      setPhase("done");
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const mode = params.get("mode");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (mode === "overview" || hasLoadedInSession() || reducedMotion) {
      markLoadedInSession();
      setPhase("done");
      return;
    }

    completedRef.current = false;
    setPhase("showing");
    setProgress(8);

    const startedAt = performance.now();
    const cleanupListeners: Array<() => void> = [];
    let fadeTimer: ReturnType<typeof setTimeout> | null = null;
    let minRevealTimer: ReturnType<typeof setTimeout> | null = null;
    let rafId = 0;
    let scanRafId = 0;

    let totalUnits = 1; // Reserve 1 unit for fonts ready
    let doneUnits = 0;
    let mediaAndFontsReady = false;
    const trackedMedia = new WeakSet<Element>();

    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      cancelAnimationFrame(rafId);
      setProgress(100);
      markLoadedInSession();
      setPhase("fading");
      fadeTimer = setTimeout(() => {
        setPhase("done");
      }, FADE_DURATION_MS);
    };

    const maybeComplete = () => {
      if (completedRef.current || !mediaAndFontsReady) return;
      const elapsed = performance.now() - startedAt;
      const remaining = Math.max(0, MIN_REVEAL_MS - elapsed);
      if (remaining === 0) {
        finish();
      } else if (!minRevealTimer) {
        minRevealTimer = setTimeout(finish, remaining);
      }
    };

    const markUnitDone = () => {
      if (completedRef.current) return;
      doneUnits = Math.min(totalUnits, doneUnits + 1);
      const mediaPct = Math.round((doneUnits / totalUnits) * 100);
      setProgress((prev) => Math.max(prev, Math.min(96, mediaPct)));
      if (doneUnits >= totalUnits) {
        mediaAndFontsReady = true;
        maybeComplete();
      }
    };

    const trackCriticalMedia = () => {
      const nodes = document.querySelectorAll<
        HTMLImageElement | HTMLVideoElement
      >(
        'img[data-preload="critical"], video[data-preload="critical"], [data-preload="critical"] img, [data-preload="critical"] video'
      );

      nodes.forEach((el) => {
        if (trackedMedia.has(el)) return;
        trackedMedia.add(el);
        totalUnits += 1;

        let settled = false;
        const onSettled = () => {
          if (settled) return;
          settled = true;
          markUnitDone();
        };

        if (el.tagName === "VIDEO") {
          const video = el as HTMLVideoElement;
          if (video.readyState >= 2) {
            onSettled();
          } else {
            const events = [
              "loadeddata",
              "canplay",
              "error",
              "abort",
              "stalled",
            ] as const;
            events.forEach((evt) => {
              video.addEventListener(evt, onSettled, { once: true });
            });
            cleanupListeners.push(() => {
              events.forEach((evt) => {
                video.removeEventListener(evt, onSettled);
              });
            });
          }
        } else {
          const img = el as HTMLImageElement;
          if (img.complete) {
            onSettled();
          } else {
            const events = ["load", "error", "abort"] as const;
            events.forEach((evt) => {
              img.addEventListener(evt, onSettled, { once: true });
            });
            cleanupListeners.push(() => {
              events.forEach((evt) => {
                img.removeEventListener(evt, onSettled);
              });
            });
          }
        }
      });
    };

    // Scan immediately and once after initial client paint for Suspense children
    trackCriticalMedia();
    scanRafId = requestAnimationFrame(() => {
      if (!completedRef.current) {
        trackCriticalMedia();
      }
    });

    // Smooth visual progress ramp during the 450ms crisp brand reveal
    const tickProgress = (now: number) => {
      if (completedRef.current) return;
      const ratio = Math.min(1, (now - startedAt) / MIN_REVEAL_MS);
      const eased = 1 - Math.pow(1 - ratio, 3);
      const target = Math.round(8 + eased * 84);
      setProgress((prev) => Math.max(prev, target));
      if (ratio < 1) {
        rafId = requestAnimationFrame(tickProgress);
      }
    };
    rafId = requestAnimationFrame(tickProgress);

    // Track fonts readiness with a bounded fallback cap
    let fontsSettled = false;
    const settleFonts = () => {
      if (fontsSettled) return;
      fontsSettled = true;
      markUnitDone();
    };
    const fontsCapTimer = setTimeout(settleFonts, FONTS_CAP_MS);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(settleFonts).catch(settleFonts);
    } else {
      settleFonts();
    }

    // Hard maximum cap: never block past 1500ms under any condition
    const hardTimeout = setTimeout(finish, MAX_TIMEOUT_MS);

    return () => {
      completedRef.current = true;
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(scanRafId);
      clearTimeout(fontsCapTimer);
      clearTimeout(hardTimeout);
      if (minRevealTimer) clearTimeout(minRevealTimer);
      if (fadeTimer) clearTimeout(fadeTimer);
      cleanupListeners.forEach((dispose) => dispose());
    };
  }, [pathname]);

  if (pathname !== "/" || phase === "idle" || phase === "done") {
    return null;
  }

  const isFading = phase === "fading";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="页面加载中"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{
        backgroundColor: "var(--surface-theater, #2E2E2E)",
        opacity: isFading ? 0 : 1,
        pointerEvents: isFading ? "none" : "auto",
        transition: `opacity ${FADE_DURATION_MS}ms cubic-bezier(0.16, 1, 0.3, 1)`,
      }}
    >
      <p className="mb-5 font-mono text-xs tracking-[0.28em] text-white uppercase">
        JONY MA.
      </p>

      <div
        className="w-[200px] h-[1.5px] rounded-full overflow-hidden"
        style={{ backgroundColor: "rgba(255, 255, 255, 0.16)" }}
      >
        <div
          className="h-full rounded-full"
          style={{
            width: `${progress}%`,
            background:
              "linear-gradient(90deg, var(--accent-brand, #FF4D00) 0%, #FFFFFF 100%)",
            transition: "width 180ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />
      </div>

      <p className="mt-3 font-mono text-xs tabular-nums tracking-wider text-zinc-400">
        {progress}%
      </p>
    </div>
  );
}
