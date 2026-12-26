"use client";

import React from "react";
import { profile } from "@/data/profile";
import { getOverviewWorks } from "@/data/works";
import { scrollToCategory, scrollToStage } from "@/lib/scrollToCategory";

export interface WelcomeContentProps {
  onEnterOverview?: () => void;
  onJumpToAbout?: () => void;
  onJumpToWork?: () => void;
  totalWorks?: number;
}

function renderHeroChars(
  text: string,
  startDelayMs: number,
  stepMs = 35,
): React.ReactNode {
  return Array.from(text).map((ch, idx) => (
    <span
      key={`${ch}-${idx}`}
      className="unseen-hero-char"
      style={
        { "--char-delay": `${startDelayMs + idx * stepMs}ms` } as React.CSSProperties
      }
    >
      {ch === " " ? "\u00A0" : ch}
    </span>
  ));
}

export default function WelcomeContent({
  onEnterOverview,
  onJumpToAbout,
  onJumpToWork,
  totalWorks,
}: WelcomeContentProps) {
  const workCount = totalWorks ?? getOverviewWorks().length;

  const handleOverview = () => {
    if (onEnterOverview) {
      onEnterOverview();
    } else if (typeof window !== "undefined") {
      window.location.assign("/works");
    }
  };

  const handleAbout = () => {
    if (onJumpToAbout) {
      onJumpToAbout();
    } else {
      scrollToStage(2);
    }
  };

  const handleWork = () => {
    if (onJumpToWork) {
      onJumpToWork();
    } else {
      scrollToCategory("hci-ai");
    }
  };

  return (
    <section
      aria-label="欢迎页"
      className="relative flex h-full min-h-[100dvh] w-full flex-col justify-between overflow-hidden px-5 pt-6 pb-6 md:px-8 md:pt-7 md:pb-7 [@media(max-height:760px)]:pt-4 [@media(max-height:760px)]:pb-4"
    >
      {/* 顶部 Flex 导航栏（取代 absolute 四角，375px 单行零换行零碰撞） */}
      <header className="relative z-30 flex w-full items-center justify-between gap-2 sm:gap-3 select-none">
        <span className="whitespace-nowrap font-mono text-xs tracking-[0.12em] uppercase text-zinc-400 sm:tracking-[0.28em]">
          <span className="sm:hidden">[ J_M_26 ]</span>
          <span className="hidden sm:inline">[ J_M_2026 ]</span>
        </span>

        <nav aria-label="首屏快捷导航">
          <ul className="flex items-center gap-2 sm:gap-6 md:gap-8">
            <li>
              <button
                type="button"
                onClick={handleOverview}
                className="whitespace-nowrap cursor-pointer py-1 font-mono text-xs tracking-[0.08em] uppercase text-white transition-colors duration-200 hover:text-[#FF4D00] sm:tracking-[0.22em]"
              >
                <span className="sm:hidden">[ 全览 ]</span>
                <span className="hidden sm:inline">[ 全览 INDEX ]</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={handleAbout}
                className="whitespace-nowrap cursor-pointer py-1 font-mono text-xs tracking-[0.08em] uppercase text-zinc-400 transition-colors duration-200 hover:text-white sm:tracking-[0.22em]"
              >
                [ ABOUT ]
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={handleWork}
                className="whitespace-nowrap cursor-pointer py-1 font-mono text-xs tracking-[0.08em] uppercase text-zinc-400 transition-colors duration-200 hover:text-white sm:tracking-[0.22em]"
              >
                [ WORK ]
              </button>
            </li>
          </ul>
        </nav>
      </header>

      {/* 居中错落主视觉（全站唯一 H1，纯 CSS 合成器驱动 Unseen Studio 3D 铰链逐字入场，零延迟可见） */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-5xl flex-col items-center justify-center py-4 mix-blend-difference">
        <h1
          aria-label="JONY MA. — Creative Designer"
          className="flex w-full flex-col gap-2 md:gap-3"
        >
          <span
            aria-hidden="true"
            className="unseen-title-wrap unseen-always-animate block self-start pl-1 font-sans font-black tracking-tighter text-white md:pl-8"
            style={{
              fontSize: "min(var(--type-hero), 23dvh)",
              lineHeight: 0.82,
            }}
          >
            {renderHeroChars("JONY", 40, 35)}
          </span>

          <span
            aria-hidden="true"
            className="unseen-title-wrap unseen-always-animate relative z-20 block self-end pr-4 font-sans italic font-normal text-zinc-400 md:pr-24"
            style={{
              fontSize: "clamp(1.125rem, 2.3vw, 2.25rem)",
              letterSpacing: "0.06em",
            }}
          >
            {renderHeroChars("Creative Designer", 160, 22)}
          </span>

          <span
            aria-hidden="true"
            className="unseen-title-wrap unseen-always-animate block self-end pr-1 font-sans font-black tracking-tighter text-white md:pr-8"
            style={{
              fontSize: "min(var(--type-hero), 23dvh)",
              lineHeight: 0.82,
            }}
          >
            {renderHeroChars("MA.", 260, 35)}
          </span>
        </h1>
      </div>

      {/* 底部极简纯排版栏：左右分置，中央留白给 ScrollIndicator */}
      <footer className="relative z-30 flex w-full flex-col items-start gap-2.5 sm:flex-row sm:items-end sm:justify-between">
        <span className="whitespace-nowrap font-mono text-xs tracking-[0.14em] uppercase text-zinc-400 select-none">
          [ {profile.location} · 2026 ]
        </span>

        <button
          type="button"
          onClick={handleOverview}
          className="group whitespace-nowrap cursor-pointer py-1 font-mono text-xs tracking-[0.16em] uppercase text-zinc-300 transition-colors duration-200 hover:text-[#FF4D00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2E2E2E]"
        >
          [ ALL {workCount} WORKS ↗ ]
        </button>
      </footer>
    </section>
  );
}
