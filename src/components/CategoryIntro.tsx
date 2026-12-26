"use client";

import React, { useEffect, useRef, useState } from "react";
import { CLOUD_SYMBOLS } from "@/components/Clouds";

export interface CloudSlot {
  left?: string;
  right?: string;
  top?: string;
  bottom?: string;
  scale?: number;
  delay?: number;
}

export interface CategoryIntroProps {
  id?: string;
  title: string;
  subtitle?: string;
  bgColor?: string;
  accentColor?: string;
  textPosition?: "center" | "top-left" | "top-right";
  hideLine?: boolean;
  cloudSlots?: CloudSlot[];
  eyebrow?: string;
  cloudVariantOffset?: number;
}

const defaultCloudSlots: CloudSlot[] = [
  { left: "4%", top: "10%", scale: 1.38, delay: 0 },
  { right: "7%", top: "18%", scale: 0.72, delay: 5 },
  { right: "9%", bottom: "12%", scale: 1.12, delay: 8 },
];

function renderChapterChars(
  text: string,
  stepMs = 30,
  maxDelayMs = 420,
): React.ReactNode {
  const tokens = text.split(/(\s+)/);
  let charIndex = 0;

  return tokens.map((token, tIdx) => {
    if (!token) return null;
    if (/^\s+$/.test(token)) {
      return <React.Fragment key={`sp-${tIdx}`}> </React.Fragment>;
    }

    const chars = Array.from(token);
    const isLatinWord = /^[A-Za-z0-9._/+:·-]+$/.test(token) && chars.length > 1;

    const charNodes = chars.map((ch, cIdx) => {
      const delay = Math.min(charIndex * stepMs, maxDelayMs);
      charIndex += 1;
      return (
        <span
          key={`ch-${tIdx}-${cIdx}`}
          className="unseen-char"
          style={{ "--char-delay": `${delay}ms` } as React.CSSProperties}
        >
          {ch}
        </span>
      );
    });

    if (isLatinWord) {
      return (
        <span key={`w-${tIdx}`} className="inline-block whitespace-nowrap">
          {charNodes}
        </span>
      );
    }

    return <React.Fragment key={`cjk-${tIdx}`}>{charNodes}</React.Fragment>;
  });
}

function splitSubtitleLines(text: string): string[] {
  const cleaned = text.trim();
  if (!cleaned) return [];
  const parts = cleaned
    .split(/(?<=[。！？；\n])|(?<=——)|(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length > 1) return parts.slice(0, 3);
  return [cleaned];
}

export default function CategoryIntro({
  id,
  title,
  subtitle,
  bgColor = "#2E2E2E",
  accentColor = "#FFFFFF",
  textPosition = "center",
  hideLine = false,
  cloudSlots,
  eyebrow,
  cloudVariantOffset = 0,
}: CategoryIntroProps) {
  const ruleColor = accentColor === "#FFFFFF" ? "#FF4D00" : accentColor;
  const clouds =
    cloudSlots && cloudSlots.length > 0 ? cloudSlots : defaultCloudSlots;
  const subtitleLines = subtitle ? splitSubtitleLines(subtitle) : [];

  const [visible, setVisible] = useState(false);
  const elRef = useRef<HTMLElement>(null);
  const visibleRef = useRef(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) {
      visibleRef.current = true;
      setVisible(true);
      return;
    }

    const el = elRef.current;
    if (!el) return;

    let revealTimer: ReturnType<typeof setTimeout> | null = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !visibleRef.current) {
          visibleRef.current = true;
          revealTimer = setTimeout(() => {
            setVisible(true);
          }, 120);
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (revealTimer !== null) {
        clearTimeout(revealTimer);
      }
    };
  }, []);

  const positionClasses =
    textPosition === "top-right"
      ? "items-start justify-end text-right"
      : textPosition === "top-left"
        ? "items-start justify-start text-left"
        : "items-center justify-center text-center";

  const contentAlignClasses =
    textPosition === "top-right"
      ? "ml-auto items-end text-right"
      : textPosition === "top-left"
        ? "mr-auto items-start text-left"
        : "mx-auto items-center text-center";

  return (
    <section
      id={id}
      ref={elRef}
      data-category-intro
      className={`relative flex w-full min-h-[42vh] flex-shrink-0 overflow-hidden px-6 py-16 md:px-12 md:py-24 motion-safe:lg:h-[100dvh] motion-safe:lg:min-h-0 motion-safe:lg:w-screen motion-safe:lg:px-16 motion-safe:lg:pt-[var(--hud-top)] motion-safe:lg:pb-[var(--hud-bottom)] ${positionClasses} ${
        visible ? "is-visible" : ""
      }`}
    >
      {/* 背景层 */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0"
        style={{ backgroundColor: bgColor }}
      />

      {/* 装饰云：暗底 2D 建筑线框 / 叠纸云（保持 3 朵不增加数量），严格置于文字下方 z-[1] */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      >
        {clouds.map((c, i) => {
          const meta =
            CLOUD_SYMBOLS[(cloudVariantOffset + i * 2) % CLOUD_SYMBOLS.length];
          return (
            <div
              key={`cat-cloud-${i}`}
              data-cloud
              className="absolute opacity-60 sm:opacity-75 lg:opacity-85"
              style={{
                left: c.left,
                right: c.right,
                top: c.top,
                bottom: c.bottom,
                width: Math.round(meta.baseW * 0.9 * (c.scale ?? 1)),
                height: Math.round(meta.baseH * 0.9 * (c.scale ?? 1)),
                transform: i % 2 === 1 ? "scaleX(-1)" : undefined,
              }}
            >
              <svg
                viewBox={meta.viewBox}
                className="animate-cloud-drift h-full w-full"
                style={
                  {
                    animationDuration: `${30 + i * 6}s`,
                    animationDelay: `-${c.delay ?? 0}s`,
                    "--drift-x": `${14 + i * 6}px`,
                  } as React.CSSProperties
                }
              >
                <use href={meta.darkHref} />
              </svg>
            </div>
          );
        })}
      </div>

      {/* 极简建筑结构几何线（z-[2]） */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
      >
        <div
          className="absolute rounded-full opacity-[0.07]"
          style={{
            width: "56vw",
            height: "56vw",
            right: "-18vw",
            top: "-18vw",
            border: `2px solid ${ruleColor}`,
          }}
        />
        <div
          className="absolute opacity-[0.12]"
          style={{
            left: "8vw",
            bottom: "18%",
            width: "26vw",
            height: "1px",
            backgroundColor: ruleColor,
          }}
        />
        <div
          className="absolute opacity-[0.12]"
          style={{
            left: "8vw",
            bottom: "calc(18% + 8px)",
            width: "16vw",
            height: "1px",
            backgroundColor: ruleColor,
          }}
        />
      </div>

      {/* 章节文字层（z-10，Unseen Studio 3D 铰链字降 + 3D 深度副标，降级为 H2 保持单 H1） */}
      <div
        className={`relative z-10 flex max-w-4xl flex-col ${contentAlignClasses}`}
      >
        {eyebrow && (
          <span className="unseen-eyebrow mb-4 font-mono text-xs uppercase tracking-[0.22em] text-zinc-400">
            {eyebrow}
          </span>
        )}

        <h2
          aria-label={title}
          className="unseen-title-wrap font-sans font-black leading-[1.12] tracking-[0.08em] text-[clamp(2.25rem,5.5vw,5.25rem)]"
          style={{ color: accentColor }}
        >
          <span aria-hidden="true">{renderChapterChars(title, 30, 420)}</span>
        </h2>

        {subtitle && (
          <p
            aria-label={subtitle}
            className="unseen-body-stage mt-5 max-w-[62ch] font-sans text-[clamp(0.9375rem,1.05vw,1.0625rem)] leading-[1.72] text-zinc-300 md:mt-7"
          >
            {subtitleLines.map((line, idx) => (
              <span
                key={`sub-${idx}`}
                aria-hidden="true"
                className="unseen-line"
                style={{ "--line-delay": `${140 + idx * 100}ms` } as React.CSSProperties}
              >
                {line}
              </span>
            ))}
          </p>
        )}

        {!hideLine && (
          <div aria-hidden="true" className="unseen-cta mt-8 md:mt-12">
            <div
              className="h-px w-16"
              style={{
                backgroundColor: ruleColor,
                opacity: 0.7,
              }}
            />
          </div>
        )}
      </div>
    </section>
  );
}
