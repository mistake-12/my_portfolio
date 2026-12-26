"use client";

import React from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { disciplines } from "@/data/disciplines";
import { getOverviewWorks } from "@/data/works";
import { scrollToCategory } from "@/lib/scrollToCategory";

export interface DisciplineContentProps {
  onEnterOverview?: () => void;
  totalWorks?: number;
}

export default function DisciplineContent({
  onEnterOverview,
  totalWorks,
}: DisciplineContentProps) {
  const overviewWorks = getOverviewWorks();
  const workCount = totalWorks ?? overviewWorks.length;

  const handleEnterOverview = () => {
    if (onEnterOverview) {
      onEnterOverview();
    } else if (typeof window !== "undefined") {
      window.location.assign("/works");
    }
  };

  return (
    <section
      aria-label="学科方向目录"
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-5 py-8 md:px-10 md:py-10 pb-14 sm:pb-16 motion-safe:lg:py-6 [@media(max-height:760px)_and_(min-width:1024px)]:py-4"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col">
        <div className="mb-6 flex items-center justify-between gap-4 md:mb-10 [@media(max-height:760px)_and_(min-width:1024px)]:mb-4">
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-zinc-400">
            Select Discipline
          </span>
          <span className="hidden font-mono text-xs tracking-[0.16em] text-zinc-500 sm:inline tabular-nums">
            05 TRACKS / {workCount} WORKS
          </span>
        </div>

        {/* 5 大核心学科导航行（四字对称命名 + 舒展字距与行高，匹配原版极简剧场呼吸感） */}
        <ul className="w-full border-y border-white/10 divide-y divide-white/[0.07]">
          {disciplines.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => scrollToCategory(item.id)}
                className="group/item relative flex w-full cursor-pointer items-baseline justify-between gap-4 py-[clamp(14px,2.5vh,28px)] text-left transition-colors duration-200 hover:bg-white/[0.02] focus-visible:bg-white/[0.04] [@media(max-height:760px)_and_(min-width:1024px)]:py-[12px]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#FF4D00] transition-transform duration-500 ease-out group-hover/item:scale-x-100 motion-reduce:transition-none"
                />

                <div className="flex min-w-0 items-baseline gap-6 sm:gap-8 md:gap-10">
                  <span className="flex-shrink-0 font-mono text-xs sm:text-sm text-white/45 transition-colors duration-300 group-hover/item:text-[#FF4D00] tabular-nums">
                    {item.number}
                  </span>

                  <span className="truncate font-sans font-bold tracking-[0.12em] text-white text-[clamp(1.625rem,3.6vw,3.375rem)] leading-[1.2] transition-transform duration-300 ease-out group-hover/item:translate-x-3 motion-reduce:transform-none [@media(max-height:760px)_and_(min-width:1024px)]:text-[clamp(1.5rem,2.6vw,2.4rem)]">
                    {item.title.zh}
                  </span>
                </div>

                <div className="flex flex-shrink-0 items-center gap-3 md:gap-4 self-center">
                  {item.title.en && (
                    <span className="hidden font-mono text-xs uppercase tracking-[0.2em] text-zinc-400 transition-colors duration-300 group-hover/item:text-zinc-200 md:inline">
                      {item.title.en}
                    </span>
                  )}
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className="text-zinc-400 transition-transform duration-300 group-hover/item:translate-x-1.5 group-hover/item:text-[#FF4D00]"
                  />
                </div>
              </button>
            </li>
          ))}
        </ul>

        {/* Row 00 / 底部全览入口：直达 Portfolio Overview */}
        <div className="mt-5 md:mt-7 [@media(max-height:760px)_and_(min-width:1024px)]:mt-3">
          <button
            type="button"
            onClick={handleEnterOverview}
            className="group flex w-full cursor-pointer items-center justify-between gap-4 border-b border-white/10 py-3.5 text-left transition-colors duration-200 hover:border-[#FF4D00] [@media(max-height:760px)_and_(min-width:1024px)]:py-2.5"
          >
            <div className="flex min-w-0 items-baseline gap-6 sm:gap-8 md:gap-10">
              <span className="flex-shrink-0 font-mono text-xs sm:text-sm text-[#FF4D00] tabular-nums">
                00
              </span>
              <span className="truncate font-sans text-sm sm:text-base font-medium tracking-[0.16em] text-white/85 group-hover:text-white">
                全部作品
              </span>
            </div>

            <div className="flex flex-shrink-0 items-center gap-3">
              <span className="hidden font-mono text-xs uppercase tracking-[0.18em] text-zinc-400 sm:inline tabular-nums">
                ALL {workCount} WORKS · OVERVIEW
              </span>
              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className="flex-shrink-0 text-[#FF4D00] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
              />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
