"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Compass } from "lucide-react";
import { getDisciplineById } from "@/data/disciplines";
import type { Work } from "@/data/works";
import {
  getPlateSurfaceClass,
  getWorkPreviewImage,
  getWorkSourceBadge,
} from "@/components/OverviewCard";

export interface OverviewLedgerProps {
  works: Work[];
  getDetailHref: (work: Work) => string;
  onNavigateDetail?: () => void;
  onEnterFlight?: (workSlug?: string) => void;
}

export default function OverviewLedger({
  works,
  getDetailHref,
  onNavigateDetail,
  onEnterFlight,
}: OverviewLedgerProps) {
  const [activeSlug, setActiveSlug] = useState<string | null>(
    works[0]?.slug ?? null,
  );

  const activeWork =
    works.find((w) => w.slug === activeSlug) ?? works[0] ?? null;
  const activeDiscipline = activeWork
    ? getDisciplineById(activeWork.disciplineId)
    : null;
  const activePreview = activeWork ? getWorkPreviewImage(activeWork) : null;

  return (
    <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1fr)_380px]">
      {/* Left Column: Open Hairline Index Table */}
      <div className="min-w-0">
        {/* Desktop (>=1280px) Hairline Header Row */}
        <div
          aria-hidden="true"
          className="hidden xl:grid xl:grid-cols-[86px_minmax(0,1.4fr)_136px_78px_minmax(0,1.3fr)_72px] items-center gap-4 border-b border-[#141416]/20 pb-3 pl-3 font-mono text-[12px] uppercase tracking-[0.12em] text-[#71717A]"
        >
          <span>NO.</span>
          <span>PROJECT</span>
          <span>DISCIPLINE</span>
          <span>YEAR</span>
          <span>OUTCOME / ROLE</span>
          <span className="text-right">PROOF</span>
        </div>

        {/* Tablet (768px..1279px) Hairline Header Row */}
        <div
          aria-hidden="true"
          className="hidden md:grid xl:hidden md:grid-cols-[72px_minmax(0,1.5fr)_130px_76px_minmax(0,1.2fr)_64px] items-center gap-4 border-b border-[#141416]/20 pb-3 pl-3 font-mono text-[12px] uppercase tracking-[0.12em] text-[#71717A]"
        >
          <span>PLATE</span>
          <span>PROJECT</span>
          <span>DISCIPLINE</span>
          <span>YEAR</span>
          <span>OUTCOME / ROLE</span>
          <span className="text-right">PROOF</span>
        </div>

        {/* Ledger Rows */}
        <div role="list" aria-label="作品目录索引列表">
          {works.map((work) => {
            const disc = getDisciplineById(work.disciplineId);
            const isActive = activeWork?.slug === work.slug;
            const preview = getWorkPreviewImage(work);
            const sourceBadge = getWorkSourceBadge(work);
            const surfaceClass = getPlateSurfaceClass(preview.surfaceTone);
            const href = getDetailHref(work);

            return (
              <div key={work.id} role="listitem">
                <Link
                  href={href}
                  onClick={onNavigateDetail}
                  onMouseEnter={() => setActiveSlug(work.slug)}
                  onFocus={() => setActiveSlug(work.slug)}
                  data-overview-card
                  data-work-slug={work.slug}
                  className={`group block border-b border-[#141416]/10 border-l-2 py-4 pl-3 pr-2 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF4D00] ${
                    isActive
                      ? "border-l-[#FF4D00] bg-[#FFFDF8]/85"
                      : "border-l-transparent hover:bg-[#FFFDF8]/55"
                  }`}
                >
                  {/* Desktop (>=1280px): 6-Column Hairline Table Row */}
                  <div className="hidden xl:grid xl:grid-cols-[86px_minmax(0,1.4fr)_136px_78px_minmax(0,1.3fr)_72px] items-center gap-4">
                    <span className="font-mono text-[12px] tabular-nums text-[#71717A]">
                      {work.serial}
                    </span>

                    <div className="min-w-0">
                      <div className="truncate text-[15px] font-bold leading-snug text-[#141416] transition-colors group-hover:text-[#D93E00]">
                        {work.title.zh}
                      </div>
                      {work.title.en && (
                        <div className="mt-0.5 truncate font-mono text-[12px] text-[#71717A]">
                          {work.title.en}
                        </div>
                      )}
                    </div>

                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: disc.keylineColor }}
                        aria-hidden="true"
                      />
                      <span className="truncate text-[13px] text-[#52525B]">
                        {disc.title.zh}
                      </span>
                    </div>

                    <span className="font-mono text-[12px] tabular-nums text-[#52525B]">
                      {work.year}
                    </span>

                    <div className="min-w-0">
                      <p className="text-[13px] leading-[1.45] text-[#52525B] line-clamp-2">
                        {work.highlightMetric ?? work.metadata.role.zh}
                      </p>
                    </div>

                    <div className="flex items-center justify-end gap-1.5">
                      <span className="rounded-full border border-[#141416]/10 bg-[#FFFDF8] px-2 py-0.5 font-mono text-[12px] leading-none text-[#52525B]">
                        {sourceBadge}
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-[12px] font-bold text-[#D93E00] transition-transform duration-150 group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </div>
                  </div>

                  {/* Tablet (768px..1279px): Inline 72x48 Thumbnail + Structured Columns */}
                  <div className="hidden md:grid xl:hidden md:grid-cols-[72px_minmax(0,1.5fr)_130px_76px_minmax(0,1.2fr)_64px] items-center gap-4">
                    <div
                      data-media-frame
                      className={`h-[48px] w-[72px] shrink-0 overflow-hidden rounded-[6px] border border-[#141416]/10 ${surfaceClass}`}
                    >
                      {preview.src && (
                        <img
                          src={preview.src}
                          alt={preview.alt}
                          loading="lazy"
                          decoding="async"
                          className={`h-full w-full ${
                            preview.fit === "contain"
                              ? "object-contain p-1"
                              : "object-cover"
                          }`}
                        />
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="font-mono text-[12px] tabular-nums text-[#71717A]">
                        {work.serial}
                      </div>
                      <div className="truncate text-[15px] font-bold leading-snug text-[#141416] group-hover:text-[#D93E00]">
                        {work.title.zh}
                      </div>
                    </div>

                    <div className="flex min-w-0 items-center gap-1.5">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: disc.keylineColor }}
                        aria-hidden="true"
                      />
                      <span className="truncate text-[13px] text-[#52525B]">
                        {disc.title.zh}
                      </span>
                    </div>

                    <span className="font-mono text-[12px] tabular-nums text-[#52525B]">
                      {work.year}
                    </span>

                    <p className="text-[13px] leading-[1.45] text-[#52525B] line-clamp-2">
                      {work.highlightMetric ?? work.metadata.role.zh}
                    </p>

                    <div className="flex items-center justify-end gap-1 font-mono text-[12px] font-bold text-[#D93E00]">
                      <span>{sourceBadge}</span>
                      <span aria-hidden="true">→</span>
                    </div>
                  </div>

                  {/* Mobile (<768px): Compact Flex Row with 72x48 Thumbnail & Zero Horizontal Bleed */}
                  <div className="flex items-start gap-3.5 md:hidden">
                    <div
                      data-media-frame
                      className={`mt-0.5 h-[48px] w-[72px] shrink-0 overflow-hidden rounded-[6px] border border-[#141416]/10 ${surfaceClass}`}
                    >
                      {preview.src && (
                        <img
                          src={preview.src}
                          alt={preview.alt}
                          loading="lazy"
                          decoding="async"
                          className={`h-full w-full ${
                            preview.fit === "contain"
                              ? "object-contain p-1"
                              : "object-cover"
                          }`}
                        />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-mono text-[12px] text-[#71717A]">
                        <span className="tabular-nums">{work.serial}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: disc.keylineColor }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{disc.title.zh}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{work.year}</span>
                      </div>

                      <div className="mt-1 text-[15px] font-bold leading-snug text-[#141416] line-clamp-2 group-hover:text-[#D93E00]">
                        {work.title.zh}
                      </div>

                      <p className="mt-1 text-[13px] leading-[1.45] text-[#52525B] line-clamp-1">
                        {work.highlightMetric ?? work.tagline.zh}
                      </p>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="rounded-full border border-[#141416]/10 bg-[#FFFDF8] px-2 py-0.5 font-mono text-[12px] leading-none text-[#52525B]">
                          {sourceBadge}
                        </span>
                        <span className="font-mono text-[12px] font-bold text-[#D93E00]">
                          详情 →
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Column (>=1280px): Dedicated Docked Sticky Preview Plate — Mathematically Zero Overlap */}
      {activeWork && activeDiscipline && activePreview && (
        <aside
          aria-label="当前聚焦作品预览"
          className="hidden xl:block sticky top-28"
        >
          <div className="rounded-[14px] border border-[#141416]/10 bg-[#FFFDF8] p-5 shadow-[0_8px_28px_rgba(20,20,22,0.06)]">
            {/* Pure aspect-[16/10] Media Plate — ZERO text overlaid */}
            <Link
              href={getDetailHref(activeWork)}
              onClick={onNavigateDetail}
              aria-label={`查看「${activeWork.title.zh}」详情`}
              className="block overflow-hidden rounded-[10px] border border-[#141416]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D00]"
            >
              <div
                data-media-frame
                className={`relative aspect-[16/10] w-full overflow-hidden ${getPlateSurfaceClass(
                  activePreview.surfaceTone,
                )}`}
              >
                {activePreview.src && (
                  <img
                    src={activePreview.src}
                    alt={activePreview.alt}
                    decoding="async"
                    style={
                      activePreview.focalPoint
                        ? { objectPosition: activePreview.focalPoint }
                        : undefined
                    }
                    className={`h-full w-full transition-transform duration-500 ease-[var(--ease-elegant)] hover:scale-[1.03] ${
                      activePreview.fit === "contain"
                        ? "object-contain p-2.5"
                        : "object-cover"
                    }`}
                  />
                )}
              </div>
            </Link>

            {/* Meta Kicker */}
            <div className="mt-4 flex items-center justify-between gap-2 font-mono text-[12px] text-[#71717A]">
              <div className="flex min-w-0 items-center gap-1.5">
                <span className="tabular-nums">{activeWork.serial}</span>
                <span aria-hidden="true">·</span>
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: activeDiscipline.keylineColor }}
                  aria-hidden="true"
                />
                <span className="truncate">{activeDiscipline.title.zh}</span>
              </div>
              <span className="shrink-0 tabular-nums">{activeWork.year}</span>
            </div>

            {/* Title */}
            <h3 className="mt-1.5 text-[18px] font-bold leading-snug text-[#141416]">
              {activeWork.title.zh}
            </h3>
            {activeWork.title.en && (
              <p className="mt-0.5 truncate font-mono text-[12px] text-[#71717A]">
                {activeWork.title.en}
              </p>
            )}

            {/* 3-line Summary */}
            <p className="mt-2.5 text-[14px] leading-[1.6] text-[#52525B] line-clamp-3">
              {activeWork.summary.zh}
            </p>

            {/* Top 2 Quantitative Metrics */}
            {activeWork.caseStudy.outcomes.length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-4 border-y border-[#141416]/10 py-3">
                {activeWork.caseStudy.outcomes.slice(0, 2).map((metric) => (
                  <div key={metric.label.zh} className="min-w-0">
                    <div className="font-mono text-[18px] font-bold leading-tight tabular-nums text-[#D93E00]">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-[12px] leading-snug text-[#52525B] line-clamp-2">
                      {metric.label.zh}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Tools */}
            {activeWork.metadata.tools.length > 0 && (
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {activeWork.metadata.tools.slice(0, 6).map((tool) => (
                  <span
                    key={tool}
                    className="rounded border border-[#141416]/10 bg-[#FDF8ED] px-2 py-0.5 font-mono text-[12px] text-[#52525B]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            )}

            {/* Dual Action Buttons */}
            <div className="mt-5 flex flex-col gap-2">
              <Link
                href={getDetailHref(activeWork)}
                onClick={onNavigateDetail}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#141416] px-4 py-2.5 font-mono text-[12px] font-bold text-[#FDF8ED] transition-colors hover:bg-[#FF4D00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D00]"
              >
                <span>阅读完整案例</span>
                <span aria-hidden="true">→</span>
              </Link>

              {activeWork.flight.showInFlight && onEnterFlight && (
                <button
                  type="button"
                  onClick={() => onEnterFlight(activeWork.slug)}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#141416]/20 bg-transparent px-4 py-2 font-mono text-[12px] font-medium text-[#141416] transition-colors hover:border-[#FF4D00] hover:text-[#D93E00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D00]"
                >
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>在漫游中定位</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
