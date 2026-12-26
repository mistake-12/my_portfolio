"use client";

import {
  Suspense,
  type CSSProperties,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  disciplines,
  getDisciplineById,
  type DisciplineId,
} from "@/data/disciplines";
import { getOverviewWorks, type Work } from "@/data/works";
import { openRagChat } from "@/lib/mascot-events";
import { OVERVIEW_DISCIPLINE_EVENT } from "@/components/NavBar";
import OverviewCard from "@/components/OverviewCard";
import OverviewLedger from "@/components/OverviewLedger";

export interface PortfolioOverviewProps {
  onEnterFlight?: (workSlug?: string) => void;
}

type DisciplineFilter = "all" | DisciplineId;
type YearFilter = "all" | "2026" | "2025" | "2024" | "2022-2023";
type SourceFilter = "all" | "featured" | "live" | "pdf" | "local";
type DensityMode = "sheet" | "ledger";
type SortMode = "featured" | "newest";

const VALID_DISCIPLINES = new Set<string>([
  "all",
  "hci-ai",
  "industrial",
  "software",
  "internship",
  "other",
]);
const VALID_YEARS = new Set<string>(["all", "2026", "2025", "2024", "2022-2023"]);
const VALID_SOURCES = new Set<string>(["all", "featured", "live", "pdf", "local"]);

const RETURN_STATE_KEY = "jm_return_state";
const RETURN_STATE_TTL_MS = 30 * 60 * 1000;
const MASTHEAD_TITLE = "全部作品索引";
const MASTHEAD_TITLE_CHARS = Array.from(MASTHEAD_TITLE);

interface ReturnStatePayload {
  scrollY: number;
  mode: "overview" | "flight";
  timestamp: number;
}

function parseDiscipline(raw: string | null): DisciplineFilter {
  return raw && VALID_DISCIPLINES.has(raw) ? (raw as DisciplineFilter) : "all";
}

function parseYear(raw: string | null): YearFilter {
  return raw && VALID_YEARS.has(raw) ? (raw as YearFilter) : "all";
}

function parseSource(raw: string | null): SourceFilter {
  return raw && VALID_SOURCES.has(raw) ? (raw as SourceFilter) : "all";
}

function parseDensity(raw: string | null): DensityMode {
  return raw === "ledger" ? "ledger" : "sheet";
}

function parseSort(raw: string | null): SortMode {
  return raw === "newest" ? "newest" : "featured";
}

function matchesYear(work: Work, year: YearFilter): boolean {
  if (year === "all") return true;
  if (year === "2026") return work.sortYear === 2026 || work.year.includes("2026");
  if (year === "2025") return work.sortYear === 2025 || work.year.includes("2025");
  if (year === "2024") return work.sortYear === 2024 || work.year.includes("2024");
  if (year === "2022-2023") {
    return (
      work.sortYear <= 2023 ||
      work.year.includes("2022") ||
      work.year.includes("2023")
    );
  }
  return true;
}

function matchesSource(work: Work, source: SourceFilter): boolean {
  if (source === "all") return true;
  if (source === "featured") return work.tier === "hero";
  if (source === "live") {
    return (
      work.links.some((l) => l.kind === "live") ||
      (work.provenance.statusBadge?.zh.includes("上线") ?? false) ||
      (work.provenance.statusBadge?.zh.includes("落地") ?? false) ||
      (work.provenance.statusBadge?.en?.toLowerCase().includes("shipped") ?? false)
    );
  }
  if (source === "pdf") {
    return (
      work.provenance.source === "pdf-portfolio" ||
      Boolean(work.provenance.pdfPages)
    );
  }
  if (source === "local") return work.provenance.source === "local-agy";
  return true;
}

function matchesKeyword(work: Work, query: string): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;

  const haystack = [
    work.serial,
    work.title.zh,
    work.title.en ?? "",
    work.tagline.zh,
    work.tagline.en ?? "",
    work.summary.zh,
    work.categoryLabel.zh,
    work.highlightMetric ?? "",
    work.metadata.role.zh,
    work.metadata.context.zh,
    ...work.tags,
    ...work.metadata.tools,
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(normalized);
}

function PortfolioOverviewInner({ onEnterFlight }: PortfolioOverviewProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const allWorks = useMemo(() => getOverviewWorks(), []);

  const [activeDiscipline, setActiveDiscipline] = useState<DisciplineFilter>(() =>
    parseDiscipline(searchParams.get("disc")),
  );
  const [activeYear, setActiveYear] = useState<YearFilter>(() =>
    parseYear(searchParams.get("year")),
  );
  const [activeSource, setActiveSource] = useState<SourceFilter>(() =>
    parseSource(searchParams.get("source")),
  );
  const [density, setDensity] = useState<DensityMode>(() =>
    parseDensity(searchParams.get("density")),
  );
  const [sortBy, setSortBy] = useState<SortMode>(() =>
    parseSort(searchParams.get("sort")),
  );
  const [searchQuery, setSearchQuery] = useState<string>(
    () => searchParams.get("q") ?? "",
  );
  const [entered, setEntered] = useState(false);
  const lastWrittenQueryRef = useRef<string | null>(null);

  // Trigger Unseen Studio joe.out masthead entrance on mount
  useEffect(() => {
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
  }, []);

  // Sync incoming searchParams only when driven by external navigation (not our own replaceState)
  const incomingSearchStr = searchParams.toString();
  useEffect(() => {
    if (lastWrittenQueryRef.current === incomingSearchStr) {
      return;
    }
    setActiveDiscipline(parseDiscipline(searchParams.get("disc")));
    setActiveYear(parseYear(searchParams.get("year")));
    setActiveSource(parseSource(searchParams.get("source")));
    setDensity(parseDensity(searchParams.get("density")));
    setSortBy(parseSort(searchParams.get("sort")));
    setSearchQuery(searchParams.get("q") ?? "");
  }, [incomingSearchStr, searchParams]);

  // Listen to NavBar discipline dropdown selection while in Overview Mode
  useEffect(() => {
    const handleNavDiscipline = (event: Event) => {
      const custom = event as CustomEvent<{ discipline: DisciplineFilter }>;
      const next = custom.detail?.discipline;
      if (next && VALID_DISCIPLINES.has(next)) {
        setActiveDiscipline(next);
      }
    };
    window.addEventListener(OVERVIEW_DISCIPLINE_EVENT, handleNavDiscipline);
    return () => {
      window.removeEventListener(OVERVIEW_DISCIPLINE_EVENT, handleNavDiscipline);
    };
  }, []);

  // Sync non-default filters cleanly to URL via replaceState (preserving / vs /works)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const pathname = window.location.pathname;
    const params = new URLSearchParams();
    if (pathname === "/") {
      params.set("mode", "overview");
    }
    if (activeDiscipline !== "all") params.set("disc", activeDiscipline);
    if (activeYear !== "all") params.set("year", activeYear);
    if (activeSource !== "all") params.set("source", activeSource);
    if (density !== "sheet") params.set("density", density);
    if (sortBy !== "featured") params.set("sort", sortBy);
    if (searchQuery.trim()) params.set("q", searchQuery.trim());

    const qs = params.toString();
    lastWrittenQueryRef.current = qs;
    const nextUrl = qs ? `${pathname}?${qs}` : pathname;
    const currentUrl = `${window.location.pathname}${window.location.search}`;
    if (nextUrl !== currentUrl) {
      window.history.replaceState(null, "", nextUrl);
    }
  }, [activeDiscipline, activeYear, activeSource, density, sortBy, searchQuery]);

  // Restore scroll position cleanly when returning from /work/[slug]
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.sessionStorage.getItem(RETURN_STATE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<ReturnStatePayload>;
      if (
        parsed.mode === "overview" &&
        typeof parsed.scrollY === "number" &&
        parsed.scrollY > 0 &&
        typeof parsed.timestamp === "number" &&
        Date.now() - parsed.timestamp < RETURN_STATE_TTL_MS
      ) {
        window.sessionStorage.removeItem(RETURN_STATE_KEY);
        const targetY = parsed.scrollY;
        const rafId = window.requestAnimationFrame(() => {
          window.scrollTo({ top: targetY, behavior: "auto" });
        });
        return () => window.cancelAnimationFrame(rafId);
      }
    } catch {
      // Ignore malformed sessionStorage
    }
  }, []);

  const persistReturnState = useCallback(() => {
    if (typeof window === "undefined") return;
    try {
      const payload: ReturnStatePayload = {
        scrollY: window.scrollY,
        mode: "overview",
        timestamp: Date.now(),
      };
      window.sessionStorage.setItem(RETURN_STATE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, []);

  const handleEnterFlight = useCallback(
    (workSlug?: string) => {
      if (onEnterFlight) {
        onEnterFlight(workSlug);
        return;
      }
      if (workSlug) {
        router.push(`/?mode=flight&focus=${encodeURIComponent(workSlug)}`);
      } else {
        router.push("/?mode=flight");
      }
    },
    [onEnterFlight, router],
  );

  // Base list filtered by Year + Source + Keyword (for live discipline tab counts)
  const facetFilteredWorks = useMemo(() => {
    return allWorks.filter(
      (work) =>
        matchesYear(work, activeYear) &&
        matchesSource(work, activeSource) &&
        matchesKeyword(work, searchQuery),
    );
  }, [allWorks, activeYear, activeSource, searchQuery]);

  const disciplineCounts = useMemo(() => {
    const counts: Record<DisciplineFilter, number> = {
      all: facetFilteredWorks.length,
      "hci-ai": 0,
      industrial: 0,
      software: 0,
      internship: 0,
      other: 0,
    };
    for (const work of facetFilteredWorks) {
      counts[work.disciplineId] = (counts[work.disciplineId] ?? 0) + 1;
    }
    return counts;
  }, [facetFilteredWorks]);

  const filteredWorks = useMemo(() => {
    const list =
      activeDiscipline === "all"
        ? facetFilteredWorks
        : facetFilteredWorks.filter((w) => w.disciplineId === activeDiscipline);

    const sorted = [...list];
    if (sortBy === "newest") {
      sorted.sort((a, b) => b.sortYear - a.sortYear || a.order - b.order);
    } else {
      sorted.sort((a, b) => a.order - b.order);
    }
    return sorted;
  }, [facetFilteredWorks, activeDiscipline, sortBy]);

  const hasActiveFilters =
    activeDiscipline !== "all" ||
    activeYear !== "all" ||
    activeSource !== "all" ||
    sortBy !== "featured" ||
    searchQuery.trim().length > 0;

  const resetFilters = useCallback(() => {
    setActiveDiscipline("all");
    setActiveYear("all");
    setActiveSource("all");
    setSortBy("featured");
    setSearchQuery("");
  }, []);

  const getDetailHref = useCallback(
    (work: Work): string => {
      const params = new URLSearchParams();
      params.set("from", "overview");
      if (activeDiscipline !== "all") params.set("disc", activeDiscipline);
      if (activeYear !== "all") params.set("year", activeYear);
      if (activeSource !== "all") params.set("source", activeSource);
      if (density !== "sheet") params.set("density", density);
      if (sortBy !== "featured") params.set("sort", sortBy);
      return `/work/${work.slug}?${params.toString()}`;
    },
    [activeDiscipline, activeYear, activeSource, density, sortBy],
  );

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[#FDF8ED] text-[#141416]">
      {/* ── Architectural Gallery Masthead ── */}
      <header className="border-b border-[#141416]/10 pt-20 md:pt-24">
        <div className="mx-auto max-w-[1400px] px-5 pb-6 md:px-10 md:pb-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            {/* Left Identity & Readout */}
            <div className={`min-w-0 ${entered ? "is-visible" : ""}`}>
              <div className="unseen-eyebrow unseen-always-animate flex flex-wrap items-center gap-2 font-mono text-[12px] uppercase tracking-[0.16em] text-[#71717A]">
                <button
                  type="button"
                  onClick={() => handleEnterFlight()}
                  className="cursor-pointer font-bold text-[#141416] transition-colors hover:text-[#FF4D00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D00]"
                >
                  JONY MA.
                </button>
                <span aria-hidden="true">/</span>
                <span>PORTFOLIO INDEX · 作品全览</span>
              </div>

              <h1
                aria-label={MASTHEAD_TITLE}
                className="unseen-title-wrap unseen-always-animate mt-2 font-sans text-[clamp(1.85rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[0.04em] text-[#141416]"
              >
                {MASTHEAD_TITLE_CHARS.map((char, idx) => (
                  <span
                    key={`${char}-${idx}`}
                    aria-hidden="true"
                    className="unseen-char"
                    style={
                      {
                        "--char-delay": `${idx * 35}ms`,
                      } as CSSProperties
                    }
                  >
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
              </h1>

              <p className="unseen-body-stage unseen-always-animate mt-2 font-mono text-[12px] leading-[1.5] tabular-nums text-[#52525B]">
                <span
                  className="unseen-line"
                  style={{ "--line-delay": "140ms" } as CSSProperties}
                >
                  显示{" "}
                  <span className="font-bold text-[#141416]">
                    {filteredWorks.length}
                  </span>{" "}
                  / {allWorks.length} 项作品 · 2022–2026
                  {activeDiscipline !== "all" && (
                    <span>
                      {" "}
                      · {getDisciplineById(activeDiscipline).title.zh}
                    </span>
                  )}
                </span>
              </p>
            </div>

            {/* Right Controls: Density Toggle + Flight Return + Ask AI */}
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Density Switcher */}
              <div
                role="group"
                aria-label="视图密度切换"
                className="inline-flex items-center rounded-full border border-[#141416]/10 bg-[#F4EFE2] p-0.5"
              >
                <button
                  type="button"
                  aria-pressed={density === "sheet"}
                  onClick={() => setDensity("sheet")}
                  className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[12px] font-semibold transition-all duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF4D00] ${
                    density === "sheet"
                      ? "bg-[#141416] text-[#FDF8ED] shadow-sm"
                      : "text-[#52525B] hover:text-[#141416]"
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>画册全览</span>
                  <span className="hidden sm:inline font-mono opacity-75">
                    Sheet
                  </span>
                </button>
                <button
                  type="button"
                  aria-pressed={density === "ledger"}
                  onClick={() => setDensity("ledger")}
                  className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[12px] font-semibold transition-all duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF4D00] ${
                    density === "ledger"
                      ? "bg-[#141416] text-[#FDF8ED] shadow-sm"
                      : "text-[#52525B] hover:text-[#141416]"
                  }`}
                >
                  <List className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>目录索引</span>
                  <span className="hidden sm:inline font-mono opacity-75">
                    Ledger
                  </span>
                </button>
              </div>

              {/* Flight Mode Jump */}
              <button
                type="button"
                onClick={() => handleEnterFlight()}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#141416]/20 bg-[#FFFDF8] px-3.5 font-mono text-[12px] font-medium text-[#141416] transition-colors hover:border-[#FF4D00] hover:text-[#D93E00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF4D00]"
              >
                <span>漫游模式 Flight</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              {/* Ask 马子航 AI Button */}
              <button
                type="button"
                onClick={() => openRagChat()}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#141416] px-3.5 font-mono text-[12px] font-medium text-[#FDF8ED] transition-colors hover:bg-[#FF4D00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D00]"
              >
                <Sparkles
                  className="h-3.5 w-3.5 text-[#FF6B2B]"
                  aria-hidden="true"
                />
                <span>Ask 马子航</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Hairline Filter Rail ── */}
      <section
        id="overview-filter-rail"
        aria-label="作品筛选与排序"
        className="border-b border-[#141416]/10 bg-[#FDF8ED]"
      >
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          {/* Discipline Underline Tabs */}
          <div
            role="tablist"
            aria-label="按学科分类筛选"
            className="flex items-center gap-1 overflow-x-auto sm:gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeDiscipline === "all"}
              onClick={() => setActiveDiscipline("all")}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap border-b-2 px-2.5 py-3.5 text-[13px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF4D00] ${
                activeDiscipline === "all"
                  ? "border-[#FF4D00] font-semibold text-[#141416]"
                  : "border-transparent text-[#52525B] hover:text-[#141416]"
              }`}
            >
              <span>全部</span>
              <span className="font-mono text-[12px] tabular-nums text-[#71717A]">
                ({disciplineCounts.all})
              </span>
            </button>

            {disciplines.map((disc) => {
              const isSelected = activeDiscipline === disc.id;
              return (
                <button
                  key={disc.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveDiscipline(disc.id)}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap border-b-2 px-2.5 py-3.5 text-[13px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF4D00] ${
                    isSelected
                      ? "border-[#FF4D00] font-semibold text-[#141416]"
                      : "border-transparent text-[#52525B] hover:text-[#141416]"
                  }`}
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: disc.keylineColor }}
                    aria-hidden="true"
                  />
                  <span>{disc.title.zh}</span>
                  <span className="font-mono text-[12px] tabular-nums text-[#71717A]">
                    ({disciplineCounts[disc.id]})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Secondary Facets: Year + Source + Sort + Keyword Search */}
          <div className="flex flex-col gap-3 border-t border-[#141416]/10 py-3.5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              {/* Year Filter */}
              <div className="relative inline-flex items-center">
                <label
                  htmlFor="overview-year-select"
                  className="mr-1.5 font-mono text-[12px] text-[#71717A]"
                >
                  年份
                </label>
                <div className="relative">
                  <select
                    id="overview-year-select"
                    value={activeYear}
                    onChange={(e) => setActiveYear(parseYear(e.target.value))}
                    className="h-8 cursor-pointer appearance-none rounded-lg border border-[#141416]/15 bg-[#FFFDF8] pl-2.5 pr-7 font-mono text-[12px] text-[#141416] transition-colors hover:border-[#141416]/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF4D00]"
                  >
                    <option value="all">全部年份</option>
                    <option value="2026">2026</option>
                    <option value="2025">2025</option>
                    <option value="2024">2024</option>
                    <option value="2022-2023">2022–23</option>
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#71717A]"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Source Filter */}
              <div className="relative inline-flex items-center">
                <label
                  htmlFor="overview-source-select"
                  className="mr-1.5 font-mono text-[12px] text-[#71717A]"
                >
                  来源
                </label>
                <div className="relative">
                  <select
                    id="overview-source-select"
                    value={activeSource}
                    onChange={(e) =>
                      setActiveSource(parseSource(e.target.value))
                    }
                    className="h-8 cursor-pointer appearance-none rounded-lg border border-[#141416]/15 bg-[#FFFDF8] pl-2.5 pr-7 font-mono text-[12px] text-[#141416] transition-colors hover:border-[#141416]/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF4D00]"
                  >
                    <option value="all">全部来源</option>
                    <option value="featured">精选 Hero</option>
                    <option value="live">在线部署 Live</option>
                    <option value="pdf">PDF 完整案例</option>
                    <option value="local">本地交互原型</option>
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#71717A]"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Sort Control */}
              <div className="relative inline-flex items-center">
                <label
                  htmlFor="overview-sort-select"
                  className="mr-1.5 font-mono text-[12px] text-[#71717A]"
                >
                  排序
                </label>
                <div className="relative">
                  <select
                    id="overview-sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(parseSort(e.target.value))}
                    className="h-8 cursor-pointer appearance-none rounded-lg border border-[#141416]/15 bg-[#FFFDF8] pl-2.5 pr-7 font-mono text-[12px] text-[#141416] transition-colors hover:border-[#141416]/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF4D00]"
                  >
                    <option value="featured">精选优先</option>
                    <option value="newest">时间最新</option>
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#71717A]"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg px-2 font-mono text-[12px] font-semibold text-[#D93E00] transition-colors hover:bg-[#141416]/5 hover:text-[#141416]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>重置筛选</span>
                </button>
              )}
            </div>

            {/* Subtle Instant Keyword Search Input */}
            <div className="relative w-full lg:w-[270px]">
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#71717A]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="按关键词检索作品"
                placeholder="检索作品、技术栈、关键词..."
                className="h-8 w-full rounded-lg border border-[#141416]/15 bg-[#FFFDF8] pl-8 pr-7 text-[13px] text-[#141416] placeholder:text-[#71717A] transition-colors hover:border-[#141416]/30 focus:border-[#FF4D00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF4D00]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="清空搜索词"
                  className="absolute right-1.5 top-1/2 inline-flex h-5 w-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded text-[#71717A] hover:text-[#141416]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Content Stage (Sheet Grid OR Ledger Table) ── */}
      <div className="mx-auto max-w-[1400px] px-5 py-8 md:px-10 md:py-12">
        {filteredWorks.length === 0 ? (
          <div className="rounded-[14px] border border-[#141416]/10 bg-[#FFFDF8] px-6 py-16 text-center">
            <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-[#71717A]">
              INDEX · 0 MATCHES
            </p>
            <h2 className="mt-2 text-[20px] font-bold text-[#141416]">
              当前筛选条件下暂无匹配作品
            </h2>
            <p className="mx-auto mt-2 max-w-md text-[14px] leading-relaxed text-[#52525B]">
              尝试放宽年份、来源或关键词条件，即可浏览全部 {allWorks.length}{" "}
              项设计、工程与跨界作品。
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#141416] px-5 py-2.5 font-mono text-[12px] font-bold text-[#FDF8ED] transition-colors hover:bg-[#FF4D00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D00]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>重置所有筛选</span>
            </button>
          </div>
        ) : density === "sheet" ? (
          <section
            aria-label="画册全览网格"
            className="animate-overview-fade-in grid grid-cols-1 gap-x-7 gap-y-11 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredWorks.map((work) => (
              <OverviewCard
                key={work.id}
                work={work}
                discipline={getDisciplineById(work.disciplineId)}
                detailHref={getDetailHref(work)}
                onNavigateDetail={persistReturnState}
                onEnterFlight={handleEnterFlight}
              />
            ))}
          </section>
        ) : (
          <section
            aria-label="目录索引视图"
            className="animate-overview-fade-in"
          >
            <OverviewLedger
              works={filteredWorks}
              getDetailHref={getDetailHref}
              onNavigateDetail={persistReturnState}
              onEnterFlight={handleEnterFlight}
            />
          </section>
        )}
      </div>

      {/* ── Architectural Monograph Colophon Footer ── */}
      <footer className="mt-8 border-t border-[#141416]/10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-4 px-5 py-8 font-mono text-[12px] text-[#71717A] sm:flex-row sm:items-center md:px-10">
          <div>
            JONY MA. · ZIHANG MA (马子航) · PORTFOLIO INDEX 2022–2026
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => handleEnterFlight()}
              className="inline-flex cursor-pointer items-center gap-1 font-semibold text-[#D93E00] transition-colors hover:text-[#141416]"
            >
              <span>漫游模式 Flight</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => openRagChat()}
              className="inline-flex cursor-pointer items-center gap-1 text-[#52525B] transition-colors hover:text-[#141416]"
            >
              <Sparkles
                className="h-3.5 w-3.5 text-[#FF4D00]"
                aria-hidden="true"
              />
              <span>Ask 马子航</span>
            </button>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex cursor-pointer items-center gap-1 text-[#52525B] transition-colors hover:text-[#141416]"
            >
              <span>回到顶部</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </main>
  );
}

function OverviewLoadingFallback() {
  return (
    <main className="min-h-screen w-full bg-[#FDF8ED] text-[#141416]">
      <div className="mx-auto max-w-[1400px] px-5 pt-24 md:px-10">
        <div className="h-4 w-48 rounded bg-[#141416]/10" />
        <div className="mt-3 h-10 w-64 rounded bg-[#141416]/10" />
      </div>
    </main>
  );
}

export default function PortfolioOverview(props: PortfolioOverviewProps) {
  return (
    <Suspense fallback={<OverviewLoadingFallback />}>
      <PortfolioOverviewInner {...props} />
    </Suspense>
  );
}
