"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import dynamic from "next/dynamic";
import WelcomeContent from "@/components/WelcomeContent";
import AboutContent from "@/components/AboutContent";
import DisciplineContent from "@/components/DisciplineContent";
import ScrollIndicator from "@/components/ui/ScrollIndicator";
import WorkCanvas from "@/components/WorkCanvas";
import WorksProgress from "@/components/ui/WorksProgress";
import FlyingMascot from "@/components/FlyingMascot";
import Clouds, { CLOUD_SYMBOLS } from "@/components/Clouds";
import NavBar from "@/components/NavBar";
import CategoryIntro from "@/components/CategoryIntro";
import AboutMeCard from "@/components/AboutCard";
import { disciplines } from "@/data/disciplines";
import { getFlightWorks, getOverviewWorks } from "@/data/works";
import { aboutCards } from "@/data/about-cards";
import {
  setupFlightTimeline,
} from "@/lib/flightTimeline";
import {
  scrollToCategory,
  scrollToStage,
  scrollToWork,
} from "@/lib/scrollToCategory";

const Beams = dynamic(() => import("@/components/ui/Beams"), { ssr: false });

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export type PortfolioMode = "flight" | "overview";

export interface FlightShowcaseProps {
  mode?: PortfolioMode;
  onModeChange: (mode: PortfolioMode) => void;
  focusWork?: string | null;
}

const CATEGORY_MASCOT_NOTES: Partial<Record<string, string>> = {
  internship:
    "在 JAKA 与字节跳动实习最大的收获，是学会在真实复杂系统中用可验证的指标推动产品落地。",
};

const ABOUT_SECTION_CLOUDS = [
  { left: "3%", top: "9%", scale: 1.38, delay: 0 },
  { left: "28%", bottom: "12%", scale: 0.72, delay: 4 },
  { right: "26%", top: "14%", scale: 1.16, delay: 6 },
  { right: "5%", bottom: "10%", scale: 0.86, delay: 9 },
];

const THEATER_BEAM_LAYERS = [
  { rotation: -20, beamNumber: 5, lightColor: "#e0eeff", speed: 1.2 },
  { rotation: 20, beamNumber: 5, lightColor: "#ffe8d0", speed: 1.0 },
  { rotation: 30, beamNumber: 6, lightColor: "#ffffff", speed: 1.5 },
];

export default function FlightShowcase({
  mode = "flight",
  onModeChange,
  focusWork = null,
}: FlightShowcaseProps) {
  const masterRef = useRef<HTMLDivElement>(null);
  const initialFocusRef = useRef<string | null>(focusWork);
  const handledFocusRef = useRef<string | null>(null);

  const [isInTheater, setIsInTheater] = useState(true);
  const [layoutMode, setLayoutMode] = useState<"horizontal" | "vertical">(
    "horizontal",
  );

  const flightWorks = useMemo(() => getFlightWorks(), []);
  const totalWorks = useMemo(() => getOverviewWorks().length, []);

  const groupedDisciplines = useMemo(() => {
    return disciplines
      .map((disc) => ({
        discipline: disc,
        items: flightWorks.filter((w) => w.disciplineId === disc.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [flightWorks]);

  const timelineCategories = useMemo(
    () =>
      groupedDisciplines.map(({ discipline }) => ({
        id: discipline.id,
        label: discipline.title.zh,
        mascotMessage: CATEGORY_MASCOT_NOTES[discipline.id],
      })),
    [groupedDisciplines],
  );

  const timelineWorks = useMemo(
    () =>
      flightWorks.map((w) => ({
        id: w.id,
        slug: w.slug,
        legacySlugs: w.legacySlugs,
      })),
    [flightWorks],
  );

  const timelineAboutCards = useMemo(
    () =>
      aboutCards.map((c) => ({
        id: c.id,
        mascotLine: c.mascotLine,
      })),
    [],
  );

  // 使用同步 layoutEffect，保证卸载切换 Overview 前 GSAP pin-spacer 已彻底还原，避免 React 19 removeChild 崩溃
  useIsomorphicLayoutEffect(() => {
    const container = masterRef.current;
    if (!container) return;

    const initialFocus = initialFocusRef.current;
    if (initialFocus) {
      handledFocusRef.current = initialFocus;
    }

    const cleanup = setupFlightTimeline({
      container,
      categories: timelineCategories,
      aboutCards: timelineAboutCards,
      works: timelineWorks,
      focusWork: initialFocus,
      onTheaterActiveChange: setIsInTheater,
      onLayoutModeChange: setLayoutMode,
    });

    return cleanup;
  }, [timelineCategories, timelineAboutCards, timelineWorks]);

  // 运行时若外部切换 focusWork（例如已挂载状态下二次定位），立即平滑或瞬移到位
  useEffect(() => {
    if (!focusWork || focusWork === handledFocusRef.current) return;
    handledFocusRef.current = focusWork;
    const rafId = window.requestAnimationFrame(() => {
      scrollToWork(focusWork, { immediate: true });
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [focusWork]);

  const handleEnterOverview = useCallback(() => {
    onModeChange("overview");
  }, [onModeChange]);

  const handleJumpToAbout = useCallback(() => {
    scrollToStage(2);
  }, []);

  const handleJumpToWork = useCallback(() => {
    const firstDiscipline = groupedDisciplines[0]?.discipline.id ?? "hci-ai";
    scrollToCategory(firstDiscipline);
  }, [groupedDisciplines]);

  const handleExploreStage3 = useCallback(() => {
    scrollToStage(3);
  }, []);

  let globalIndex = 0;

  return (
    <div className="flight-showcase-root">
      <main
        id="master-pin-container"
        ref={masterRef}
        data-layout={layoutMode}
        className="relative min-h-screen w-full overflow-x-clip bg-[#2E2E2E] motion-safe:lg:h-screen motion-safe:lg:overflow-hidden"
      >
      {/* 主轨道：桌面 ≥1024px 且非减少动效为横向 Flex；移动端/减少动效为原生竖向流 */}
      <div
        id="master-track"
        className="relative z-10 flex w-full flex-col motion-safe:lg:h-screen motion-safe:lg:w-max motion-safe:lg:flex-row"
        style={{ willChange: "transform" }}
      >
        {/* ── 胶片第一格：3D 暗黑剧场（Stage 1, 2, 3） ── */}
        <div
          id="theater-stage"
          className="relative flex w-full flex-col motion-safe:lg:block motion-safe:lg:h-screen motion-safe:lg:w-screen motion-safe:lg:flex-shrink-0"
          style={{ perspective: "2000px" }}
        >
          {/* 单一合并 WebGL Canvas（3→1 减载），滚入 Stage 4 自动暂停渲染 */}
          <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            <div className="absolute inset-0 opacity-30">
              <Beams active={isInTheater} layers={THEATER_BEAM_LAYERS} />
            </div>
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 45% 55% at 50% 50%, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.15) 60%, transparent 100%), radial-gradient(ellipse 40% 60% at 12% 50%, rgba(0,0,0,0.06) 0%, transparent 100%), radial-gradient(ellipse 40% 60% at 88% 50%, rgba(0,0,0,0.06) 0%, transparent 100%)",
              }}
            />
          </div>

          {/* Stage 1: Welcome */}
          <div
            id="stage1"
            className="relative z-30 flex min-h-[100svh] w-full items-center justify-center motion-safe:lg:absolute motion-safe:lg:inset-0 motion-safe:lg:h-full"
            style={{ transformStyle: "preserve-3d", pointerEvents: "auto" }}
          >
            <WelcomeContent
              onEnterOverview={handleEnterOverview}
              onJumpToAbout={handleJumpToAbout}
              onJumpToWork={handleJumpToWork}
              totalWorks={totalWorks}
            />
          </div>

          {/* Stage 2: About */}
          <div
            id="stage2"
            className="relative z-20 flex min-h-[90svh] w-full items-center justify-center py-12 motion-safe:lg:absolute motion-safe:lg:inset-0 motion-safe:lg:h-full motion-safe:lg:min-h-0 motion-safe:lg:py-0 motion-safe:lg:opacity-0"
            style={{ transformStyle: "preserve-3d" }}
          >
            <AboutContent onExplore={handleExploreStage3} />
          </div>

          {/* Stage 3: Discipline Directory */}
          <div
            id="stage3"
            className="relative z-10 flex min-h-[90svh] w-full items-center justify-center py-12 motion-safe:lg:absolute motion-safe:lg:inset-0 motion-safe:lg:h-full motion-safe:lg:min-h-0 motion-safe:lg:py-0 motion-safe:lg:opacity-0"
            style={{ transformStyle: "preserve-3d" }}
          >
            <DisciplineContent
              onEnterOverview={handleEnterOverview}
              totalWorks={totalWorks}
            />
          </div>

          {/* 滚动提示（仅桌面横轨剧场使用） */}
          <ScrollIndicator />
        </div>

        {/* ── 胶片后续区域：Stage 4 暖白纸面画廊漫游世界 ── */}
        <div
          id="stage4-wrapper"
          className="relative z-[4] flex w-full flex-col bg-[#FDF8ED] motion-safe:lg:h-screen motion-safe:lg:w-max motion-safe:lg:flex-row motion-safe:lg:flex-shrink-0 motion-safe:lg:overflow-hidden"
        >
          {/* 暖白纸面云朵装饰层（z-0：自然隐于后续暗色章节幕墙之后，避免白云窜入暗底） */}
          <Clouds
            id="stage4-clouds"
            className="z-0"
            workCount={flightWorks.length}
          />

          {/* 视口级 2D Canvas 波浪轨迹（z-[1]：浮于暖纸与暗色幕墙之上、卡片与标题之下，全程不断线） */}
          <canvas
            id="guide-line-canvas"
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-[1] hidden motion-safe:lg:block"
            style={{ opacity: 0, visibility: "visible", willChange: "transform" }}
          />

          {/* 5 大学科章节页 + 精选 Flight 作品 */}
          {groupedDisciplines.map(({ discipline, items }, groupIdx) => {
            const spacerPx =
              discipline.flightSpacerPx ?? (groupIdx > 0 ? 120 : 0);

            return (
              <React.Fragment key={discipline.id}>
                {spacerPx > 0 && (
                  <div
                    aria-hidden="true"
                    className="hidden h-screen flex-shrink-0 motion-safe:lg:block"
                    style={{ width: `${spacerPx}px` }}
                  />
                )}
                <CategoryIntro
                  id={`category-${discipline.id}`}
                  title={discipline.title.zh}
                  subtitle={discipline.intro.zh}
                  bgColor="#2E2E2E"
                  cloudVariantOffset={groupIdx * 2}
                />
                {items.map((work) => (
                  <WorkCanvas
                    key={work.id}
                    work={work}
                    index={globalIndex++}
                  />
                ))}
              </React.Fragment>
            );
          })}

          {/* About Me 终章融合幕墙：标题引导与经历卡片同屏衔接入场，波浪实线在卡片后方贯穿至终点 */}
          <div
            aria-hidden="true"
            className="hidden h-screen w-32 flex-shrink-0 motion-safe:lg:block"
          />
          <section
            id="category-about"
            data-category-intro
            aria-label="关于我"
            className="relative flex w-full flex-col items-center gap-8 px-5 py-16 motion-safe:lg:h-screen motion-safe:lg:w-max motion-safe:lg:flex-row motion-safe:lg:flex-shrink-0 motion-safe:lg:items-center motion-safe:lg:gap-[clamp(32px,3.6vw,56px)] motion-safe:lg:px-[clamp(56px,6.5vw,104px)] motion-safe:lg:pt-[var(--hud-top)] motion-safe:lg:pb-[var(--hud-bottom)]"
          >
            {/* 暗灰背景层置于 z-0（盖住暖纸白云，同时让 z-[1] 的国际橙波浪线自然浮于卡片后方） */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 bg-[#2E2E2E]"
            />

            {/* 终章低透明度装饰云与极简建筑圆弧（z-0） */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden motion-safe:lg:block"
            >
              <div
                className="absolute rounded-full opacity-[0.06]"
                style={{
                  width: "52vw",
                  height: "52vw",
                  left: "-14vw",
                  top: "-18vw",
                  border: "2px solid #FF4D00",
                }}
              />
              {ABOUT_SECTION_CLOUDS.map((c, i) => {
                const meta = CLOUD_SYMBOLS[(i + 1) % CLOUD_SYMBOLS.length];
                return (
                  <div
                    key={`about-cloud-${i}`}
                    data-cloud
                    className="absolute opacity-80"
                    style={{
                      left: c.left,
                      right: c.right,
                      top: c.top,
                      bottom: c.bottom,
                      width: Math.round(meta.baseW * 0.9 * c.scale),
                      height: Math.round(meta.baseH * 0.9 * c.scale),
                      transform: i % 2 === 1 ? "scaleX(-1)" : undefined,
                    }}
                  >
                    <svg
                      viewBox={meta.viewBox}
                      className="animate-cloud-drift h-full w-full"
                      style={
                        {
                          animationDuration: `${30 + i * 6}s`,
                          animationDelay: `-${c.delay}s`,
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

            {/* 左侧 About Me 章节开篇列（直接衔接首张卡片，彻底消除整屏空黑留白） */}
            <div className="relative z-10 flex w-full max-w-[520px] flex-shrink-0 flex-col items-start text-left motion-safe:lg:mr-4 motion-safe:lg:w-[clamp(360px,31vw,460px)] motion-safe:lg:max-w-none">
              <span className="unseen-eyebrow mb-3 font-mono text-xs uppercase tracking-[0.24em] text-zinc-400">
                ABOUT ME · 个人自述
              </span>
              <h2 className="unseen-title-wrap font-sans font-black leading-[1.06] tracking-[0.03em] text-white text-[clamp(2.5rem,4.4vw,4.5rem)]">
                <span className="unseen-char" style={{ "--char-delay": "0ms" } as React.CSSProperties}>A</span>
                <span className="unseen-char" style={{ "--char-delay": "28ms" } as React.CSSProperties}>b</span>
                <span className="unseen-char" style={{ "--char-delay": "56ms" } as React.CSSProperties}>o</span>
                <span className="unseen-char" style={{ "--char-delay": "84ms" } as React.CSSProperties}>u</span>
                <span className="unseen-char" style={{ "--char-delay": "112ms" } as React.CSSProperties}>t</span>
                {" "}
                <span className="unseen-char" style={{ "--char-delay": "150ms" } as React.CSSProperties}>M</span>
                <span className="unseen-char" style={{ "--char-delay": "178ms" } as React.CSSProperties}>e</span>
              </h2>
              <p className="unseen-body-stage mt-5 font-sans text-[clamp(0.9375rem,0.98vw,1.03125rem)] leading-[1.78] text-zinc-300">
                <span
                  className="unseen-line"
                  style={{ "--line-delay": "140ms" } as React.CSSProperties}
                >
                  从建筑结构训练到工业设计，再到 AI 与全栈系统——
                </span>
                <span
                  className="unseen-line"
                  style={{ "--line-delay": "240ms" } as React.CSSProperties}
                >
                  始终追问「如何让人的生活变好一点」。
                </span>
              </p>
              <div
                aria-hidden="true"
                className="unseen-cta mt-7 h-[2px] w-14 rounded-full bg-[#FF4D00]"
              />
            </div>

            {/* 个人经历卡片（紧随 About Me 同屏入场） */}
            {aboutCards.map((card) => (
              <AboutMeCard key={card.id} card={card} />
            ))}

            {/* 尾部 Flex End-Cap 列：To be continued + 全览入口（零绝对定位碰撞） */}
            <div className="relative z-[3] flex flex-shrink-0 flex-col items-center justify-center gap-4 py-10 text-center motion-safe:lg:w-[clamp(280px,28vw,420px)] motion-safe:lg:py-0">
              <span className="font-mono text-xs uppercase tracking-[0.28em] text-zinc-400">
                FINALE · 2026
              </span>
              <p
                className="font-mono font-black tracking-[0.12em] text-white"
                style={{ fontSize: "clamp(1.75rem, 2.8vw, 2.75rem)" }}
              >
                To be continued
              </p>
              <button
                type="button"
                onClick={handleEnterOverview}
                className="group mt-3 inline-flex cursor-pointer items-center font-mono text-xs tracking-[0.25em] text-[#FF4D00] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF4D00]"
              >
                <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1.5">
                  「
                </span>
                <span className="px-1 transition-all duration-300 group-hover:tracking-[0.35em]">
                  全览全部 {totalWorks} 项作品 ↗
                </span>
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                  」
                </span>
              </button>
            </div>
          </section>
        </div>
      </div>

      {/* HUD 层：无 position/z-index 包装，避免截断子控件各自的固定定位层叠上下文 */}
      <div id="stage4-hud">
        <FlyingMascot
          id="flying-mascot"
          isHorizontal={layoutMode === "horizontal"}
        />
        <NavBar
          mode={mode}
          onModeChange={onModeChange}
          visible={layoutMode === "vertical" ? !isInTheater : undefined}
        />
      </div>

      {/* 右下角单源进度指示器（直连 DOM 引用，滚动期间 0 次 React 重渲染） */}
      <WorksProgress />
      </main>
    </div>
  );
}
