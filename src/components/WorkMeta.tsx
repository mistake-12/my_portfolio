"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getDisciplineById } from "@/data/disciplines";
import type { Work } from "@/data/works";

export interface WorkMetaProps {
  work: Work;
  index: number;
  /** Compact spacing when paired vertically with a diagram below (e.g. intersection-bridge) */
  compactSummary?: boolean;
}

function saveFlightReturnState(work: Work): void {
  try {
    sessionStorage.setItem(
      "jm_return_state",
      JSON.stringify({
        scrollY: typeof window !== "undefined" ? window.scrollY : 0,
        mode: "flight",
        anchorId: `work-${work.id}`,
        slug: work.slug,
        timestamp: Date.now(),
      }),
    );
  } catch {
    // Ignore storage access errors in restricted privacy modes.
  }
}

/**
 * Splits bilingual CJK/Latin headlines into Unseen Studio `.unseen-char` spans
 * while keeping Latin words intact inside `whitespace-nowrap` wrappers so
 * English words never break mid-word.
 */
function renderUnseenTitleChars(
  text: string,
  stepMs = 26,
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

/**
 * Splits editorial copy into 2–3 balanced clause blocks for Unseen Studio's
 * 3D perspective `.unseen-line` pop-in (`rotateX(-15deg) translate3d(25%,0,-100px)`).
 */
function splitUnseenLines(text: string, maxLines = 3): string[] {
  const cleaned = text.trim();
  if (!cleaned) return [];

  const rawParts = cleaned
    .split(/(?<=[。！？；\n])|(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  // Merge overly short leading/trailing clauses so vertical rhythm stays compact
  const merged: string[] = [];
  for (const part of rawParts) {
    if (merged.length > 0 && (part.length < 28 || merged[merged.length - 1].length < 30)) {
      merged[merged.length - 1] = `${merged[merged.length - 1]}${part}`;
    } else {
      merged.push(part);
    }
  }

  // Collapse excess clauses beyond maxLines into the last block
  while (merged.length > maxLines) {
    const tail = merged.pop()!;
    merged[merged.length - 1] = `${merged[merged.length - 1]}${tail}`;
  }

  // If still 1 long block, split gracefully at a mid-sentence comma or em-dash
  if (merged.length === 1 && cleaned.length > 72) {
    const mid = Math.floor(cleaned.length * 0.45);
    const commaRe = /[，、]|,\s+|——/g;
    let bestSplit = -1;
    let bestDist = Infinity;
    let match: RegExpExecArray | null;
    while ((match = commaRe.exec(cleaned)) !== null) {
      const pos = match.index + match[0].length;
      const dist = Math.abs(pos - mid);
      if (pos > 24 && pos < cleaned.length - 24 && dist < bestDist) {
        bestDist = dist;
        bestSplit = pos;
      }
    }
    if (bestSplit > 0) {
      return [cleaned.slice(0, bestSplit).trim(), cleaned.slice(bestSplit).trim()];
    }
  }

  return merged;
}

export default function WorkMeta({
  work,
  index,
  compactSummary = false,
}: WorkMetaProps) {
  const discipline = getDisciplineById(work.disciplineId);
  const serial =
    work.serial ||
    `ZM_${String(index + 1).padStart(2, "0")}_${work.year.slice(-2)}`;
  const detailHref = `/work/${work.slug}?from=flight&anchor=work-${work.id}`;
  const isLongTitle = work.title.zh.length > 22;
  const primaryLinks = work.links.slice(0, 2);
  const summaryLines = splitUnseenLines(work.summary.zh, compactSummary ? 2 : 3);

  const metaVars = {
    "--u-meta": "var(--u, clamp(0.62px, calc(100dvh / 1080), 1.45px))",
    "--meta-gap": compactSummary
      ? "clamp(10px, calc(16 * var(--u-meta)), 22px)"
      : "clamp(14px, calc(22 * var(--u-meta)), 30px)",
    "--meta-title-size": isLongTitle
      ? "clamp(26px, calc(42 * var(--u-meta)), 60px)"
      : compactSummary
        ? "clamp(26px, calc(42 * var(--u-meta)), 60px)"
        : "clamp(30px, calc(50 * var(--u-meta)), 68px)",
    "--meta-body-size": compactSummary
      ? "clamp(12px, calc(14.5 * var(--u-meta)), 19.5px)"
      : "clamp(12.5px, calc(15.5 * var(--u-meta)), 21px)",
    "--meta-mono-size": "clamp(12px, calc(13 * var(--u-meta)), 16px)",
  } as React.CSSProperties;

  return (
    <div
      data-meta
      style={metaVars}
      className="flex w-full flex-col gap-5 motion-safe:lg:gap-[var(--meta-gap)]"
    >
      {/* 序号胶囊 + 极简无框方括号标签（Unseen Studio scale(0.5)->1 240ms 节奏） */}
      <div className="unseen-eyebrow flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
        <span className="inline-block rounded-full border border-zinc-400/50 px-3 py-0.5 font-mono text-xs tracking-widest text-zinc-500 tabular-nums motion-safe:lg:[font-size:var(--meta-mono-size)]">
          {serial}
        </span>

        {work.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2.5">
            {work.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs uppercase tracking-wider text-zinc-500 motion-safe:lg:[font-size:var(--meta-mono-size)]"
              >
                [{tag.toLowerCase()}]
              </span>
            ))}
          </div>
        )}
      </div>

      {/* 经典国际橙主标题（Unseen Studio 3D 铰链逐字降落，aria-label 保障完整朗读） */}
      <h3
        aria-label={work.title.zh}
        className="unseen-title-wrap font-sans text-3xl font-black leading-[1.12] tracking-[0.015em] text-[#FF4D00] sm:text-4xl motion-safe:lg:[font-size:var(--meta-title-size)]"
      >
        <span aria-hidden="true">
          {renderUnseenTitleChars(work.title.zh, 26, 420)}
        </span>
      </h3>

      {/* 齐行编辑正文（Unseen Studio 3D 透视分句弹入 joe.out） */}
      <p
        aria-label={work.summary.zh}
        className={`unseen-body-stage w-full font-sans text-sm text-[#52525B] sm:text-base motion-safe:lg:[font-size:var(--meta-body-size)] ${
          compactSummary ? "leading-[1.56]" : "leading-[1.66]"
        }`}
        style={{ textAlign: "justify" }}
      >
        {summaryLines.map((line, lineIdx) => (
          <span
            key={`line-${lineIdx}`}
            aria-hidden="true"
            className="unseen-line"
            style={{ "--line-delay": `${lineIdx * 100}ms` } as React.CSSProperties}
          >
            {line}
          </span>
        ))}
      </p>

      {/* 底部细线元信息 + 极简无框国际橙箭头链接（Unseen Studio scale(0.4)->1 460ms 节奏） */}
      <div className="unseen-cta mt-1 flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-px w-8 bg-zinc-400/45" />
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-500 motion-safe:lg:[font-size:var(--meta-mono-size)]">
              {discipline.title.zh}
            </span>
          </div>
          <span className="font-mono text-xs text-zinc-500 tabular-nums motion-safe:lg:[font-size:var(--meta-mono-size)]">
            {work.year}
          </span>
        </div>

        <div className="flex flex-wrap items-baseline gap-4">
          <Link
            href={detailHref}
            onClick={() => saveFlightReturnState(work)}
            className="group inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#FF4D00] transition-colors duration-200 hover:text-[#141416] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF8ED] motion-safe:lg:[font-size:var(--meta-mono-size)]"
          >
            <span className="leading-none transition-transform duration-300 group-hover:-translate-x-[2px]">
              项目详情
            </span>
            <ArrowUpRight
              size={15}
              aria-hidden="true"
              className="inline-flex transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[1px]"
            />
          </Link>

          {primaryLinks.map((link) => (
            <a
              key={`${link.kind}-${link.url}`}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-mono text-xs font-medium uppercase tracking-wider text-[#FF4D00] transition-colors duration-200 hover:text-[#141416] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF8ED] motion-safe:lg:[font-size:var(--meta-mono-size)]"
            >
              <span className="leading-none transition-transform duration-300 group-hover:-translate-x-[2px]">
                {link.label.zh || link.label.en || link.kind}
              </span>
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="inline-flex transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[1px]"
              />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
