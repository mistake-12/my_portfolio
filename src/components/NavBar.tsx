"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { disciplines, type DisciplineId } from "@/data/disciplines";
import { getOverviewWorks } from "@/data/works";
import { scrollToCategory, scrollToStage } from "@/lib/scrollToCategory";

export type PortfolioMode = "flight" | "overview";

export interface NavBarProps {
  mode: PortfolioMode;
  onModeChange?: (mode: PortfolioMode) => void;
  visible?: boolean;
}

export const OVERVIEW_DISCIPLINE_EVENT = "jm:overview-discipline";

const LEFT_BRACKET_BASE =
  "inline-block transition-transform duration-300 group-hover:-translate-x-[4px] md:group-hover:-translate-x-[7px]";

const RIGHT_BRACKET_BASE =
  "inline-block transition-transform duration-300 group-hover:translate-x-[4px] md:group-hover:translate-x-[7px]";

const LABEL_BASE =
  "inline-block transition-all duration-300 md:group-hover:tracking-[0.45em]";

export default function NavBar({
  mode,
  onModeChange,
  visible,
}: NavBarProps) {
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [menuPos, setMenuPos] = useState<{ top: number; left: number } | null>(
    null,
  );

  const navRef = useRef<HTMLElement>(null);
  const dropdownTriggerRef = useRef<HTMLButtonElement>(null);
  const dropdownContainerRef = useRef<HTMLLIElement>(null);
  const dropdownMenuRef = useRef<HTMLDivElement>(null);
  const openedByHoverRef = useRef(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const deferredScrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  const totalWorksCount = useMemo(() => getOverviewWorks().length, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const clearDeferredScrollTimer = useCallback(() => {
    if (deferredScrollTimerRef.current !== null) {
      clearTimeout(deferredScrollTimerRef.current);
      deferredScrollTimerRef.current = null;
    }
  }, []);

  // Cleanup all timers on unmount
  useEffect(() => {
    return () => {
      clearCloseTimer();
      clearDeferredScrollTimer();
    };
  }, [clearCloseTimer, clearDeferredScrollTimer]);

  // Close dropdown automatically if NavBar becomes explicitly hidden
  useEffect(() => {
    if (visible === false && dropdownOpen) {
      setDropdownOpen(false);
    }
  }, [visible, dropdownOpen]);

  const updateMenuPosition = useCallback(() => {
    const trigger = dropdownTriggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const halfPanel = 112;
    const minLeft = halfPanel + 12;
    const maxLeft = Math.max(minLeft, window.innerWidth - halfPanel - 12);
    const clampedLeft = Math.min(
      maxLeft,
      Math.max(minLeft, rect.left + rect.width / 2),
    );
    setMenuPos({
      top: Math.round(rect.bottom),
      left: Math.round(clampedLeft),
    });
  }, []);

  // Position portaled dropdown & dismiss on outside click, Escape, or resize
  useEffect(() => {
    if (!dropdownOpen) return;

    updateMenuPosition();

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      const inTrigger =
        dropdownContainerRef.current?.contains(target) ?? false;
      const inMenu = dropdownMenuRef.current?.contains(target) ?? false;
      if (!inTrigger && !inMenu) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        dropdownTriggerRef.current?.focus();
      }
    };

    const handleResize = () => updateMenuPosition();

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [dropdownOpen, updateMenuPosition]);

  const switchMode = useCallback(
    (nextMode: PortfolioMode) => {
      setDropdownOpen(false);
      if (onModeChange) {
        onModeChange(nextMode);
        return;
      }
      if (nextMode === "flight") {
        router.push("/?mode=flight");
      } else {
        router.push("/works");
      }
    },
    [onModeChange, router],
  );

  const waitForElementAndScroll = useCallback(
    (elementId: string, onFound: () => void) => {
      clearDeferredScrollTimer();
      let attempts = 0;
      const poll = () => {
        if (document.getElementById(elementId)) {
          deferredScrollTimerRef.current = setTimeout(() => {
            deferredScrollTimerRef.current = null;
            onFound();
          }, 120);
          return;
        }
        attempts += 1;
        if (attempts < 16) {
          deferredScrollTimerRef.current = setTimeout(poll, 45);
        }
      };
      deferredScrollTimerRef.current = setTimeout(poll, 45);
    },
    [clearDeferredScrollTimer],
  );

  const handleGoHome = useCallback(() => {
    setDropdownOpen(false);
    if (mode === "flight") {
      scrollToStage(1);
      return;
    }
    if (onModeChange) {
      onModeChange("flight");
      waitForElementAndScroll("stage1", () => scrollToStage(1));
      return;
    }
    router.push("/?mode=flight");
  }, [mode, onModeChange, router, waitForElementAndScroll]);

  const handleGoAbout = useCallback(() => {
    setDropdownOpen(false);
    if (mode === "flight") {
      scrollToCategory("about");
      return;
    }
    if (onModeChange) {
      onModeChange("flight");
      waitForElementAndScroll("category-about", () =>
        scrollToCategory("about"),
      );
      return;
    }
    router.push("/?mode=flight&focus=category-about");
  }, [mode, onModeChange, router, waitForElementAndScroll]);

  const handleSelectDiscipline = useCallback(
    (disciplineId: DisciplineId) => {
      setDropdownOpen(false);

      if (mode === "flight") {
        scrollToCategory(disciplineId);
        return;
      }

      window.dispatchEvent(
        new CustomEvent<{ discipline: DisciplineId | "all" }>(
          OVERVIEW_DISCIPLINE_EVENT,
          { detail: { discipline: disciplineId } },
        ),
      );

      const rail = document.getElementById("overview-filter-rail");
      if (rail) {
        rail.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [mode],
  );

  const handleViewAllIndex = useCallback(() => {
    setDropdownOpen(false);
    if (mode === "overview") {
      window.dispatchEvent(
        new CustomEvent<{ discipline: DisciplineId | "all" }>(
          OVERVIEW_DISCIPLINE_EVENT,
          { detail: { discipline: "all" } },
        ),
      );
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    switchMode("overview");
  }, [mode, switchMode]);

  const handleMouseEnter = () => {
    clearCloseTimer();
    updateMenuPosition();
    if (!dropdownOpen) {
      openedByHoverRef.current = true;
    }
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      openedByHoverRef.current = false;
      setDropdownOpen(false);
    }, 180);
  };

  // Visibility control:
  // - Explicit boolean `visible` controls opacity/visibility directly (Overview & vertical Flight)
  // - Undefined in Overview defaults to visible
  // - Undefined in horizontal Flight hands inline opacity/visibility control to GSAP (`flightTimeline.ts`)
  const visibilityStyle: React.CSSProperties | undefined =
    typeof visible === "boolean"
      ? {
          opacity: visible ? 1 : 0,
          visibility: visible ? "visible" : "hidden",
          pointerEvents: visible ? "auto" : "none",
        }
      : mode === "overview"
        ? { opacity: 1, visibility: "visible", pointerEvents: "auto" }
        : undefined;

  const gsapHiddenClass =
    visible === undefined && mode === "flight"
      ? "motion-safe:lg:opacity-0 motion-safe:lg:invisible"
      : "";

  const visibilityTransitionClass =
    typeof visible === "boolean" ? "transition-opacity duration-300" : "";

  // Flight mode restores the signature pure floating borderless #FF4D00 bracket navigation (zero mix-blend-difference inversion)
  // Overview mode uses a whisper-thin warm paper bar (#FDF8ED/90) with crisp #141416 ink hovering to #FF4D00
  const containerModeClass =
    mode === "overview"
      ? "fixed top-0 inset-x-0 h-14 bg-[#FDF8ED]/90 backdrop-blur-sm border-b border-[#141416]/10 z-[70] flex items-center justify-center px-3"
      : "fixed top-4 sm:top-5 left-1/2 -translate-x-1/2 z-[70] max-w-[calc(100vw-16px)] text-[#FF4D00]";

  const buttonInkClass =
    mode === "overview"
      ? "text-[#141416] transition-colors hover:text-[#FF4D00]"
      : "text-[#FF4D00]";

  const bracketButtonClass = `group inline-flex items-center cursor-pointer font-mono text-[12px] sm:text-[13px] md:text-[14px] tracking-[0.06em] sm:tracking-[0.22em] md:tracking-[0.35em] font-semibold py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4D00] ${buttonInkClass}`;

  const dropdownPortal =
    mounted && dropdownOpen && menuPos
      ? createPortal(
          <div
            ref={dropdownMenuRef}
            id="nav-discipline-menu"
            role="menu"
            aria-label="作品学科分类"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
              top: `${menuPos.top}px`,
              left: `${menuPos.left}px`,
            }}
            className="pointer-events-auto fixed z-[75] -translate-x-1/2 pt-3 max-w-[calc(100vw-24px)] select-none"
          >
            <div className="flex flex-col items-center rounded-xl border border-[#141416]/10 bg-[#FDF8ED]/95 px-4 py-2 backdrop-blur-sm shadow-[0_10px_30px_rgba(20,20,22,0.08)]">
              {disciplines.map((disc) => (
                <button
                  key={disc.id}
                  type="button"
                  role="menuitem"
                  onClick={() => handleSelectDiscipline(disc.id)}
                  className="group block cursor-pointer whitespace-nowrap py-2 text-center font-mono text-[13px] md:text-[14px] font-semibold tracking-[0.22em] md:tracking-[0.3em] text-[#FF4D00] transition-colors hover:text-[#141416] focus-visible:text-[#141416] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D00]"
                >
                  <span aria-hidden="true" className={LEFT_BRACKET_BASE}>
                    「
                  </span>
                  <span className={LABEL_BASE}>&nbsp;{disc.title.zh}&nbsp;</span>
                  <span aria-hidden="true" className={RIGHT_BRACKET_BASE}>
                    」
                  </span>
                </button>
              ))}

              <div className="mt-1 w-full border-t border-[#141416]/10 pt-1 text-center">
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleViewAllIndex}
                  className="group inline-flex cursor-pointer whitespace-nowrap py-1.5 font-mono text-[12px] md:text-[13px] font-semibold tracking-[0.18em] md:tracking-[0.25em] text-[#141416] tabular-nums transition-colors hover:text-[#FF4D00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D00]"
                >
                  <span aria-hidden="true" className={LEFT_BRACKET_BASE}>
                    「
                  </span>
                  <span className={LABEL_BASE}>
                    &nbsp;全部 · {totalWorksCount}&nbsp;
                  </span>
                  <span aria-hidden="true" className={RIGHT_BRACKET_BASE}>
                    」
                  </span>
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <nav
        id="stage4-nav"
        ref={navRef}
        aria-label="主导航"
        className={`pointer-events-auto select-none ${containerModeClass} ${visibilityTransitionClass} ${gsapHiddenClass}`}
        style={visibilityStyle}
      >
        <ul className="flex items-center gap-2 sm:gap-5 md:gap-8 whitespace-nowrap">
          {/* 「 主页 」 */}
          <li className="shrink-0">
            <button
              type="button"
              onClick={handleGoHome}
              className={bracketButtonClass}
            >
              <span aria-hidden="true" className={LEFT_BRACKET_BASE}>
                「
              </span>
              <span className={LABEL_BASE}>
                <span className="hidden sm:inline">&nbsp;</span>主页
                <span className="hidden sm:inline">&nbsp;</span>
              </span>
              <span aria-hidden="true" className={RIGHT_BRACKET_BASE}>
                」
              </span>
            </button>
          </li>

          {/* 「 作品 」 Accessible Click + Keyboard + Pointer Dropdown (portaled outside blend context) */}
          <li
            ref={dropdownContainerRef}
            className="relative shrink-0"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button
              ref={dropdownTriggerRef}
              type="button"
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              aria-controls="nav-discipline-menu"
              onClick={(event) => {
                clearCloseTimer();
                updateMenuPosition();
                const isPointerClick = event.detail > 0;
                if (isPointerClick && openedByHoverRef.current) {
                  openedByHoverRef.current = false;
                  setDropdownOpen(true);
                  return;
                }
                openedByHoverRef.current = false;
                setDropdownOpen((prev) => !prev);
              }}
              className={bracketButtonClass}
            >
              <span aria-hidden="true" className={LEFT_BRACKET_BASE}>
                「
              </span>
              <span className={LABEL_BASE}>
                <span className="hidden sm:inline">&nbsp;</span>作品
                <span className="hidden sm:inline">&nbsp;</span>
              </span>
              <span aria-hidden="true" className={RIGHT_BRACKET_BASE}>
                」
              </span>
            </button>
          </li>

          {/* Mode Switch Slot: 「 全览 · 16 」 (Flight) ↔ 「 漫游 」 (Overview) */}
          <li className="shrink-0">
            {mode === "flight" ? (
              <button
                type="button"
                onClick={() => switchMode("overview")}
                className={`${bracketButtonClass} tabular-nums`}
              >
                <span aria-hidden="true" className={LEFT_BRACKET_BASE}>
                  「
                </span>
                <span className={LABEL_BASE}>
                  <span className="hidden sm:inline">&nbsp;</span>全览
                  <span className="hidden sm:inline">&nbsp;</span>·
                  <span className="hidden sm:inline">&nbsp;</span>
                  {totalWorksCount}
                  <span className="hidden sm:inline">&nbsp;</span>
                </span>
                <span aria-hidden="true" className={RIGHT_BRACKET_BASE}>
                  」
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => switchMode("flight")}
                className={bracketButtonClass}
              >
                <span aria-hidden="true" className={LEFT_BRACKET_BASE}>
                  「
                </span>
                <span className={LABEL_BASE}>
                  <span className="hidden sm:inline">&nbsp;</span>漫游
                  <span className="hidden sm:inline">&nbsp;</span>
                </span>
                <span aria-hidden="true" className={RIGHT_BRACKET_BASE}>
                  」
                </span>
              </button>
            )}
          </li>

          {/* 「 关于 」 */}
          <li className="shrink-0">
            <button
              type="button"
              onClick={handleGoAbout}
              className={bracketButtonClass}
            >
              <span aria-hidden="true" className={LEFT_BRACKET_BASE}>
                「
              </span>
              <span className={LABEL_BASE}>
                <span className="hidden sm:inline">&nbsp;</span>关于
                <span className="hidden sm:inline">&nbsp;</span>
              </span>
              <span aria-hidden="true" className={RIGHT_BRACKET_BASE}>
                」
              </span>
            </button>
          </li>
        </ul>
      </nav>
      {dropdownPortal}
    </>
  );
}
