"use client";

import { forwardRef, useCallback, useEffect, useRef, useState } from "react";
import CapeFlyer from "@/components/CapeFlyer";
import RunnerSprite from "@/components/RunnerSprite";
import { mascotQuotes } from "@/data/mascot-quotes";
import {
  onMascotMessage,
  openRagChat,
  showMascotMessage,
} from "@/lib/mascot-events";

const characters = [
  { id: "egg", name: "潇洒哥" },
  { id: "shinchan", name: "蜡笔小新" },
  { id: "cape", name: "黑大帅" },
] as const;

export interface FlyingMascotProps {
  id?: string;
  className?: string;
  style?: React.CSSProperties;
  /** Optional explicit visibility override; leave undefined when GSAP controls opacity/visibility */
  visible?: boolean;
  /** Whether horizontal Flight track is active; when false, hides horizontal runner and shows compact bottom-right AI FAB */
  isHorizontal?: boolean;
}

const FlyingMascot = forwardRef<HTMLDivElement, FlyingMascotProps>(
  ({ id = "flying-mascot", className = "", style, visible, isHorizontal }, ref) => {
    const [bubbleMsg, setBubbleMsg] = useState("");
    const [bubbleVisible, setBubbleVisible] = useState(false);
    const [characterIndex, setCharacterIndex] = useState(() => characters.findIndex(({ id }) => id === "shinchan"));
    const character = characters[characterIndex];
    const nextCharacter = characters[(characterIndex + 1) % characters.length];
    const [bouncing, setBouncing] = useState(false);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

    const mascotElRef = useRef<HTMLDivElement | null>(null);
    const bounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const bubbleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const bubbleShowingRef = useRef(false);
    const shownIndicesRef = useRef<Set<number>>(new Set());

    // Track prefers-reduced-motion internally so vertical reduced-motion mode never shows the horizontal runner
    useEffect(() => {
      if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
        return;
      }
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      const sync = () => setPrefersReducedMotion(mq.matches);
      sync();
      if (typeof mq.addEventListener === "function") {
        mq.addEventListener("change", sync);
        return () => mq.removeEventListener("change", sync);
      }
      mq.addListener(sync);
      return () => mq.removeListener(sync);
    }, []);

    const horizontalModeActive = isHorizontal !== false && !prefersReducedMotion;

    const setMergedRef = useCallback(
      (node: HTMLDivElement | null) => {
        mascotElRef.current = node;
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref],
    );

    const pickNextQuote = useCallback((): string => {
      if (mascotQuotes.length === 0) {
        return "右键点击角色可以询问有关我的一切。";
      }
      const remaining: number[] = [];
      for (let i = 0; i < mascotQuotes.length; i++) {
        if (!shownIndicesRef.current.has(i)) {
          remaining.push(i);
        }
      }
      if (remaining.length === 0) {
        shownIndicesRef.current.clear();
        for (let i = 0; i < mascotQuotes.length; i++) {
          remaining.push(i);
        }
      }
      const chosen = remaining[Math.floor(Math.random() * remaining.length)];
      shownIndicesRef.current.add(chosen);
      return mascotQuotes[chosen];
    }, []);

    // Listen for mascot speech bubble events and clean up timers on unmount
    useEffect(() => {
      const unsubscribe = onMascotMessage((msg, force) => {
        if (!force && bubbleShowingRef.current) return;
        if (bubbleTimerRef.current) {
          clearTimeout(bubbleTimerRef.current);
          bubbleTimerRef.current = null;
        }
        bubbleShowingRef.current = true;
        setBubbleMsg(msg);
        setBubbleVisible(true);
        bubbleTimerRef.current = setTimeout(() => {
          setBubbleVisible(false);
          bubbleShowingRef.current = false;
          bubbleTimerRef.current = null;
        }, 4200);
      });

      return () => {
        unsubscribe();
        if (bubbleTimerRef.current) {
          clearTimeout(bubbleTimerRef.current);
          bubbleTimerRef.current = null;
        }
        if (bounceTimerRef.current) {
          clearTimeout(bounceTimerRef.current);
          bounceTimerRef.current = null;
        }
      };
    }, []);

    // Auto-pop random quote on timer (16–30s interval) only when horizontal desktop mascot is active & visible
    useEffect(() => {
      if (!horizontalModeActive) return;

      let timeoutId: ReturnType<typeof setTimeout> | null = null;

      const scheduleNext = () => {
        const delay = 16000 + Math.random() * 14000;
        timeoutId = setTimeout(() => {
          const el = mascotElRef.current;
          if (el && typeof window !== "undefined" && window.innerWidth >= 1024) {
            const computed = window.getComputedStyle(el);
            const isVisibleOnScreen =
              computed.display !== "none" &&
              computed.visibility !== "hidden" &&
              parseFloat(computed.opacity) > 0.5;

            if (isVisibleOnScreen && !bubbleShowingRef.current) {
              showMascotMessage(pickNextQuote());
            }
          }
          scheduleNext();
        }, delay);
      };

      scheduleNext();
      return () => {
        if (timeoutId) clearTimeout(timeoutId);
      };
    }, [horizontalModeActive, pickNextQuote]);

    const handleMascotClick = useCallback((event: React.MouseEvent) => {
      if (event.shiftKey) {
        showMascotMessage(pickNextQuote(), true);
        return;
      }
      setCharacterIndex((current) => (current + 1) % characters.length);

      setBouncing(true);
      if (bounceTimerRef.current) {
        clearTimeout(bounceTimerRef.current);
      }
      bounceTimerRef.current = setTimeout(() => {
        setBouncing(false);
        bounceTimerRef.current = null;
      }, 320);
    }, [pickNextQuote]);

    const handleContextMenu = useCallback((e: React.MouseEvent) => {
      e.preventDefault();
      openRagChat();
    }, []);

    const handleOpenChat = useCallback((e: React.MouseEvent) => {
      e.stopPropagation();
      openRagChat();
    }, []);

    const visibilityStyle: React.CSSProperties =
      visible === true
        ? { opacity: 1, visibility: "visible" }
        : visible === false
          ? { opacity: 0, visibility: "hidden", pointerEvents: "none" }
          : { opacity: 0 };

    const desktopDisplayClass = horizontalModeActive
      ? "hidden motion-safe:lg:block"
      : "hidden";
    const fabDisplayClass = horizontalModeActive
      ? "motion-safe:lg:hidden"
      : "";

    return (
      <>
        {/* ── Desktop Horizontal Flight (>= 1024px & motion-safe): Single runner ── */}
        {/* Y coordinate and [data-bubble-dir="below"] are driven smoothly along the sweeping orange wave by flightTimeline.ts */}
        <div
          ref={setMergedRef}
          id={id}
          className={`${desktopDisplayClass} group fixed left-[25vw] top-0 -translate-x-1/2 -translate-y-1/2 z-[100] pointer-events-auto select-none ${className}`}
          style={{
            ...visibilityStyle,
            ...style,
          }}
          onContextMenu={handleContextMenu}
        >
          {/* Classic centered overhead speech bubble (auto-flips below via [data-bubble-dir="below"] near top wave peaks) */}
          {bubbleVisible && (
            <div
              role="status"
              aria-live="polite"
              className="mascot-bubble pointer-events-none rounded-xl border border-white/15 bg-[#18181B]/95 px-4 py-2.5 text-[13px] leading-relaxed text-white shadow-[0_8px_24px_rgba(0,0,0,0.28)] backdrop-blur-md"
              style={{
                maxWidth: "min(340px, calc(100vw - 64px))",
                width: "max-content",
                wordBreak: "break-word",
              }}
            >
              {bubbleMsg}
              <span aria-hidden="true" className="mascot-bubble-arrow" />
            </div>
          )}

          <button
            type="button"
            onClick={handleMascotClick}
            title="点击切换角色 · Shift + 点击听彩蛋 · 右键问答"
            aria-label={`${character.name}，点击切换到${nextCharacter.name}`}
            className="mascot-trigger grid items-end justify-items-center cursor-pointer rounded-xl border-0 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] focus-visible:ring-offset-2"
          >
            <span className="js-mascot-rotation block origin-bottom">
              <span className={`block origin-bottom ${bouncing ? "animate-mascot-bounce" : ""}`}>
                <span className="runner-facing block">
                  {character.id === "cape" ? <CapeFlyer /> : <RunnerSprite character={character.id} />}
                </span>
              </span>
            </span>
          </button>

          {/* Whisper-quiet hover/focus-only bare text cue (zero box/pill) so trackpad & keyboard users can open AI Chat */}
          <button
            type="button"
            onClick={handleOpenChat}
            aria-label="右键问答，点击也可打开马子航 AI 对话"
            aria-haspopup="dialog"
            className="mascot-ai-cue pointer-events-none group-hover:pointer-events-auto group-focus-within:pointer-events-auto focus-visible:pointer-events-auto absolute left-1/2 top-[calc(100%+6px)] -translate-x-1/2 cursor-pointer whitespace-nowrap border-0 bg-transparent p-0.5 font-mono text-[11px] font-medium tracking-wider text-[#FF4D00] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 hover:text-[#141416] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] focus-visible:ring-offset-1"
            style={{
              textShadow: "0 1px 10px rgba(253, 248, 237, 0.92)",
            }}
          >
            [ 右键问答 ]
          </button>
        </div>

        {/* ── Vertical Fallback (< 1024px, reduced-motion, or isHorizontal=false): Compact Floating AI FAB ── */}
        {visible !== false && (
          <button
            type="button"
            onClick={handleOpenChat}
            aria-label="问问 AI — 打开马子航 AI 对话"
            className={`${fabDisplayClass} fixed bottom-5 right-5 z-[90] inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#18181B]/90 px-4 font-mono text-xs font-medium tracking-wider text-white shadow-[0_8px_24px_rgba(0,0,0,0.28)] backdrop-blur-md transition-colors duration-200 hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] focus-visible:ring-offset-2`}
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#FF4D00]"
            />
            <span>AI 问答</span>
          </button>
        )}
      </>
    );
  },
);

FlyingMascot.displayName = "FlyingMascot";

export default FlyingMascot;
