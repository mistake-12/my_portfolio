"use client";

import React, {
  Suspense,
  useState,
  useMemo,
  useEffect,
  useCallback,
} from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  LayoutGrid,
  Award,
  BookOpen,
} from "lucide-react";
import type {
  Work,
  ProjectMediaItem,
  MediaProvenance,
  ProjectLink,
} from "@/data/works";
import { getDisciplineById, type Discipline } from "@/data/disciplines";
import { openRagChat } from "@/lib/mascot-events";
import MediaLightbox from "@/components/MediaLightbox";

export interface ProjectDetailViewProps {
  work: Work;
  discipline: Discipline;
  prevWork: Work;
  nextWork: Work;
}

interface SectionEntry {
  id: string;
  num: string;
  shortLabel: string;
  label: string;
}

interface IndexedMedia {
  item: ProjectMediaItem;
  lightboxIndex: number;
  figureNumber: number;
}

type GalleryRow =
  | { layout: "full"; items: IndexedMedia[] }
  | { layout: "pair"; items: IndexedMedia[] }
  | { layout: "asymmetric"; items: IndexedMedia[] }
  | { layout: "triptych"; items: IndexedMedia[] };

const PROVENANCE_LABELS: Record<MediaProvenance, string> = {
  "live-ui": "实机界面 · Live UI",
  render: "三维渲染 · Render",
  prototype: "实体原型 · Prototype",
  diagram: "架构图示 · Diagram",
  "field-photo": "现场实拍 · Field",
  "pdf-spread": "作品集版面 · Plate",
  "demo-video": "动态演示 · Video",
};

const OVERVIEW_PARAM_KEYS = ["disc", "year", "source", "density", "sort"] as const;

type TitleToken =
  | { kind: "space"; text: string }
  | { kind: "word"; chars: Array<{ ch: string; delayMs: number }> }
  | { kind: "char"; ch: string; delayMs: number };

function tokenizeAnimatedTitle(title: string): TitleToken[] {
  const parts = title.split(/(\s+)/);
  const tokens: TitleToken[] = [];
  let charIdx = 0;

  for (const part of parts) {
    if (!part) continue;
    if (/^\s+$/.test(part)) {
      tokens.push({ kind: "space", text: " " });
      charIdx += 1;
      continue;
    }

    const isLatinWord = /^[A-Za-z0-9\-+./'&!]+$/.test(part);
    const chars = Array.from(part);

    if (isLatinWord && chars.length > 1) {
      tokens.push({
        kind: "word",
        chars: chars.map((ch) => {
          const delayMs = Math.min(charIdx * 22, 360);
          charIdx += 1;
          return { ch, delayMs };
        }),
      });
    } else {
      for (const ch of chars) {
        const delayMs = Math.min(charIdx * 22, 360);
        charIdx += 1;
        tokens.push({ kind: "char", ch, delayMs });
      }
    }
  }

  return tokens;
}

function splitTaglineLines(text: string): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];

  // Only split after CJK sentence/clause punctuation, newlines, or ASCII [.!?;] followed by whitespace
  // Never split inside identifiers, URLs, decimals, or timestamps (e.g. Next.js, 96.1%, 07:30)
  const sentenceParts = trimmed
    .split(/(?<=[。！？；：\n])\s*|(?<=[.!?;])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (sentenceParts.length > 1) {
    return sentenceParts;
  }

  // For single long Chinese sentences, split gently at a balanced comma/dash so 3D lines stagger naturally
  if (trimmed.length >= 26) {
    const commaMatch = trimmed.match(/^(.{12,}?[，、——])(.{10,})$/);
    if (commaMatch) {
      return [commaMatch[1].trim(), commaMatch[2].trim()];
    }
  }

  return [trimmed];
}

function pickPrimaryLink(links: ProjectLink[]): ProjectLink | undefined {
  if (links.length === 0) return undefined;
  return (
    links.find((l) => l.kind === "live") ??
    links.find((l) => l.kind === "github") ??
    links.find((l) => l.kind === "article") ??
    links[0]
  );
}

function getThumbUrl(media: ProjectMediaItem): string | undefined {
  return media.kind === "video" ? media.posterUrl : media.url;
}

function getSurfaceClasses(tone: ProjectMediaItem["surfaceTone"]): string {
  if (tone === "dark") {
    return "bg-[#18181B] border-[#141416]/15";
  }
  return "bg-[#F4EFE2] border-[#141416]/10";
}

function groupGalleryRows(
  gallery: ProjectMediaItem[],
  startLightboxIndex: number,
): GalleryRow[] {
  const indexed: IndexedMedia[] = gallery.map((item, idx) => ({
    item,
    lightboxIndex: startLightboxIndex + idx,
    figureNumber: idx + 1,
  }));

  const rows: GalleryRow[] = [];
  let i = 0;

  while (i < indexed.length) {
    const hint = indexed[i].item.layoutHint ?? "pair";

    if (hint === "full") {
      rows.push({ layout: "full", items: [indexed[i]] });
      i += 1;
      continue;
    }

    if (hint === "triptych") {
      const group: IndexedMedia[] = [];
      while (
        i < indexed.length &&
        (indexed[i].item.layoutHint ?? "pair") === "triptych" &&
        group.length < 3
      ) {
        group.push(indexed[i]);
        i += 1;
      }
      if (group.length === 3) {
        rows.push({ layout: "triptych", items: group });
      } else if (group.length === 2) {
        rows.push({ layout: "pair", items: group });
      } else {
        rows.push({ layout: "full", items: group });
      }
      continue;
    }

    if (hint === "asymmetric") {
      const next = indexed[i + 1];
      if (next && (next.item.layoutHint ?? "pair") === "asymmetric") {
        rows.push({ layout: "asymmetric", items: [indexed[i], next] });
        i += 2;
      } else {
        rows.push({ layout: "full", items: [indexed[i]] });
        i += 1;
      }
      continue;
    }

    // Default / "pair": consume consecutive "pair" items in clean pairs; promote lone trailing item to full
    const pairRun: IndexedMedia[] = [];
    while (
      i < indexed.length &&
      (indexed[i].item.layoutHint ?? "pair") === "pair"
    ) {
      pairRun.push(indexed[i]);
      i += 1;
    }

    for (let j = 0; j < pairRun.length; j += 2) {
      if (j + 1 < pairRun.length) {
        rows.push({ layout: "pair", items: [pairRun[j], pairRun[j + 1]] });
      } else {
        rows.push({ layout: "full", items: [pairRun[j]] });
      }
    }
  }

  return rows;
}

function buildReturnInfo(
  searchParams: ReturnType<typeof useSearchParams>,
  workSlug: string,
): { href: string; label: string; shortLabel: string; forwardQuery: string } {
  const from = searchParams.get("from");

  if (from === "overview") {
    const params = new URLSearchParams();
    params.set("mode", "overview");
    const forward = new URLSearchParams();
    forward.set("from", "overview");

    for (const key of OVERVIEW_PARAM_KEYS) {
      const val = searchParams.get(key);
      if (val) {
        params.set(key, val);
        forward.set(key, val);
      }
    }

    return {
      href: `/?${params.toString()}`,
      label: "返回全览索引",
      shortLabel: "返回全览",
      forwardQuery: `?${forward.toString()}`,
    };
  }

  if (from === "flight") {
    return {
      href: `/?mode=flight&focus=${encodeURIComponent(workSlug)}`,
      label: "返回漫游轨道",
      shortLabel: "返回漫游",
      forwardQuery: "?from=flight",
    };
  }

  return {
    href: "/?mode=overview",
    label: "返回作品集全览",
    shortLabel: "作品全览",
    forwardQuery: "",
  };
}

function ContextBackLinkInner({ workSlug }: { workSlug: string }) {
  const searchParams = useSearchParams();
  const { href, label, shortLabel } = buildReturnInfo(searchParams, workSlug);

  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-mono font-medium text-[#141416] hover:text-[#D93E00] transition-colors whitespace-nowrap"
    >
      <ArrowLeft size={15} className="shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">{label}</span>
      <span className="sm:hidden">{shortLabel}</span>
    </Link>
  );
}

function ContextBackLinkFallback() {
  return (
    <Link
      href="/?mode=overview"
      className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-mono font-medium text-[#141416] hover:text-[#D93E00] transition-colors whitespace-nowrap"
    >
      <ArrowLeft size={15} className="shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">返回作品集全览</span>
      <span className="sm:hidden">作品全览</span>
    </Link>
  );
}

function PrevNextCards({
  prevWork,
  nextWork,
  forwardQuery,
}: {
  prevWork: Work;
  nextWork: Work;
  forwardQuery: string;
}) {
  const prevDisc = getDisciplineById(prevWork.disciplineId);
  const nextDisc = getDisciplineById(nextWork.disciplineId);
  const prevThumb = getThumbUrl(prevWork.media.hero);
  const nextThumb = getThumbUrl(nextWork.media.hero);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-0 md:divide-x divide-[#141416]/10">
      {/* Previous Project */}
      <Link
        href={`/work/${prevWork.slug}${forwardQuery}`}
        className="group flex items-center gap-4 md:pr-8 py-2 min-w-0"
      >
        <div
          className={`shrink-0 w-[96px] h-[60px] rounded-[6px] overflow-hidden border ${getSurfaceClasses(
            prevWork.media.hero.surfaceTone,
          )}`}
        >
          {prevThumb ? (
            <img
              src={prevThumb}
              alt={prevWork.title.zh}
              loading="lazy"
              decoding="async"
              style={
                prevWork.media.hero.focalPoint
                  ? { objectPosition: prevWork.media.hero.focalPoint }
                  : undefined
              }
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center font-mono text-xs text-[var(--ink-muted)]">
              {prevWork.serial}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-xs font-mono text-[var(--ink-muted)]">
            <ArrowLeft size={13} className="shrink-0" aria-hidden="true" />
            <span>上一个项目</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{prevDisc.title.zh}</span>
          </div>
          <p className="mt-1 text-sm sm:text-base font-bold text-[#141416] group-hover:text-[#D93E00] transition-colors truncate">
            {prevWork.title.zh}
          </p>
          <p className="mt-0.5 text-xs font-mono text-[var(--ink-muted)]">
            {prevWork.serial} · {prevWork.year}
          </p>
        </div>
      </Link>

      {/* Next Project */}
      <Link
        href={`/work/${nextWork.slug}${forwardQuery}`}
        className="group flex items-center justify-between md:justify-end gap-4 md:pl-8 py-2 pt-6 md:pt-2 border-t md:border-t-0 border-[#141416]/10 min-w-0"
      >
        <div className="min-w-0 flex-1 md:text-right">
          <div className="flex items-center md:justify-end gap-1.5 text-xs font-mono text-[var(--ink-muted)]">
            <span className="truncate">{nextDisc.title.zh}</span>
            <span aria-hidden="true">·</span>
            <span>下一个项目</span>
            <ArrowRight size={13} className="shrink-0" aria-hidden="true" />
          </div>
          <p className="mt-1 text-sm sm:text-base font-bold text-[#141416] group-hover:text-[#D93E00] transition-colors truncate">
            {nextWork.title.zh}
          </p>
          <p className="mt-0.5 text-xs font-mono text-[var(--ink-muted)]">
            {nextWork.serial} · {nextWork.year}
          </p>
        </div>

        <div
          className={`shrink-0 w-[96px] h-[60px] rounded-[6px] overflow-hidden border ${getSurfaceClasses(
            nextWork.media.hero.surfaceTone,
          )}`}
        >
          {nextThumb ? (
            <img
              src={nextThumb}
              alt={nextWork.title.zh}
              loading="lazy"
              decoding="async"
              style={
                nextWork.media.hero.focalPoint
                  ? { objectPosition: nextWork.media.hero.focalPoint }
                  : undefined
              }
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center font-mono text-xs text-[var(--ink-muted)]">
              {nextWork.serial}
            </div>
          )}
        </div>
      </Link>
    </div>
  );
}

function PrevNextNavWithParams({
  workSlug,
  prevWork,
  nextWork,
}: {
  workSlug: string;
  prevWork: Work;
  nextWork: Work;
}) {
  const searchParams = useSearchParams();
  const { forwardQuery } = buildReturnInfo(searchParams, workSlug);
  return (
    <PrevNextCards
      prevWork={prevWork}
      nextWork={nextWork}
      forwardQuery={forwardQuery}
    />
  );
}

export default function ProjectDetailView({
  work,
  discipline,
  prevWork,
  nextWork,
}: ProjectDetailViewProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState<string>("context");
  const [entered, setEntered] = useState(false);

  // Trigger Unseen Studio 2025 joe.out Hero text pop-in cleanly after first paint
  useEffect(() => {
    setEntered(false);
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setEntered(true);
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
    };
  }, [work.slug]);

  const titleTokens = useMemo(
    () => tokenizeAnimatedTitle(work.title.zh),
    [work.title.zh],
  );
  const taglineLines = useMemo(
    () => splitTaglineLines(work.tagline.zh),
    [work.tagline.zh],
  );

  const hasGallery = work.media.gallery.length > 0;
  const hasOutcomes = work.caseStudy.outcomes.length > 0;
  const hasReflections = (work.caseStudy.reflections?.length ?? 0) > 0;
  const hasOutcomesBand = hasOutcomes || hasReflections;

  const sections = useMemo<SectionEntry[]>(() => {
    const list: SectionEntry[] = [
      { id: "context", num: "01", shortLabel: "背景", label: "问题与洞察" },
      {
        id: "decisions",
        num: "02",
        shortLabel: work.caseStudy.architecture ? "决策与架构" : "关键决策",
        label: work.caseStudy.architecture ? "决策与架构" : "核心决策与验证",
      },
    ];
    if (hasGallery) {
      list.push({
        id: "gallery",
        num: "03",
        shortLabel: "过程图集",
        label: "过程与图集",
      });
    }
    if (hasOutcomesBand) {
      list.push({
        id: "outcomes",
        num: hasGallery ? "04" : "03",
        shortLabel: "成果",
        label: "成果与反思",
      });
    }
    return list;
  }, [work.caseStudy.architecture, hasGallery, hasOutcomesBand]);

  // Unified ordered media array for Lightbox: [hero, ...gallery]
  const allMedia = useMemo<ProjectMediaItem[]>(
    () => [work.media.hero, ...work.media.gallery],
    [work.media.hero, work.media.gallery],
  );

  const mediaIndexById = useMemo(() => {
    const map = new Map<string, number>();
    allMedia.forEach((m, idx) => map.set(m.id, idx));
    return map;
  }, [allMedia]);

  const galleryRows = useMemo(
    () => groupGalleryRows(work.media.gallery, 1),
    [work.media.gallery],
  );

  const primaryLink = useMemo(() => pickPrimaryLink(work.links), [work.links]);

  const defaultAskPrompt =
    work.ragPrompts?.[0] ??
    `介绍一下「${work.title.zh}」的核心设计与技术亮点`;

  const starterPrompts = useMemo(() => {
    if (work.ragPrompts && work.ragPrompts.length > 0) {
      return work.ragPrompts;
    }
    return [
      `介绍一下「${work.title.zh}」最核心的设计取舍与技术亮点`,
      `你在「${work.title.zh}」中具体负责了哪些核心环节？`,
    ];
  }, [work.ragPrompts, work.title.zh]);

  const openLightboxAt = useCallback((idx: number) => {
    setLightboxIndex(idx);
    setLightboxOpen(true);
  }, []);

  const openLightboxById = useCallback(
    (mediaId: string) => {
      const idx = mediaIndexById.get(mediaId);
      if (idx !== undefined) {
        setLightboxIndex(idx);
        setLightboxOpen(true);
      }
    },
    [mediaIndexById],
  );

  // Deterministic scroll-spy for Sticky Left Rail, Mobile Strip & Top Bar
  useEffect(() => {
    const ids = sections.map((s) => s.id);
    if (ids.length === 0) return;

    let rafId = 0;

    const computeActiveSection = () => {
      rafId = 0;

      // Always keep the first section active when scrolled near top of page
      if (window.scrollY < 200) {
        setActiveSectionId(ids[0]);
        return;
      }

      // Highlight the final section when scrolled to the bottom of the page
      const docHeight = document.documentElement.scrollHeight;
      if (window.scrollY + window.innerHeight >= docHeight - 24) {
        setActiveSectionId(ids[ids.length - 1]);
        return;
      }

      const thresholdY = Math.min(200, Math.round(window.innerHeight * 0.25));
      let currentId = ids[0];

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= thresholdY) {
          currentId = id;
        }
      }

      setActiveSectionId(currentId);
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(computeActiveSection);
    };

    computeActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [sections]);

  const scrollToSection = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      e.preventDefault();
      const target = document.getElementById(id);
      if (!target) return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      target.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
      setActiveSectionId(id);
      window.history.replaceState(null, "", `#${id}`);
    },
    [],
  );

  const decisionsHeadingLabel =
    work.caseStudy.detailVariant === "industrial-hardware"
      ? "形态、人机与工程验证 · DESIGN & ENGINEERING"
      : work.caseStudy.detailVariant === "architecture"
        ? "空间结构与力学验证 · STRUCTURE & VALIDATION"
        : work.caseStudy.architecture
          ? "关键决策与系统架构 · DECISIONS & ARCHITECTURE"
          : "关键决策与设计依据 · KEY DECISIONS";

  const hero = work.media.hero;
  const hasAwards = (work.metadata.awards?.length ?? 0) > 0;
  const hasPublications = (work.metadata.publications?.length ?? 0) > 0;

  return (
    <div className="min-h-screen bg-[#FDF8ED] text-[#141416] selection:bg-[#FF4D00]/20 selection:text-[#141416]">
      {/* ── Band 1: Sticky Architectural Top Bar ── */}
      <header className="h-14 sticky top-0 z-40 bg-[#FDF8ED]/90 backdrop-blur-md border-b border-[#141416]/10">
        <div className="max-w-[1360px] mx-auto h-full px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-3">
          {/* Left: Context-aware Back + Subtle Breadcrumb */}
          <div className="flex items-center gap-3 min-w-0">
            <Suspense fallback={<ContextBackLinkFallback />}>
              <ContextBackLinkInner workSlug={work.slug} />
            </Suspense>

            <div className="hidden xl:flex items-center gap-2 text-xs font-mono text-[var(--ink-muted)] truncate">
              <span aria-hidden="true">/</span>
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: discipline.keylineColor }}
                aria-hidden="true"
              />
              <span className="shrink-0">
                {discipline.number} {discipline.title.zh}
              </span>
              <span aria-hidden="true">/</span>
              <span className="truncate text-[var(--ink-secondary)]">
                {work.serial}
              </span>
            </div>
          </div>

          {/* Center: Inline Section Anchors (Desktop >= 1024px) */}
          <nav
            aria-label="页面章节快捷导航"
            className="hidden lg:flex items-center gap-5 shrink-0"
          >
            {sections.map((sec) => {
              const isActive = activeSectionId === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={(e) => scrollToSection(e, sec.id)}
                  className={`text-xs font-mono transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-[#D93E00] font-semibold"
                      : "text-[#52525B] hover:text-[#141416]"
                  }`}
                >
                  <span className="tabular-nums mr-1 opacity-75">
                    {sec.num}
                  </span>
                  {sec.shortLabel}
                </a>
              );
            })}
          </nav>

          {/* Right: Overview link + Primary Proof Link + Ask AI */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <Link
              href="/works"
              className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md border border-[#141416]/15 hover:border-[#141416]/30 text-xs font-mono text-[#52525B] hover:text-[#141416] transition-colors"
            >
              <LayoutGrid size={13} aria-hidden="true" />
              <span>全览</span>
            </Link>

            {primaryLink && (
              <a
                href={primaryLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1 h-8 px-2.5 rounded-md border border-[#FF4D00]/30 text-xs font-mono font-medium text-[#D93E00] hover:bg-[#FF4D00]/10 transition-colors whitespace-nowrap"
              >
                <span>
                  {primaryLink.kind === "live"
                    ? "Live Demo"
                    : primaryLink.kind === "github"
                      ? "GitHub"
                      : primaryLink.label.en ?? primaryLink.label.zh}
                </span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}

            <button
              type="button"
              onClick={() => openRagChat(defaultAskPrompt)}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md bg-[#141416] text-[#FDF8ED] hover:bg-[#FF4D00] text-xs font-mono transition-colors whitespace-nowrap"
            >
              <Sparkles size={13} aria-hidden="true" />
              <span>Ask AI</span>
            </button>
          </div>
        </div>
      </header>

      <main className="animate-overview-fade-in">
        {/* ── Band 2: Editorial Hero & Framed Media Stage (ZERO text over image) ── */}
        <section
          data-case-section
          className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 pt-8 sm:pt-12 pb-10 sm:pb-12"
        >
          <div className={entered ? "is-visible" : ""}>
            {/* Kicker Row */}
            <div className="unseen-eyebrow unseen-always-animate flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-mono text-[#71717A]">
              <span className="font-semibold text-[#141416] tracking-wider tabular-nums">
                {work.serial}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 text-[#141416]">
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: discipline.keylineColor }}
                  aria-hidden="true"
                />
                <span>{discipline.title.zh}</span>
                {discipline.title.en && (
                  <span className="text-[#71717A] hidden sm:inline">
                    / {discipline.title.en}
                  </span>
                )}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{work.year}</span>

              {work.provenance.statusBadge?.zh && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="px-2 py-0.5 rounded-sm border border-[#141416]/20 text-[#141416] bg-[#FFFDF8]">
                    {work.provenance.statusBadge.zh}
                  </span>
                </>
              )}

              {work.provenance.pdfPages && (
                <span className="text-[#71717A] tabular-nums">
                  PDF P.{work.provenance.pdfPages[0]}–{work.provenance.pdfPages[1]}
                </span>
              )}
            </div>

            {/* Monochrome Awards & Publications Badges */}
            {(hasAwards || hasPublications) && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {work.metadata.awards?.map((award, idx) => (
                  <span
                    key={`award-${idx}`}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-[#141416]/15 bg-[#F4EFE2] text-xs font-mono text-[#141416]"
                  >
                    <Award size={13} className="shrink-0 text-[#52525B]" aria-hidden="true" />
                    <span>{award.zh}</span>
                  </span>
                ))}
                {work.metadata.publications?.map((pub, idx) =>
                  pub.url ? (
                    <a
                      key={`pub-${idx}`}
                      href={pub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-[#141416]/15 bg-[#F4EFE2] text-xs font-mono text-[#141416] hover:border-[#FF4D00] hover:text-[#D93E00] transition-colors"
                    >
                      <BookOpen size={13} className="shrink-0" aria-hidden="true" />
                      <span>{pub.venue}</span>
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      key={`pub-${idx}`}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-[#141416]/15 bg-[#F4EFE2] text-xs font-mono text-[#141416]"
                    >
                      <BookOpen size={13} className="shrink-0 text-[#52525B]" aria-hidden="true" />
                      <span>{pub.venue}</span>
                    </span>
                  ),
                )}
              </div>
            )}

            {/* Editorial Title & Thesis */}
            <div className="mt-5">
              <h1
                aria-label={work.title.zh}
                className="unseen-title-wrap unseen-always-animate text-[length:var(--type-work-h1)] font-bold leading-[1.15] tracking-[0.01em] text-[#141416] max-w-[28ch]"
              >
                {titleTokens.map((token, tIdx) => {
                  if (token.kind === "space") {
                    return (
                      <React.Fragment key={`sp-${tIdx}`}> </React.Fragment>
                    );
                  }
                  if (token.kind === "word") {
                    return (
                      <span
                        key={`w-${tIdx}`}
                        aria-hidden="true"
                        className="inline-block whitespace-nowrap"
                      >
                        {token.chars.map((c, cIdx) => (
                          <span
                            key={`wc-${tIdx}-${cIdx}`}
                            className="unseen-char"
                            style={
                              {
                                "--char-delay": `${c.delayMs}ms`,
                              } as React.CSSProperties
                            }
                          >
                            {c.ch}
                          </span>
                        ))}
                      </span>
                    );
                  }
                  return (
                    <span
                      key={`c-${tIdx}`}
                      aria-hidden="true"
                      className="unseen-char"
                      style={
                        {
                          "--char-delay": `${token.delayMs}ms`,
                        } as React.CSSProperties
                      }
                    >
                      {token.ch}
                    </span>
                  );
                })}
              </h1>
              {work.title.en && (
                <p className="mt-2 font-sans text-sm sm:text-base lg:text-lg text-[#71717A] tracking-[-0.01em] max-w-[70ch]">
                  {work.title.en}
                </p>
              )}
              <p className="unseen-body-stage unseen-always-animate mt-4 sm:mt-5 text-base sm:text-[1.125rem] leading-[1.68] text-[#52525B] max-w-[64ch]">
                {taglineLines.map((line, lIdx) => (
                  <span
                    key={`tl-${lIdx}`}
                    className="unseen-line"
                    style={
                      {
                        "--line-delay": `${lIdx * 95}ms`,
                      } as React.CSSProperties
                    }
                  >
                    {line}
                  </span>
                ))}
              </p>
              {work.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-[#71717A]">
                  {work.tags.map((tag) => (
                    <span key={tag}>[{tag}]</span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Hero Framed Media Plate */}
          <figure className="mt-8 sm:mt-10 flex flex-col gap-3">
            <div
              data-media-frame
              onClick={
                hero.kind === "image" ? () => openLightboxAt(0) : undefined
              }
              style={{
                width: `min(100%, calc(min(70dvh, 660px) * ${hero.aspectRatio}))`,
                aspectRatio: `${hero.aspectRatio}`,
              }}
              className={`group relative overflow-hidden rounded-[12px] border ${getSurfaceClasses(
                hero.surfaceTone,
              )} ${hero.kind === "image" ? "cursor-zoom-in" : ""}`}
            >
              {hero.kind === "video" ? (
                <video
                  src={hero.url}
                  poster={hero.posterUrl}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover bg-black"
                />
              ) : (
                <img
                  src={hero.url}
                  alt={hero.alt.zh}
                  loading="eager"
                  fetchPriority="high"
                  style={
                    hero.focalPoint
                      ? { objectPosition: hero.focalPoint }
                      : undefined
                  }
                  className={
                    hero.fit === "contain"
                      ? "w-full h-full object-contain p-2 sm:p-4 transition-transform duration-500 ease-elegant group-hover:scale-[1.01]"
                      : "w-full h-full object-cover transition-transform duration-500 ease-elegant group-hover:scale-[1.015]"
                  }
                />
              )}
            </div>

            {/* Caption & Zoom Action strictly BELOW the media frame */}
            <figcaption className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pt-0.5 text-xs leading-relaxed">
              <div className="min-w-0 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="text-[var(--ink-secondary)]">
                  {hero.caption?.zh ?? hero.alt.zh}
                </span>
                <span className="font-mono text-[var(--ink-muted)]">
                  [{PROVENANCE_LABELS[hero.provenance]}]
                </span>
              </div>

              <button
                type="button"
                onClick={() => openLightboxAt(0)}
                className="shrink-0 self-start sm:self-auto inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent-brand-ink)] hover:underline whitespace-nowrap"
              >
                <span>{hero.kind === "video" ? "全屏检视" : "放大检视"}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </button>
            </figcaption>
          </figure>
        </section>

        {/* ── Band 3: Structured Metadata & Contribution Strip (WHERE I DESIGNED) ── */}
        <section
          data-case-section
          aria-label="项目职责、时间与技术栈"
          className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 pb-12 sm:pb-16"
        >
          <div className="border-y border-[#141416]/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#141416]/10">
            {/* Col 1: Role & Contribution Scope */}
            <div className="py-5 sm:py-6 sm:pr-6 lg:pr-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#71717A]">
                <span
                  className="inline-block w-3 h-[2px]"
                  style={{ backgroundColor: discipline.keylineColor }}
                  aria-hidden="true"
                />
                <span>我的职责 & 负责边界</span>
              </div>
              <p className="mt-2.5 text-sm font-semibold text-[#141416] leading-snug">
                {work.metadata.role.zh}
              </p>
              <p className="mt-2 text-xs sm:text-[13px] leading-[1.65] text-[#52525B]">
                {work.metadata.contributionScope.zh}
              </p>
            </div>

            {/* Col 2: Timeline & Context */}
            <div className="py-5 sm:py-6 sm:pl-6 lg:px-6 sm:border-l border-[#141416]/10">
              <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#71717A]">
                时间与场景
              </div>
              <p className="mt-2.5 text-sm font-mono font-semibold text-[#141416] tabular-nums">
                {work.metadata.timeline.zh}
              </p>
              <p className="mt-2 text-xs sm:text-[13px] leading-[1.65] text-[#52525B]">
                {work.metadata.context.zh}
              </p>
            </div>

            {/* Col 3: Tools & Tech Stack */}
            <div className="py-5 sm:py-6 sm:pr-6 lg:px-6 sm:border-t lg:border-t-0 border-[#141416]/10">
              <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#71717A]">
                技术与工具
              </div>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {work.metadata.tools.map((tool) => (
                  <li
                    key={tool}
                    className="px-2 py-0.5 text-xs font-mono text-[#141416] bg-[#F4EFE2] border border-[#141416]/10 rounded-sm"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Awards / Publications & Links */}
            <div className="py-5 sm:py-6 sm:pl-6 lg:pl-6 sm:border-t sm:border-l lg:border-t-0 border-[#141416]/10">
              <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#71717A]">
                荣誉 / 论文与链接
              </div>

              <div className="mt-2.5 flex flex-col gap-2.5 text-xs sm:text-[13px]">
                {work.metadata.awards?.map((award, idx) => (
                  <p
                    key={`meta-award-${idx}`}
                    className="leading-snug text-[#141416] font-medium"
                  >
                    {award.zh}
                  </p>
                ))}

                {work.metadata.publications?.map((pub, idx) => (
                  <div key={`meta-pub-${idx}`} className="leading-snug">
                    <p className="font-mono text-xs font-semibold text-[#141416]">
                      {pub.venue}
                    </p>
                    <p className="text-xs text-[#52525B] mt-0.5">
                      {pub.title}
                    </p>
                    {pub.roleOrOrder && (
                      <p className="text-xs font-mono text-[#71717A] mt-0.5">
                        {pub.roleOrOrder}
                      </p>
                    )}
                    {pub.doi &&
                      (pub.url ? (
                        <a
                          href={pub.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 mt-1 font-mono text-xs text-[#D93E00] hover:underline break-all"
                        >
                          <span>DOI: {pub.doi}</span>
                          <ArrowUpRight size={12} className="shrink-0" aria-hidden="true" />
                        </a>
                      ) : (
                        <p className="mt-1 font-mono text-xs text-[#71717A] break-all">
                          DOI: {pub.doi}
                        </p>
                      ))}
                  </div>
                ))}

                {work.links.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-0.5">
                    {work.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#D93E00] hover:underline"
                      >
                        <span>{link.label.zh}</span>
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}

                {!hasAwards &&
                  !hasPublications &&
                  work.links.length === 0 && (
                    <p className="leading-[1.65] text-[#52525B]">
                      {work.highlightMetric ??
                        work.provenance.statusBadge?.zh ??
                        "精选完整案例 · 可通过下方 AI 助手进一步追问细节"}
                    </p>
                  )}
              </div>
            </div>
          </div>
        </section>

        {/* ── Mobile / Tablet Horizontal Section Strip (< 1024px) ── */}
        <div className="lg:hidden sticky top-14 z-30 bg-[#FDF8ED]/95 backdrop-blur-md border-b border-[#141416]/10 mb-8">
          <nav
            aria-label="移动端章节目录"
            className="max-w-[1360px] mx-auto px-5 sm:px-8 py-2.5 flex items-center gap-4 overflow-x-auto"
          >
            {sections.map((sec) => {
              const isActive = activeSectionId === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={(e) => scrollToSection(e, sec.id)}
                  className={`shrink-0 text-xs font-mono py-1 border-b-2 transition-colors whitespace-nowrap ${
                    isActive
                      ? "border-[#FF4D00] text-[#D93E00] font-semibold"
                      : "border-transparent text-[#52525B]"
                  }`}
                >
                  <span className="tabular-nums mr-1">{sec.num}</span>
                  {sec.label}
                </a>
              );
            })}
          </nav>
        </div>

        {/* ── Band 4–8: Asymmetric Reading Body ── */}
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 pb-16 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)] gap-10 lg:gap-12 items-start">
            {/* Sticky Left Index Rail (Desktop >= 1024px) */}
            <aside className="hidden lg:flex flex-col gap-8 sticky top-24 self-start">
              {/* Scroll-Spy TOC */}
              <nav aria-label="案例正文目录">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-3">
                  INDEX · 目录
                </p>
                <ul className="flex flex-col border-l border-[var(--hairline-subtle)]">
                  {sections.map((sec) => {
                    const isActive = activeSectionId === sec.id;
                    return (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          onClick={(e) => scrollToSection(e, sec.id)}
                          style={{
                            borderLeftColor: isActive
                              ? discipline.keylineColor
                              : "transparent",
                          }}
                          className={`-ml-px flex items-baseline gap-2.5 pl-3.5 py-2 border-l-2 text-xs font-mono transition-colors ${
                            isActive
                              ? "text-[#141416] font-semibold"
                              : "text-[#71717A] hover:text-[#141416]"
                          }`}
                        >
                          <span className="tabular-nums">{sec.num}</span>
                          <span>{sec.label}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Compact Headline Metrics Digest */}
              {hasOutcomes && (
                <div className="pt-6 border-t border-[var(--hairline-subtle)]">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-4">
                    METRICS · 核心指标
                  </p>
                  <dl className="flex flex-col gap-4">
                    {work.caseStudy.outcomes.slice(0, 3).map((metric, idx) => (
                      <div key={`rail-metric-${idx}`}>
                        <dt className="font-mono text-xl font-bold tracking-tight tabular-nums text-[var(--accent-brand-ink)]">
                          {metric.value}
                        </dt>
                        <dd className="mt-0.5 text-xs leading-snug text-[var(--ink-secondary)]">
                          {metric.label.zh}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {/* Contextual Ask AI Button */}
              <div className="pt-6 border-t border-[#141416]/10">
                <button
                  type="button"
                  onClick={() => openRagChat(defaultAskPrompt)}
                  className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-md border border-[#141416]/20 bg-[#FFFDF8] text-xs font-mono font-medium text-[#141416] hover:bg-[#141416] hover:text-[#FDF8ED] hover:border-[#141416] transition-colors"
                >
                  <Sparkles size={14} aria-hidden="true" />
                  <span>向 AI 追问此项目</span>
                </button>
              </div>
            </aside>

            {/* Right Editorial Narrative Column */}
            <div className="min-w-0 flex flex-col gap-16 sm:gap-20">
              {/* ── Section 01: Context, Problem & Approach ── */}
              <section
                id="context"
                data-case-section
                className="scroll-mt-24"
              >
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-3">
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: discipline.keylineColor }}
                    aria-hidden="true"
                  />
                  <span>01 / 问题与洞察 · CONTEXT & INSIGHT</span>
                </div>

                <h2 className="text-[length:var(--type-section-h2)] font-bold leading-[1.3] tracking-[-0.015em] text-[#141416] max-w-[36ch]">
                  {work.caseStudy.insightHeadline.zh}
                </h2>
                {work.caseStudy.insightHeadline.en && (
                  <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#71717A] max-w-[68ch]">
                    {work.caseStudy.insightHeadline.en}
                  </p>
                )}

                <div className="mt-8 pt-7 border-t border-[#141416]/10 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.12em] font-semibold text-[#141416] mb-3">
                      核心痛点 · PROBLEM
                    </h3>
                    <p className="text-[length:var(--type-body)] leading-[1.78] text-[#52525B]">
                      {work.caseStudy.problem.zh}
                    </p>
                  </div>

                  <div className="md:border-l md:border-[#141416]/10 md:pl-8">
                    <h3 className="font-mono text-xs uppercase tracking-[0.12em] font-semibold text-[#D93E00] mb-3">
                      设计方法 · APPROACH
                    </h3>
                    <p className="text-[length:var(--type-body)] leading-[1.78] text-[#141416]">
                      {work.caseStudy.approach.zh}
                    </p>
                  </div>
                </div>
              </section>

              {/* ── Band 5: Key Decisions & Architecture ── */}
              <section
                id="decisions"
                data-case-section
                className="scroll-mt-24 pt-12 border-t border-[var(--hairline-strong)]"
              >
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-6">
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: discipline.keylineColor }}
                    aria-hidden="true"
                  />
                  <span>02 / {decisionsHeadingLabel}</span>
                </div>

                <div className="border-t border-[var(--hairline-subtle)] divide-y divide-[var(--hairline-subtle)]">
                  {work.caseStudy.decisions.map((decision) => {
                    const hasLinkedMedia =
                      decision.mediaId !== undefined &&
                      mediaIndexById.has(decision.mediaId);

                    return (
                      <article
                        key={`${work.id}-decision-${decision.index}`}
                        className="py-7 sm:py-8"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                          <div className="flex items-baseline gap-3 min-w-0">
                            <span className="font-mono text-sm font-bold text-[var(--accent-brand-ink)] tabular-nums shrink-0">
                              {decision.index}
                            </span>
                            <div className="min-w-0">
                              <h3 className="text-base sm:text-lg lg:text-[1.1875rem] font-bold leading-snug text-[#141416]">
                                {decision.title.zh}
                              </h3>
                              {decision.title.en && (
                                <p className="mt-1 text-xs font-mono text-[var(--ink-muted)]">
                                  {decision.title.en}
                                </p>
                              )}
                            </div>
                          </div>

                          {hasLinkedMedia && decision.mediaId && (
                            <button
                              type="button"
                              onClick={() =>
                                openLightboxById(decision.mediaId as string)
                              }
                              className="shrink-0 self-start sm:self-auto inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent-brand-ink)] hover:underline whitespace-nowrap"
                            >
                              <span>关联图版</span>
                              <ArrowUpRight size={13} aria-hidden="true" />
                            </button>
                          )}
                        </div>

                        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
                          <div>
                            <p className="font-mono text-xs uppercase tracking-[0.1em] text-[var(--ink-muted)] mb-2">
                              权衡与取舍 · TRADE-OFF
                            </p>
                            <p className="text-sm sm:text-[15px] leading-[1.74] text-[var(--ink-secondary)]">
                              {decision.tradeoff.zh}
                            </p>
                          </div>

                          <div className="md:border-l md:border-[#141416]/10 md:pl-8">
                            <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#141416] font-semibold mb-2">
                              最终方案 & 依据 · SOLUTION
                            </p>
                            <p className="text-sm sm:text-[15px] leading-[1.74] text-[#141416]">
                              {decision.solution.zh}
                            </p>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* Layered System Architecture Block (Optional) */}
                {work.caseStudy.architecture && (
                  <div className="mt-10 pt-8 border-t border-[var(--hairline-strong)]">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <div>
                        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                          ARCHITECTURE STACK · 系统架构分层
                        </p>
                        <h3 className="mt-2 text-base sm:text-lg font-bold text-[#141416]">
                          {work.caseStudy.architecture.headline.zh}
                        </h3>
                        {work.caseStudy.architecture.headline.en && (
                          <p className="mt-1 text-xs font-mono text-[var(--ink-muted)]">
                            {work.caseStudy.architecture.headline.en}
                          </p>
                        )}
                      </div>

                      {work.caseStudy.architecture.diagramMediaId &&
                        mediaIndexById.has(
                          work.caseStudy.architecture.diagramMediaId,
                        ) && (
                          <button
                            type="button"
                            onClick={() =>
                              openLightboxById(
                                work.caseStudy.architecture!
                                  .diagramMediaId as string,
                              )
                            }
                            className="shrink-0 self-start sm:self-auto inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent-brand-ink)] hover:underline whitespace-nowrap"
                          >
                            <span>检视架构图</span>
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </button>
                        )}
                    </div>

                    <ol className="mt-6 border-y border-[var(--hairline-subtle)] divide-y divide-[var(--hairline-subtle)]">
                      {work.caseStudy.architecture.layers.map((layer, idx) => (
                        <li
                          key={`${work.id}-arch-${idx}`}
                          className="py-4 grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] gap-2 md:gap-8"
                        >
                          <div className="flex items-baseline gap-2.5">
                            <span className="font-mono text-xs font-bold text-[var(--accent-brand-ink)] tabular-nums shrink-0">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <div>
                              <p className="text-sm font-semibold text-[#141416]">
                                {layer.name.zh}
                              </p>
                              {layer.name.en && (
                                <p className="mt-0.5 text-xs font-mono text-[var(--ink-muted)]">
                                  {layer.name.en}
                                </p>
                              )}
                            </div>
                          </div>
                          <p className="text-sm leading-[1.72] text-[var(--ink-secondary)]">
                            {layer.detail.zh}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </section>

              {/* ── Band 6: Curated Visual Process Gallery ── */}
              {hasGallery && (
                <section
                  id="gallery"
                  data-case-section
                  className="scroll-mt-24 pt-12 border-t border-[var(--hairline-strong)]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-7">
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: discipline.keylineColor }}
                        aria-hidden="true"
                      />
                      <span>03 / 过程与视觉图集 · PROCESS PLATES</span>
                    </div>
                    <p className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                      共 {work.media.gallery.length} 组图版 · 点击可 2× 放大检视
                    </p>
                  </div>

                  <div className="flex flex-col gap-8 sm:gap-10">
                    {galleryRows.map((row, rowIdx) => {
                      const gridClass =
                        row.layout === "full"
                          ? "grid grid-cols-1 gap-6"
                          : row.layout === "asymmetric"
                            ? "grid grid-cols-1 md:grid-cols-[7fr_5fr] gap-6 sm:gap-8 items-start"
                            : row.layout === "triptych"
                              ? "grid grid-cols-1 md:grid-cols-3 gap-6 items-start"
                              : "grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-start";

                      const maxHeightPx =
                        row.layout === "full"
                          ? 560
                          : row.layout === "triptych"
                            ? 340
                            : 440;

                      return (
                        <div key={`gallery-row-${rowIdx}`} className={gridClass}>
                          {row.items.map(
                            ({ item, lightboxIndex: lbIdx, figureNumber }) => (
                              <figure
                                key={item.id}
                                className="flex flex-col gap-2.5 min-w-0"
                              >
                                <div
                                  data-media-frame
                                  onClick={
                                    item.kind === "image"
                                      ? () => openLightboxAt(lbIdx)
                                      : undefined
                                  }
                                  style={{
                                    width: `min(100%, calc(${maxHeightPx}px * ${item.aspectRatio}))`,
                                    aspectRatio: `${item.aspectRatio}`,
                                  }}
                                  className={`group relative overflow-hidden rounded-[10px] border ${getSurfaceClasses(
                                    item.surfaceTone,
                                  )} ${
                                    item.kind === "image"
                                      ? "cursor-zoom-in"
                                      : ""
                                  }`}
                                >
                                  {item.kind === "video" ? (
                                    <video
                                      src={item.url}
                                      poster={item.posterUrl}
                                      controls
                                      playsInline
                                      preload="metadata"
                                      className="w-full h-full object-cover bg-black"
                                    />
                                  ) : (
                                    <img
                                      src={item.url}
                                      alt={item.alt.zh}
                                      loading="lazy"
                                      decoding="async"
                                      style={
                                        item.focalPoint
                                          ? { objectPosition: item.focalPoint }
                                          : undefined
                                      }
                                      className={
                                        item.fit === "contain"
                                          ? "w-full h-full object-contain p-2 sm:p-3 transition-transform duration-500 ease-elegant group-hover:scale-[1.015]"
                                          : "w-full h-full object-cover transition-transform duration-500 ease-elegant group-hover:scale-[1.02]"
                                      }
                                    />
                                  )}
                                </div>

                                <figcaption className="flex items-start justify-between gap-3 pt-0.5 text-xs leading-relaxed">
                                  <div className="min-w-0">
                                    <span className="font-mono text-[var(--ink-muted)] tabular-nums mr-2">
                                      FIG {String(figureNumber).padStart(2, "0")}
                                    </span>
                                    <span className="text-[var(--ink-secondary)]">
                                      {item.caption?.zh ?? item.alt.zh}
                                    </span>
                                    <span className="ml-2 inline-block font-mono text-[var(--ink-muted)]">
                                      [{PROVENANCE_LABELS[item.provenance]}]
                                    </span>
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() => openLightboxAt(lbIdx)}
                                    className="shrink-0 inline-flex items-center gap-0.5 font-mono text-xs font-medium text-[var(--accent-brand-ink)] hover:underline whitespace-nowrap"
                                  >
                                    <span>
                                      {item.kind === "video" ? "检视" : "放大"}
                                    </span>
                                    <ArrowUpRight size={12} aria-hidden="true" />
                                  </button>
                                </figcaption>
                              </figure>
                            ),
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* ── Band 7: Outcomes, Verified Metrics & Honest Reflections ── */}
              {hasOutcomesBand && (
                <section
                  id="outcomes"
                  data-case-section
                  className="scroll-mt-24 pt-12 border-t border-[var(--hairline-strong)]"
                >
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-7">
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: discipline.keylineColor }}
                      aria-hidden="true"
                    />
                    <span>
                      {hasGallery ? "04" : "03"} / 成果与反思 · OUTCOMES &
                      REFLECTIONS
                    </span>
                  </div>

                  {hasOutcomes && (
                    <div
                      className={`grid gap-6 sm:gap-8 ${
                        work.caseStudy.outcomes.length === 1
                          ? "grid-cols-1 max-w-md"
                          : work.caseStudy.outcomes.length === 2
                            ? "grid-cols-1 sm:grid-cols-2"
                            : work.caseStudy.outcomes.length === 4
                              ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4"
                              : "grid-cols-1 sm:grid-cols-3"
                      }`}
                    >
                      {work.caseStudy.outcomes.map((outcome, idx) => (
                        <div
                          key={`${work.id}-outcome-${idx}`}
                          style={{
                            borderTopColor:
                              idx === 0
                                ? discipline.keylineColor
                                : "var(--hairline-strong)",
                          }}
                          className="pt-4 border-t-2"
                        >
                          <p
                            className={`font-mono text-2xl sm:text-[2rem] font-bold tracking-tight tabular-nums leading-none ${
                              idx === 0 ? "text-[#D93E00]" : "text-[#141416]"
                            }`}
                          >
                            {outcome.value}
                          </p>
                          <p className="mt-3 text-sm font-semibold text-[#141416] leading-snug">
                            {outcome.label.zh}
                          </p>
                          {outcome.note?.zh && (
                            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                              {outcome.note.zh}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {hasReflections && (
                    <div
                      className={
                        hasOutcomes
                          ? "mt-10 pt-8 border-t border-[var(--hairline-subtle)]"
                          : ""
                      }
                    >
                      <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#141416] font-semibold mb-4">
                        迭代与反思 · REFLECTIONS & NEXT STEPS
                      </h3>
                      <ul className="divide-y divide-[var(--hairline-subtle)] border-y border-[var(--hairline-subtle)]">
                        {work.caseStudy.reflections?.map((item, idx) => (
                          <li
                            key={`${work.id}-reflection-${idx}`}
                            className="py-4 flex items-baseline gap-3.5"
                          >
                            <span className="font-mono text-xs font-semibold text-[var(--ink-muted)] tabular-nums shrink-0">
                              R{idx + 1}
                            </span>
                            <p className="text-sm sm:text-[15px] leading-[1.78] text-[var(--ink-secondary)] max-w-[72ch]">
                              {item.zh}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </section>
              )}

              {/* ── Band 8: External Proof & Contextual AI Q&A Prompt Chips ── */}
              <section
                data-case-section
                aria-label="外部链接与 AI 深度追问"
                className="pt-10 border-t border-[var(--hairline-strong)] flex flex-col gap-6"
              >
                {work.links.length > 0 && (
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-3">
                      VERIFIED LINKS · 外部链接与实证
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {work.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#141416]/20 bg-[#FFFDF8] hover:border-[#FF4D00] text-xs sm:text-sm font-mono text-[#141416] hover:text-[#D93E00] transition-colors"
                        >
                          <span>{link.label.zh}</span>
                          {link.label.en && (
                            <span className="text-[var(--ink-muted)] hidden sm:inline">
                              · {link.label.en}
                            </span>
                          )}
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <div className="border border-[#141416]/10 bg-[#FFFDF8]/85 rounded-[10px] p-5 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Sparkles
                        size={15}
                        className="text-[#FF4D00] shrink-0"
                        aria-hidden="true"
                      />
                      <h3 className="text-sm sm:text-base font-bold text-[#141416]">
                        向马子航的 AI 分身追问此项目
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-[#71717A]">
                      RAG CONTEXTUAL Q&A
                    </span>
                  </div>

                  <p className="mt-1.5 text-xs sm:text-[13px] text-[#52525B]">
                    点击任意问题直接唤起对话窗口，深入了解本项目的技术实现、设计权衡与个人分工：
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {starterPrompts.map((prompt, idx) => (
                      <button
                        key={`rag-prompt-${idx}`}
                        type="button"
                        onClick={() => openRagChat(prompt)}
                        className="text-left inline-flex items-center gap-2 px-3.5 py-2.5 rounded-md bg-[#FDF8ED] border border-[#141416]/15 hover:border-[#FF4D00] text-xs sm:text-[13px] leading-snug text-[#141416] hover:text-[#D93E00] transition-colors"
                      >
                        <span>{prompt}</span>
                        <ArrowUpRight
                          size={13}
                          className="shrink-0 opacity-75"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>

      {/* ── Band 9: Prev / Next Project Footer + Mode Return Bar ── */}
      <footer
        aria-label="相邻项目与模式导航"
        className="border-t border-[#141416]/15 bg-[#F4EFE2]/70"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-12">
          <Suspense
            fallback={
              <PrevNextCards
                prevWork={prevWork}
                nextWork={nextWork}
                forwardQuery=""
              />
            }
          >
            <PrevNextNavWithParams
              workSlug={work.slug}
              prevWork={prevWork}
              nextWork={nextWork}
            />
          </Suspense>

          <div className="mt-8 pt-6 border-t border-[#141416]/10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-mono">
            <Link
              href="/?mode=overview"
              className="text-[#141416] hover:text-[#D93E00] transition-colors"
            >
              作品全览 Overview
            </Link>
            <span className="text-[#71717A]" aria-hidden="true">
              ·
            </span>
            <Link
              href={`/?mode=flight&focus=${encodeURIComponent(work.slug)}`}
              className="text-[#141416] hover:text-[#D93E00] transition-colors"
            >
              漫游模式 Flight
            </Link>
            <span className="text-[#71717A]" aria-hidden="true">
              ·
            </span>
            <Link
              href="/"
              className="text-[#52525B] hover:text-[#141416] transition-colors"
            >
              JONY MA. 主页
            </Link>
          </div>
        </div>
      </footer>

      {/* Accessible Portal Lightbox */}
      <MediaLightbox
        items={allMedia}
        initialIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  );
}
