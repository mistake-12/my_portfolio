"use client";

import React from "react";
import type { AboutCard } from "@/data/about-cards";

export interface AboutCardProps {
  card: AboutCard;
}

export default function AboutMeCard({ card }: AboutCardProps) {
  const cardNumber = parseInt(card.id.slice(2), 10) || 1;
  const floatDelay = `${cardNumber * 0.8}s`;
  const floatDuration = `${4 + cardNumber * 0.5}s`;

  const cardVars = {
    "--u-about": "var(--u, clamp(0.62px, calc(100dvh / 1080), 1.45px))",
    "--card-tilt": `${card.tilt}deg`,
    "--about-card-w": "clamp(310px, calc(430 * var(--u-about)), 540px)",
    "--about-edge": "calc(24 * var(--u-about))",
    "--about-pad": "clamp(20px, calc(32 * var(--u-about)), 40px)",
    "--about-emoji-size": "clamp(28px, calc(38 * var(--u-about)), 48px)",
    "--about-title-size": "clamp(19px, calc(25 * var(--u-about)), 32px)",
    "--about-year-size": "clamp(18px, calc(24 * var(--u-about)), 30px)",
    "--about-body-size": "clamp(13.5px, calc(16.5 * var(--u-about)), 21px)",
    "--about-tag-size": "clamp(12px, calc(14 * var(--u-about)), 17px)",
  } as React.CSSProperties;

  return (
    <article
      id={`about-card-${card.id}`}
      data-about-card
      style={cardVars}
      className={`relative z-[3] w-full max-w-[520px] flex-shrink-0 pointer-events-auto motion-safe:lg:w-[var(--about-card-w)] motion-safe:lg:max-w-none ${
        card.position === "above"
          ? "motion-safe:lg:self-start motion-safe:lg:mt-[var(--about-edge)]"
          : "motion-safe:lg:self-end motion-safe:lg:mb-[var(--about-edge)]"
      }`}
    >
      <div
        className="animate-about-card-float w-full"
        style={{
          animationDuration: floatDuration,
          animationDelay: floatDelay,
        }}
      >
        <div className="w-full rounded-[24px] border border-white/15 bg-[#353538]/[0.92] p-6 shadow-[0_18px_40px_rgba(0,0,0,0.34)] backdrop-blur-md md:p-7 motion-safe:lg:p-[var(--about-pad)] motion-safe:lg:[transform:rotate(var(--card-tilt))]">
          {/* 顶部图标 + 经典大号半透明等宽年份 */}
          <div className="mb-3 flex items-start justify-between gap-3">
            <span
              aria-hidden="true"
              className="select-none text-3xl leading-none motion-safe:lg:[font-size:var(--about-emoji-size)]"
            >
              {card.emoji}
            </span>
            {card.year && (
              <span
                className="font-mono text-lg font-light tracking-[0.05em] tabular-nums motion-safe:lg:[font-size:var(--about-year-size)]"
                style={{ color: "rgba(255, 255, 255, 0.22)" }}
              >
                {card.year}
              </span>
            )}
          </div>

          {/* 卡片标题 */}
          <h3 className="mb-3 font-sans text-xl font-bold leading-[1.25] tracking-[0.02em] text-white motion-safe:lg:[font-size:var(--about-title-size)]">
            {card.title}
          </h3>

          {/* 正文描述 */}
          <p className="mb-5 font-sans text-sm leading-[1.7] text-white/80 motion-safe:lg:[font-size:var(--about-body-size)]">
            {card.description}
          </p>

          {/* 关键词标签（经典国际橙点缀） */}
          {card.tags.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {card.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#FF4D00]/15 px-3.5 py-1 font-sans text-xs font-medium text-[#FF6B2B] motion-safe:lg:[font-size:var(--about-tag-size)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* 外链（如有） */}
          {card.link && (
            <a
              href={card.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-1 inline-flex items-center gap-2 font-mono text-sm font-semibold text-[#FF4D00] transition-colors duration-200 hover:text-white"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 16 16"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
              <span>{card.linkLabel || "GitHub"}</span>
            </a>
          )}

          {/* 底部经典国际橙细线 */}
          <div
            aria-hidden="true"
            className="mt-4 h-[2px] w-14 rounded-full bg-[#FF4D00]"
          />
        </div>
      </div>
    </article>
  );
}
