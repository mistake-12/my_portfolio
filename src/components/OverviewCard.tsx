"use client";

import Link from "next/link";
import { Compass } from "lucide-react";
import type { Discipline } from "@/data/disciplines";
import type { Work } from "@/data/works";

export interface WorkPreviewImage {
  src: string;
  alt: string;
  surfaceTone: Work["media"]["hero"]["surfaceTone"];
  fit: "cover" | "contain";
  focalPoint?: string;
  isVideo: boolean;
}

export function getWorkPreviewImage(work: Work): WorkPreviewImage {
  const { hero, gallery } = work.media;
  const isVideo = hero.kind === "video";
  const fallbackImage = gallery.find((item) => item.kind === "image")?.url ?? "";
  const src = isVideo ? hero.posterUrl || fallbackImage : hero.url;

  return {
    src,
    alt: hero.alt.zh,
    surfaceTone: hero.surfaceTone,
    fit: hero.fit ?? "cover",
    focalPoint: hero.focalPoint,
    isVideo,
  };
}

export function getWorkSourceBadge(work: Work): string {
  if (work.links.some((l) => l.kind === "live")) return "LIVE";
  if (work.provenance.source === "pdf-portfolio") return "PDF";
  if (work.provenance.source === "local-agy") return "原型";
  if (
    work.provenance.statusBadge?.zh.includes("上线") ||
    work.provenance.statusBadge?.zh.includes("落地")
  ) {
    return "落地";
  }
  return "案例";
}

export function getPlateSurfaceClass(
  surfaceTone: Work["media"]["hero"]["surfaceTone"],
): string {
  if (surfaceTone === "dark") return "bg-[#18181B]";
  if (surfaceTone === "light") return "bg-[#F4EFE2]";
  return "bg-[#F7F2E6]";
}

export interface OverviewCardProps {
  work: Work;
  discipline: Discipline;
  detailHref: string;
  onNavigateDetail?: () => void;
  onEnterFlight?: (workSlug?: string) => void;
}

export default function OverviewCard({
  work,
  discipline,
  detailHref,
  onNavigateDetail,
  onEnterFlight,
}: OverviewCardProps) {
  const preview = getWorkPreviewImage(work);
  const sourceBadge = getWorkSourceBadge(work);
  const surfaceClass = getPlateSurfaceClass(preview.surfaceTone);

  return (
    <article
      data-overview-card
      data-work-slug={work.slug}
      className="group flex h-full flex-col"
    >
      {/* ZONE 1: Pure aspect-[16/10] Media Plate — ZERO text overlaid on image */}
      <Link
        href={detailHref}
        onClick={onNavigateDetail}
        aria-label={`查看「${work.title.zh}」完整案例`}
        className="block overflow-hidden rounded-[12px] border border-[#141416]/10 transition-colors duration-300 group-hover:border-[#141416]/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D00]"
      >
        <div
          data-media-frame
          className={`relative aspect-[16/10] w-full overflow-hidden ${surfaceClass}`}
        >
          {preview.src ? (
            <img
              src={preview.src}
              alt={preview.alt}
              loading="lazy"
              decoding="async"
              style={
                preview.focalPoint
                  ? { objectPosition: preview.focalPoint }
                  : undefined
              }
              className={`h-full w-full transition-transform duration-500 ease-[var(--ease-elegant)] group-hover:scale-[1.03] ${
                preview.fit === "contain"
                  ? "object-contain p-2.5 sm:p-3"
                  : "object-cover"
              }`}
            />
          ) : (
            <div className="h-full w-full bg-[#F4EFE2]" aria-hidden="true" />
          )}
        </div>
      </Link>

      {/* ZONE 2: Mono Meta Rail */}
      <div
        data-meta
        className="mt-3.5 flex items-center justify-between gap-2 font-mono text-[12px] leading-[1.45] text-[#71717A]"
      >
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="shrink-0 tabular-nums">{work.serial}</span>
          <span aria-hidden="true">·</span>
          <span
            className="inline-block h-1.5 w-1.5 shrink-0 rounded-full"
            style={{ backgroundColor: discipline.keylineColor }}
            aria-hidden="true"
          />
          <span className="truncate">{discipline.title.zh}</span>
          <span aria-hidden="true">·</span>
          <span className="shrink-0 tabular-nums">{work.year}</span>
        </div>

        <span className="shrink-0 rounded-full border border-[#141416]/10 bg-[#FFFDF8] px-2 py-0.5 font-mono text-[12px] leading-none text-[#52525B]">
          {sourceBadge}
        </span>
      </div>

      {/* ZONE 3: Title & English Subtitle */}
      <div className="mt-2">
        <Link
          href={detailHref}
          onClick={onNavigateDetail}
          className="block rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D00]"
        >
          <h2 className="font-sans text-[clamp(1.0625rem,1.2vw,1.2rem)] font-bold leading-[1.3] tracking-[-0.01em] text-[#141416] line-clamp-2 transition-colors duration-200 group-hover:text-[#D93E00]">
            {work.title.zh}
          </h2>
        </Link>
        {work.title.en && (
          <p className="mt-0.5 truncate font-mono text-[12px] leading-[1.45] text-[#71717A]">
            {work.title.en}
          </p>
        )}
      </div>

      {/* ZONE 4: Crisp Tagline */}
      <p className="mt-2 text-[14px] leading-[1.6] text-[#52525B] line-clamp-2">
        {work.tagline.zh}
      </p>

      {/* ZONE 5: Hairline Proof & Dual Action Footer */}
      <div className="mt-auto pt-4">
        <div className="flex items-end justify-between gap-3 border-t border-[#141416]/10 pt-3">
          <p
            className="min-w-0 flex-1 text-[12px] leading-[1.45] text-[#52525B] line-clamp-2"
            title={work.highlightMetric ?? work.categoryLabel.zh}
          >
            <span className="mr-1.5 text-[#FF4D00]" aria-hidden="true">
              ✦
            </span>
            {work.highlightMetric ?? work.categoryLabel.zh}
          </p>

          <div className="flex shrink-0 items-center gap-2">
            {work.flight.showInFlight && onEnterFlight && (
              <button
                type="button"
                onClick={() => onEnterFlight(work.slug)}
                title="在桌面漫游轨道中定位此作品"
                className="hidden lg:inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border border-[#141416]/15 bg-[#FFFDF8] px-2.5 py-1 font-mono text-[12px] text-[#52525B] transition-colors hover:border-[#141416]/35 hover:text-[#141416] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF4D00]"
              >
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>漫游定位</span>
              </button>
            )}

            <Link
              href={detailHref}
              onClick={onNavigateDetail}
              className="inline-flex items-center gap-1 whitespace-nowrap font-mono text-[12px] font-bold text-[#D93E00] transition-colors hover:text-[#141416] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D00]"
            >
              <span>详情</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
