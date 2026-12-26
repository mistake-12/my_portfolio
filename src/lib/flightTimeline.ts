import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { buildSweepingFlightPath } from "@/lib/extendPath";
import { showMascotMessage } from "@/lib/mascot-events";

gsap.registerPlugin(ScrollTrigger);

export interface FlightCategoryConfig {
  id: string;
  label: string;
  mascotMessage?: string;
}

export interface FlightAboutCardConfig {
  id: string;
  mascotLine: string;
}

export interface FlightWorkRef {
  id: string;
  slug: string;
  legacySlugs?: string[];
}

export interface FlightProgressState {
  progress: number;
  visible: boolean;
  activeLabel: string;
}

export interface FlightTimelineController {
  isHorizontalActive: () => boolean;
  getTimeline: () => gsap.core.Timeline | null;
  getScrollTrigger: () => ScrollTrigger | null;
  getScrollYForLabel: (label: string) => number | null;
  getScrollYForElement: (
    el: HTMLElement,
    align?: "start" | "center",
  ) => number | null;
  resolveWorkElement: (slugOrId: string) => HTMLElement | null;
  revealElement: (el: HTMLElement) => void;
  refresh: () => void;
}

export interface FlightTimelineOptions {
  container: HTMLElement;
  categories: FlightCategoryConfig[];
  aboutCards: FlightAboutCardConfig[];
  works: FlightWorkRef[];
  focusWork?: string | null;
  onTheaterActiveChange?: (active: boolean) => void;
  onProgressChange?: (state: FlightProgressState) => void;
  onLayoutModeChange?: (mode: "horizontal" | "vertical") => void;
}

let activeController: FlightTimelineController | null = null;

type FlightProgressListener = (state: FlightProgressState) => void;
const progressListeners = new Set<FlightProgressListener>();
let latestProgressState: FlightProgressState = {
  progress: 0,
  visible: false,
  activeLabel: "",
};

/** 供 WorksProgress 直连订阅进度（纯 DOM 更新，避免滚动期间触发 FlightShowcase 全树重渲染） */
export function subscribeFlightProgress(
  listener: FlightProgressListener,
): () => void {
  progressListeners.add(listener);
  listener(latestProgressState);
  return () => {
    progressListeners.delete(listener);
  };
}

function broadcastFlightProgress(state: FlightProgressState): void {
  latestProgressState = state;
  progressListeners.forEach((fn) => fn(state));
}

export function getFlightController(): FlightTimelineController | null {
  return activeController;
}

/** 计算子元素相对于指定祖先容器的纯布局水平偏移（不受 CSS transform 影响） */
export function getOffsetLeftRelativeTo(
  el: HTMLElement,
  ancestor: HTMLElement,
): number {
  let x = 0;
  let cur: HTMLElement | null = el;
  while (cur && cur !== ancestor) {
    x += cur.offsetLeft;
    cur = cur.offsetParent as HTMLElement | null;
  }
  if (cur === ancestor) return x;
  const elRect = el.getBoundingClientRect();
  const ancRect = ancestor.getBoundingClientRect();
  return elRect.left - ancRect.left;
}

interface WaveSample {
  y: number;
  angleDeg: number;
}

interface WaveLUT {
  tileWidth: number;
  step: number;
  yTable: Float32Array;
  angleTable: Float32Array;
  baselineY: number;
}

const WAVE_LUT_STEP = 8;

/**
 * 预采样单周期 Vector 64 路径为 O(1) 周期查找表（仅在初始化与 resize 时执行一次，
 * 滚动期间 0 次 DOM/SVG 几何查询）。
 */
function buildWaveLUT(
  singleTileD: string,
  tileWidth: number,
  baselineY: number,
): WaveLUT {
  const safeTileWidth = Math.max(1, tileWidth);
  const bucketCount = Math.ceil(safeTileWidth / WAVE_LUT_STEP) + 1;
  const yTable = new Float32Array(bucketCount);
  const angleTable = new Float32Array(bucketCount);
  yTable.fill(baselineY);

  const ns = "http://www.w3.org/2000/svg";
  const scratchSvg = document.createElementNS(ns, "svg");
  scratchSvg.setAttribute("aria-hidden", "true");
  scratchSvg.style.cssText =
    "position:fixed;width:0;height:0;opacity:0;pointer-events:none;left:-9999px;top:-9999px";
  const scratchPath = document.createElementNS(ns, "path");
  scratchPath.setAttribute("d", singleTileD);
  scratchPath.setAttribute("fill", "none");
  scratchPath.setAttribute("stroke", "none");
  scratchSvg.appendChild(scratchPath);
  document.body.appendChild(scratchSvg);

  try {
    const totalLen = scratchPath.getTotalLength();
    if (Number.isFinite(totalLen) && totalLen > 0) {
      const sampleCount = Math.max(600, Math.ceil(totalLen / 4));
      const xs = new Float32Array(sampleCount + 1);
      const ys = new Float32Array(sampleCount + 1);

      for (let i = 0; i <= sampleCount; i++) {
        const pt = scratchPath.getPointAtLength((totalLen * i) / sampleCount);
        xs[i] = pt.x;
        ys[i] = pt.y;
      }

      // Vector 64 沿 X 单调递增，线性扫描 O(N) 插值每个桶的精确 Y
      let cursor = 0;
      for (let b = 0; b < bucketCount; b++) {
        const targetX = Math.min(safeTileWidth, b * WAVE_LUT_STEP);
        while (cursor < sampleCount - 1 && xs[cursor + 1] < targetX) {
          cursor++;
        }
        const x0 = xs[cursor];
        const x1 = xs[cursor + 1];
        const span = x1 - x0;
        const t = span > 0.0001 ? clamp((targetX - x0) / span, 0, 1) : 0;
        yTable[b] = ys[cursor] + (ys[cursor + 1] - ys[cursor]) * t;
      }

      // 中心差分计算平滑切线倾角（度），驱动角色沿波浪起伏微倾
      const last = bucketCount - 1;
      for (let b = 0; b < bucketCount; b++) {
        const prevIdx = Math.max(0, b - 2);
        const nextIdx = Math.min(last, b + 2);
        const dx = Math.max(1, (nextIdx - prevIdx) * WAVE_LUT_STEP);
        const dy = yTable[nextIdx] - yTable[prevIdx];
        angleTable[b] = (Math.atan2(dy, dx) * 180) / Math.PI;
      }
    }
  } finally {
    scratchSvg.remove();
  }

  return {
    tileWidth: safeTileWidth,
    step: WAVE_LUT_STEP,
    yTable,
    angleTable,
    baselineY,
  };
}

function sampleWaveLUT(lut: WaveLUT | null, worldX: number): WaveSample {
  if (!lut) return { y: 0, angleDeg: 0 };
  const localX = ((worldX % lut.tileWidth) + lut.tileWidth) % lut.tileWidth;
  const exactIdx = localX / lut.step;
  const last = lut.yTable.length - 1;
  const idx0 = Math.min(last, Math.floor(exactIdx));
  const idx1 = Math.min(last, idx0 + 1);
  const frac = exactIdx - idx0;
  return {
    y: lut.yTable[idx0] + (lut.yTable[idx1] - lut.yTable[idx0]) * frac,
    angleDeg:
      lut.angleTable[idx0] +
      (lut.angleTable[idx1] - lut.angleTable[idx0]) * frac,
  };
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

const UNSEEN_REVEAL_SELECTOR =
  ".reveal-item, .view-link, .unseen-title-wrap, .unseen-body-stage, .unseen-eyebrow, .unseen-cta";

function revealItemsIn(el: HTMLElement): void {
  el.classList.add("is-visible");
  const items = el.querySelectorAll<HTMLElement>(UNSEEN_REVEAL_SELECTOR);
  items.forEach((item) => item.classList.add("is-visible"));
}

function buildWorkLookup(works: FlightWorkRef[]): Map<string, string> {
  const map = new Map<string, string>();
  for (const w of works) {
    map.set(w.id, w.id);
    map.set(`work-${w.id}`, w.id);
    map.set(w.slug, w.id);
    if (w.legacySlugs) {
      for (const alias of w.legacySlugs) {
        map.set(alias, w.id);
      }
    }
  }
  return map;
}

function findWorkElementByLookup(
  slugOrId: string,
  lookup: Map<string, string>,
): HTMLElement | null {
  const raw = slugOrId.trim();
  if (!raw) return null;

  const mappedId = lookup.get(raw) ?? lookup.get(raw.replace(/^work-/, ""));
  if (mappedId) {
    const el = document.getElementById(`work-${mappedId}`);
    if (el) return el;
  }

  const stripped = raw.replace(/^work-/, "");
  const direct =
    document.getElementById(`work-${stripped}`) ??
    document.getElementById(raw);
  if (direct) return direct;

  if (typeof CSS !== "undefined" && typeof CSS.escape === "function") {
    return (
      document.querySelector<HTMLElement>(
        `[data-work-slug="${CSS.escape(stripped)}"]`,
      ) ??
      document.querySelector<HTMLElement>(
        `[data-work-id="${CSS.escape(stripped)}"]`,
      )
    );
  }
  return null;
}

/**
 * 构建主 Flight 引擎（桌面端 ≥1024px 且非减少动效启用 GSAP 横向固定轨道，
 * 移动端/平板 <1024px 或 prefers-reduced-motion 自动切换为原生竖向流）。
 * 返回完整清理函数，确保卸载时零内存/监听器/定时器泄漏。
 */
export function setupFlightTimeline(options: FlightTimelineOptions): () => void {
  const {
    container,
    categories,
    aboutCards,
    works,
    focusWork,
    onTheaterActiveChange,
    onProgressChange,
    onLayoutModeChange,
  } = options;

  const workLookup = buildWorkLookup(works);
  const mm = gsap.matchMedia();

  // ── 分支 A：桌面端水平漫游轨道（≥1024px 且允许动效） ──
  mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
    container.dataset.layout = "horizontal";
    onLayoutModeChange?.("horizontal");

    const masterTrack = container.querySelector<HTMLElement>("#master-track");
    const stage1 = container.querySelector<HTMLElement>("#stage1");
    const stage2 = container.querySelector<HTMLElement>("#stage2");
    const stage3 = container.querySelector<HTMLElement>("#stage3");
    const scrollIndicator = container.querySelector<HTMLElement>("#scroll-indicator");
    const stage4Wrapper = container.querySelector<HTMLElement>("#stage4-wrapper");
    const guideCanvas = stage4Wrapper?.querySelector<HTMLCanvasElement>(
      "#guide-line-canvas",
    );
    const guideCtx = guideCanvas?.getContext("2d") ?? null;
    const clouds = stage4Wrapper?.querySelector<HTMLElement>("#stage4-clouds");
    const mascot = container.querySelector<HTMLElement>("#flying-mascot");
    const nav = container.querySelector<HTMLElement>("#stage4-nav");

    if (
      !masterTrack ||
      !stage1 ||
      !stage2 ||
      !stage3 ||
      !stage4Wrapper ||
      !guideCanvas ||
      !guideCtx
    ) {
      return;
    }

    const shownCategoryBubbles = new Set<string>();
    const shownAboutBubbles = new Set<string>();
    const revealedWorkIds = new Set<string>();
    const revealedCategoryIds = new Set<string>();

    let currentTl: gsap.core.Timeline | null = null;
    let currentFlyDur = 1;
    let currentHorizontalDist = 1;
    let currentLockOffset = 0;
    let currentFlyDistPx = 1;
    let lastInnerW = window.innerWidth;
    let lastInnerH = window.innerHeight;
    let lastTrackWidth = 0;
    let isRebuilding = false;
    let resizeTimer: number | null = null;
    let trackResizeTimer: number | null = null;
    let focusRafId: number | null = null;
    let focusApplied = false;

    let lastTheaterActive = true;
    let lastProgress = -1;
    let lastProgressVisible = false;
    let lastActiveLabel = "";

    interface WorkBound {
      id: string;
      left: number;
      right: number;
      el: HTMLElement;
      revealItems: HTMLElement[];
      scheduled: boolean;
    }
    interface CategoryBound {
      id: string;
      label: string;
      left: number;
      right: number;
      el: HTMLElement;
      revealItems: HTMLElement[];
      revealed: boolean;
      mascotMessage?: string;
    }
    interface AboutCardBound {
      id: string;
      left: number;
      right: number;
      mascotLine: string;
    }

    let workBounds: WorkBound[] = [];
    let categoryBounds: CategoryBound[] = [];
    let aboutCardBounds: AboutCardBound[] = [];
    let wrapperOffsetLeft = window.innerWidth;
    let stage4Width = stage4Wrapper.scrollWidth;
    let aboutStartPx: number | null = null;
    let mascotScreenX = window.innerWidth * 0.25;
    let waveLUT: WaveLUT | null = null;
    let waveTilePath: Path2D | null = null;
    let waveTileWidth = 3840;
    let canvasDpr = 1;
    let lastDrawnCanvasLeft = -99999;
    let lastDrawnRevealedX = -99999;
    let lastBubbleDir: "above" | "below" | "" = "";
    let lastCurveAngleDeg = 0;

    const setCanvasX = gsap.quickSetter(guideCanvas, "x", "px") as (
      v: number,
    ) => void;

    let setMascotY: ((v: number) => void) | null = null;
    const mascotRotationEl =
      mascot?.querySelector<HTMLElement>(".js-mascot-rotation") ?? null;
    const setMascotRotation = mascotRotationEl
      ? gsap.quickSetter(mascotRotationEl, "rotate", "deg")
      : null;

    let prevFlyP = 0;
    let mascotRotation = 0;

    /**
     * 视口级 2D Canvas 绘制：仅绘制当前屏幕可见的 1–2 个缓存 Path2D 周期（<0.15ms/帧），
     * 彻底取代 25,000px SVG <clipPath> 全画幅 CPU 重光栅化。
     */
    const drawGuideLine = (
      viewLeft: number,
      revealedWorldX: number,
      force = false,
    ) => {
      if (!waveTilePath) return;
      const localViewLeft = viewLeft - wrapperOffsetLeft;
      const canvasLeft = Math.max(0, localViewLeft);
      if (
        !force &&
        Math.abs(canvasLeft - lastDrawnCanvasLeft) < 0.25 &&
        Math.abs(revealedWorldX - lastDrawnRevealedX) < 0.25
      ) {
        return;
      }
      lastDrawnCanvasLeft = canvasLeft;
      lastDrawnRevealedX = revealedWorldX;

      setCanvasX(canvasLeft);

      const w = lastInnerW;
      const h = lastInnerH;
      guideCtx.setTransform(canvasDpr, 0, 0, canvasDpr, 0, 0);
      guideCtx.clearRect(0, 0, w, h);

      const firstTile = Math.max(0, Math.floor(canvasLeft / waveTileWidth));
      const lastTile = Math.ceil((canvasLeft + w) / waveTileWidth);

      guideCtx.lineCap = "round";
      guideCtx.lineJoin = "round";

      // Pass 1: 浅灰虚线导轨（#d4d4d8）
      guideCtx.save();
      guideCtx.strokeStyle = "#d4d4d8";
      guideCtx.lineWidth = 1.8;
      guideCtx.setLineDash([8, 8]);
      for (let t = firstTile; t <= lastTile; t++) {
        guideCtx.save();
        guideCtx.translate(t * waveTileWidth - canvasLeft, 0);
        guideCtx.stroke(waveTilePath);
        guideCtx.restore();
      }
      guideCtx.restore();

      // Pass 2: 经典国际橙实线轨迹（#FF4D00，精准截止于角色中心 25vw）
      const clipW = clamp(revealedWorldX - canvasLeft, 0, w);
      if (clipW > 0.5) {
        guideCtx.save();
        guideCtx.beginPath();
        guideCtx.rect(0, 0, clipW, h);
        guideCtx.clip();
        guideCtx.strokeStyle = "#FF4D00";
        guideCtx.lineWidth = 2;
        guideCtx.setLineDash([]);
        for (let t = firstTile; t <= lastTile; t++) {
          guideCtx.save();
          guideCtx.translate(t * waveTileWidth - canvasLeft, 0);
          guideCtx.stroke(waveTilePath);
          guideCtx.restore();
        }
        guideCtx.restore();
      }
    };

    const updateMascotOnWave = (worldX: number, velocityPitch: number) => {
      if (!mascot || !setMascotY || !waveLUT) return;
      const { y, angleDeg } = sampleWaveLUT(waveLUT, worldX);
      lastCurveAngleDeg = angleDeg;
      setMascotY(y);

      const nextDir: "above" | "below" = y < 190 ? "below" : "above";
      if (nextDir !== lastBubbleDir) {
        lastBubbleDir = nextDir;
        mascot.setAttribute("data-bubble-dir", nextDir);
      }

      if (setMascotRotation) {
        const targetRot = clamp(angleDeg * 0.3 + velocityPitch, -18, 18);
        mascotRotation += (targetRot - mascotRotation) * 0.16;
        setMascotRotation(mascotRotation);
      }
    };

    const resetMascotTilt = () => {
      mascot?.removeAttribute("data-running");
      if (setMascotRotation) {
        const restRot = clamp(lastCurveAngleDeg * 0.3, -12, 12);
        mascotRotation = restRot;
        setMascotRotation(restRot);
      }
    };

    // Direct work links and resize refreshes can seek without a scrub completion.
    const settleMascot = gsap.delayedCall(0.18, resetMascotTilt).pause();

    const emitTheaterState = (active: boolean) => {
      if (active !== lastTheaterActive) {
        lastTheaterActive = active;
        onTheaterActiveChange?.(active);
      }
    };

    const emitProgressState = (
      progress: number,
      visible: boolean,
      activeLabel: string,
    ) => {
      if (
        progress !== lastProgress ||
        visible !== lastProgressVisible ||
        activeLabel !== lastActiveLabel
      ) {
        lastProgress = progress;
        lastProgressVisible = visible;
        lastActiveLabel = activeLabel;
        const nextState = { progress, visible, activeLabel };
        broadcastFlightProgress(nextState);
        onProgressChange?.(nextState);
      }
    };

    const measureAndCache = () => {
      const innerW = window.innerWidth;
      const innerH = window.innerHeight;
      lastInnerW = innerW;
      lastInnerH = innerH;

      // 重置轨道位置以获取精确布局坐标
      gsap.set(masterTrack, { x: 0 });
      wrapperOffsetLeft = getOffsetLeftRelativeTo(stage4Wrapper, masterTrack);
      stage4Width = Math.max(innerW, stage4Wrapper.scrollWidth);
      lastTrackWidth = masterTrack.scrollWidth;
      currentHorizontalDist = Math.max(1, lastTrackWidth - innerW);
      currentLockOffset = Math.round(innerW * 0.1);
      currentFlyDistPx = Math.max(1, currentHorizontalDist - currentLockOffset);
      currentFlyDur = Math.max(0.5, currentFlyDistPx / Math.max(1, innerW));

      // 视口级 2D Canvas 波浪轨迹（仅初始化与 resize 时构建 1 个周期 Path2D + O(1) LUT）
      const { singleTileD, tileWidth, baselineY } = buildSweepingFlightPath(
        stage4Width,
        innerH,
      );
      waveTileWidth = tileWidth;
      waveTilePath = new Path2D(singleTileD);
      canvasDpr = Math.min(window.devicePixelRatio || 1, 2);
      guideCanvas.width = Math.round(innerW * canvasDpr);
      guideCanvas.height = Math.round(innerH * canvasDpr);
      guideCanvas.style.width = `${innerW}px`;
      guideCanvas.style.height = `${innerH}px`;
      lastDrawnCanvasLeft = -99999;
      lastDrawnRevealedX = -99999;

      // 预采样单周期 O(1) 波浪查找表（仅此处构建一次，滚动期零 DOM 读取）
      waveLUT = buildWaveLUT(singleTileD, tileWidth, baselineY);
      drawGuideLine(0, 0, true);

      // 还原 7c666fe / Unseen Studio 标志性水平锚点 left: 25vw，显式清零 x 像素偏移，角色脚底对齐引导线
      mascotScreenX = innerW * 0.25;
      if (mascot) {
        settleMascot.pause();
        prevFlyP = 0;
        mascot.removeAttribute("data-running");
        gsap.set(mascot, { x: 0, xPercent: -50, yPercent: -100, y: baselineY });
        setMascotY = gsap.quickSetter(mascot, "y", "px") as (v: number) => void;
        lastBubbleDir = baselineY < 190 ? "below" : "above";
        mascot.setAttribute("data-bubble-dir", lastBubbleDir);
      }

      // 缓存所有作品卡片水平边界（零逐帧 getBoundingClientRect）
      workBounds = works
        .map((w) => {
          const el = document.getElementById(`work-${w.id}`);
          if (!el) return null;
          const left = getOffsetLeftRelativeTo(el, masterTrack);
          const right = left + el.offsetWidth;
          const revealItems = Array.from(
            el.querySelectorAll<HTMLElement>(UNSEEN_REVEAL_SELECTOR),
          );
          const alreadyRevealed = revealedWorkIds.has(w.id);
          if (alreadyRevealed) {
            el.classList.add("is-visible");
            revealItems.forEach((item) => item.classList.add("is-visible"));
          }
          return {
            id: w.id,
            left,
            right,
            el,
            revealItems,
            scheduled: alreadyRevealed,
          };
        })
        .filter((x): x is WorkBound => x !== null);

      // 缓存分类引导页边界与 Unseen Pop-In 节点
      categoryBounds = categories
        .map<CategoryBound | null>((cat) => {
          const el = document.getElementById(`category-${cat.id}`);
          if (!el) return null;
          const left = getOffsetLeftRelativeTo(el, masterTrack);
          const revealItems = Array.from(
            el.querySelectorAll<HTMLElement>(UNSEEN_REVEAL_SELECTOR),
          );
          const alreadyRevealed = revealedCategoryIds.has(cat.id);
          if (alreadyRevealed) {
            el.classList.add("is-visible");
            revealItems.forEach((item) => item.classList.add("is-visible"));
          }
          return {
            id: cat.id,
            label: cat.label,
            left,
            right: left + el.offsetWidth,
            el,
            revealItems,
            revealed: alreadyRevealed,
            mascotMessage: cat.mascotMessage,
          };
        })
        .filter((x): x is CategoryBound => x !== null);

      const aboutIntroEl = document.getElementById("category-about");
      if (aboutIntroEl) {
        aboutStartPx = getOffsetLeftRelativeTo(aboutIntroEl, masterTrack);
        const aboutRevealItems = Array.from(
          aboutIntroEl.querySelectorAll<HTMLElement>(UNSEEN_REVEAL_SELECTOR),
        );
        const alreadyRevealed = revealedCategoryIds.has("about");
        if (alreadyRevealed) {
          aboutIntroEl.classList.add("is-visible");
          aboutRevealItems.forEach((item) => item.classList.add("is-visible"));
        }
        categoryBounds.push({
          id: "about",
          label: "About Me",
          left: aboutStartPx,
          right: aboutStartPx + aboutIntroEl.offsetWidth,
          el: aboutIntroEl,
          revealItems: aboutRevealItems,
          revealed: alreadyRevealed,
        });
      } else {
        aboutStartPx = null;
      }

      categoryBounds.sort((a, b) => a.left - b.left);

      // 缓存 About 卡片边界
      aboutCardBounds = aboutCards
        .map((card) => {
          const el = document.getElementById(`about-card-${card.id}`);
          if (!el) return null;
          const left = getOffsetLeftRelativeTo(el, masterTrack);
          return {
            id: card.id,
            left,
            right: left + el.offsetWidth,
            mascotLine: card.mascotLine,
          };
        })
        .filter((x): x is AboutCardBound => x !== null);
    };

    const checkVisibleWorks = (viewLeft: number) => {
      // Unseen Studio 触发线：元素左缘进入视口右侧 85% 线（start: "left right-=15%"）时一次性显现，永不撤回
      const triggerX = viewLeft + lastInnerW * 0.85;

      for (let i = 0; i < categoryBounds.length; i++) {
        const cat = categoryBounds[i];
        if (cat.revealed) continue;
        if (cat.right > viewLeft && cat.left <= triggerX) {
          cat.revealed = true;
          revealedCategoryIds.add(cat.id);
          cat.el.classList.add("is-visible");
          cat.revealItems.forEach((item) => item.classList.add("is-visible"));
        }
      }

      for (let i = 0; i < workBounds.length; i++) {
        const wb = workBounds[i];
        if (wb.scheduled) continue;
        if (wb.right > viewLeft && wb.left <= triggerX) {
          wb.scheduled = true;
          revealedWorkIds.add(wb.id);
          wb.el.classList.add("is-visible");
          wb.revealItems.forEach((item) => item.classList.add("is-visible"));
        }
      }
    };

    const resolveActiveLabel = (viewFocusX: number): string => {
      let label = categoryBounds[0]?.label ?? "";
      for (let i = 0; i < categoryBounds.length; i++) {
        if (viewFocusX >= categoryBounds[i].left) {
          label = categoryBounds[i].label;
        } else {
          break;
        }
      }
      return label;
    };

    const buildTimeline = (): gsap.core.Timeline => {
      measureAndCache();

      // 初始隐藏 HUD 与引导线，等待进入 Stage 4 显现
      gsap.set(guideCanvas, { opacity: 0, visibility: "visible" });
      const hudNodes = [mascot, clouds, nav].filter(
        (n): n is HTMLElement => n !== null,
      );
      if (hudNodes.length > 0) {
        gsap.set(hudNodes, { autoAlpha: 0 });
      }
      gsap.set(stage1, {
        scale: 1,
        rotateX: 0,
        opacity: 1,
      });
      gsap.set(stage2, {
        y: 100,
        rotateX: 0,
        opacity: 0,
      });
      gsap.set(stage3, {
        rotateX: 90,
        opacity: 0,
      });
      if (scrollIndicator) {
        gsap.set(scrollIndicator, {
          rotateX: 0,
          opacity: 1,
        });
      }

      // 由 ScrollTrigger.onUpdate 确定性切换各 Stage 的 pointerEvents，
      // 避免离散属性写在 .to() 中导致 scrollY=0 时 #stage1 被误置为 pointer-events: none
      let activeStageSlot = -1;
      const syncStagePointerEvents = (t: number) => {
        const nextSlot = t < 0.75 ? 1 : t < 2.15 ? 2 : t < 3.45 ? 3 : 4;
        if (nextSlot === activeStageSlot) return;
        activeStageSlot = nextSlot;
        stage1.style.pointerEvents = nextSlot === 1 ? "auto" : "none";
        stage2.style.pointerEvents = nextSlot === 2 ? "auto" : "none";
        stage3.style.pointerEvents = nextSlot === 3 ? "auto" : "none";
        if (scrollIndicator) {
          scrollIndicator.style.pointerEvents =
            nextSlot <= 2 ? "auto" : "none";
        }
      };

      const theaterScrollPx = Math.round(
        clamp(lastInnerH * 2.6, 1800, 2800),
      );
      const flyScrollPx = Math.round(currentFlyDistPx * 0.9);
      const totalScrollPx = theaterScrollPx + flyScrollPx;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: `+=${totalScrollPx}`,
          pin: true,
          scrub: 0.55,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: () => {
            syncStagePointerEvents(tl.time());
          },
          onScrubComplete: () => {
            settleMascot.pause();
            resetMascotTilt();
          },
        },
      });

      // ── Stage 1 → Stage 2 → Stage 3（3D 暗黑剧场，纯 GPU 变换无全屏 blur 卡顿） ──
      tl.addLabel("stage-1", 0);

      tl.to(stage1, {
        scale: 1.45,
        rotateX: 55,
        opacity: 0,
        duration: 1,
        ease: "power2.inOut",
      });

      tl.fromTo(
        stage2,
        { y: 90, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power2.out",
        },
        "-=0.5",
      );

      tl.addLabel("stage-2");
      tl.to({}, { duration: 0.15 });

      const stage2Targets = scrollIndicator
        ? [stage2, scrollIndicator]
        : [stage2];
      tl.to(stage2Targets, {
        rotateX: -90,
        opacity: 0,
        duration: 0.55,
        ease: "power2.in",
      });

      tl.fromTo(
        stage3,
        { rotateX: 90, opacity: 0 },
        {
          rotateX: 0,
          opacity: 1,
          duration: 0.55,
          ease: "power2.out",
        },
      );

      tl.addLabel("stage-3");
      tl.to({}, { duration: 0.15 });

      // 初始同步（保证 scrollY=0 时 #stage1 严格处于 pointer-events: auto）
      syncStagePointerEvents(0);

      // ── Stage 4 Reveal：切入横轨起始偏置 ──
      tl.to(masterTrack, {
        x: -currentLockOffset,
        duration: 0.9,
        ease: "none",
      }).to(
        {},
        {
          duration: 0.9,
          ease: "none",
          onUpdate: function () {
            const p = this.progress();
            const trackX = -currentLockOffset * p;
            const viewLeft = -trackX;
            const revealedX = Math.max(
              0,
              mascotScreenX - (wrapperOffsetLeft + trackX),
            );
            drawGuideLine(viewLeft, revealedX);
            updateMascotOnWave(revealedX, 0);
            emitTheaterState(true);
            emitProgressState(0, false, categoryBounds[0]?.label ?? "");
            checkVisibleWorks(viewLeft);
          },
        },
        "<",
      );

      tl.addLabel("stage4-reveal");
      tl.addLabel("fly");

      // ── Stage 4 Fly：水平飞行主轨道 ──
      tl.to(
        masterTrack,
        {
          x: -(currentLockOffset + currentFlyDistPx),
          duration: currentFlyDur,
          ease: "none",
        },
        "fly",
      );

      tl.to(
        guideCanvas,
        { opacity: 1, duration: 0.45, ease: "power1.inOut" },
        "fly",
      );

      if (hudNodes.length > 0) {
        tl.to(
          hudNodes,
          { autoAlpha: 1, duration: 0.25, ease: "power1.out" },
          "fly",
        );
      }

      tl.to(
        {},
        {
          duration: currentFlyDur,
          ease: "none",
          onUpdate: function () {
            const p = this.progress();
            const trackX = -(currentLockOffset + p * currentFlyDistPx);
            const viewLeft = -trackX;

            // 1) 剧场 WebGL 按需暂停：完全滑出第一屏后暂停 Beams 渲染
            emitTheaterState(viewLeft < lastInnerW * 0.92);

            // 2) 视口级 Canvas 橙色实线绘制（自角色中心 25vw 向左绘制，进入 About Me 后铺满全屏）
            const worldX = Math.max(
              0,
              mascotScreenX - (wrapperOffsetLeft + trackX),
            );
            let revealedX = worldX;
            if (aboutStartPx !== null && viewLeft >= aboutStartPx) {
              const pFillStart = clamp(
                (aboutStartPx - currentLockOffset) / currentFlyDistPx,
                0,
                0.999,
              );
              const fillProgress = clamp(
                (p - pFillStart) / Math.max(0.001, 1 - pFillStart),
                0,
                1,
              );
              revealedX =
                worldX + fillProgress * Math.max(0, stage4Width - worldX);
            }
            drawGuideLine(viewLeft, revealedX);

            // 3) 速度计算 + 角色沿全画幅波浪起伏飞行（零 quickTo/setTimeout 抖动）
            const deltaP = p - prevFlyP;
            prevFlyP = p;
            if (mascot && Math.abs(deltaP * currentFlyDistPx) > 0.08) {
              settleMascot.restart(true);
              const direction = deltaP < 0 ? "left" : "right";
              if (mascot.dataset.running !== direction) mascot.dataset.running = direction;
            }
            const velocity = deltaP * 200;
            const velocityPitch = clamp(velocity * 26, -14, 14);
            updateMascotOnWave(worldX, velocityPitch);

            // 4) 可见作品文本显形（纯缓存区间判断）
            checkVisibleWorks(viewLeft);

            // 5) 分类引导页与 About 卡片吉祥物旁白（纯缓存区间判断）
            for (let i = 0; i < categoryBounds.length; i++) {
              const cat = categoryBounds[i];
              if (
                cat.mascotMessage &&
                !shownCategoryBubbles.has(cat.id) &&
                cat.right <= viewLeft
              ) {
                shownCategoryBubbles.add(cat.id);
                showMascotMessage(cat.mascotMessage);
              }
            }

            for (let i = 0; i < aboutCardBounds.length; i++) {
              const card = aboutCardBounds[i];
              if (
                !shownAboutBubbles.has(card.id) &&
                card.left < viewLeft + lastInnerW * 0.6 &&
                card.right > viewLeft
              ) {
                shownAboutBubbles.add(card.id);
                showMascotMessage(card.mascotLine);
              }
            }

            // 6) 单一数据源更新 WorksProgress（仅值变化时回调）
            const pct = clamp(Math.round(p * 100), 0, 100);
            const activeLabel = resolveActiveLabel(viewLeft + lastInnerW * 0.35);
            emitProgressState(pct, p > 0.002, activeLabel);
          },
        },
        "fly",
      );

      currentTl = tl;
      return tl;
    };

    const getScrollYForLabel = (label: string): number | null => {
      if (!currentTl || !currentTl.scrollTrigger) return null;
      const st = currentTl.scrollTrigger;
      const labelTime = currentTl.labels[label];
      if (typeof labelTime !== "number") return null;
      const totalDur = Math.max(0.001, currentTl.duration());
      return Math.round(st.start + (labelTime / totalDur) * (st.end - st.start));
    };

    const getScrollYForElement = (
      el: HTMLElement,
      align: "start" | "center" = "start",
    ): number | null => {
      if (!currentTl || !currentTl.scrollTrigger) return null;
      const st = currentTl.scrollTrigger;
      const flyStartTime = currentTl.labels["fly"];
      if (typeof flyStartTime !== "number") return null;

      const elLeft = getOffsetLeftRelativeTo(el, masterTrack);
      const idealLeft =
        align === "center" && el.offsetWidth < lastInnerW
          ? elLeft - (lastInnerW - el.offsetWidth) / 2
          : elLeft;

      const desiredAbsX = clamp(
        idealLeft,
        currentLockOffset,
        currentHorizontalDist,
      );

      // 通过 scrollToWork / scrollToCategory 直达时，立即为目标节点及同屏首个作品卡片补齐 .is-visible
      revealItemsIn(el);
      checkVisibleWorks(desiredAbsX);

      const flyProgress = clamp(
        (desiredAbsX - currentLockOffset) / Math.max(1, currentFlyDistPx),
        0,
        1,
      );
      const targetTime = flyStartTime + flyProgress * currentFlyDur;
      const totalDur = Math.max(0.001, currentTl.duration());
      return Math.round(st.start + (targetTime / totalDur) * (st.end - st.start));
    };

    buildTimeline();

    const controller: FlightTimelineController = {
      isHorizontalActive: () => true,
      getTimeline: () => currentTl,
      getScrollTrigger: () => currentTl?.scrollTrigger ?? null,
      getScrollYForLabel,
      getScrollYForElement,
      resolveWorkElement: (slugOrId) =>
        findWorkElementByLookup(slugOrId, workLookup),
      revealElement: revealItemsIn,
      refresh: () => {
        ScrollTrigger.refresh();
      },
    };
    activeController = controller;

    // 首次挂载且带有 ?focus=<work> 时，直接精准定位至目标作品
    if (focusWork && !focusApplied) {
      focusApplied = true;
      focusRafId = window.requestAnimationFrame(() => {
        focusRafId = null;
        ScrollTrigger.refresh();
        const el = controller.resolveWorkElement(focusWork);
        if (!el) return;
        const y = getScrollYForElement(el, "start");
        if (y !== null) {
          revealItemsIn(el);
          window.scrollTo({ top: y, behavior: "auto" });
        }
      });
    }

    const rebuildPreservingProgress = () => {
      if (isRebuilding) return;
      isRebuilding = true;
      try {
        const savedProgress = currentTl?.scrollTrigger?.progress ?? 0;

        if (currentTl) {
          currentTl.scrollTrigger?.kill(true);
          currentTl.kill();
          currentTl = null;
        }

        const rebuiltTl = buildTimeline();
        ScrollTrigger.refresh();

        const st = rebuiltTl.scrollTrigger;
        if (st && savedProgress > 0) {
          const targetY = Math.round(
            st.start + savedProgress * (st.end - st.start),
          );
          window.scrollTo({ top: targetY, behavior: "auto" });
        }
      } finally {
        isRebuilding = false;
      }
    };

    // 窗口 resize：防抖重建时间线与动态 dur，并在卸载时彻底解绑
    const handleResize = () => {
      if (resizeTimer !== null) {
        window.clearTimeout(resizeTimer);
      }
      resizeTimer = window.setTimeout(() => {
        resizeTimer = null;
        const nextW = window.innerWidth;
        const nextH = window.innerHeight;
        if (nextW === lastInnerW && Math.abs(nextH - lastInnerH) < 40) return;
        rebuildPreservingProgress();
      }, 260);
    };

    window.addEventListener("resize", handleResize);

    // 字体加载或轨道宽度实质变化（>24px）时自动同步轨道总长，消除导航定位漂移
    let trackObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      trackObserver = new ResizeObserver(() => {
        if (isRebuilding) return;
        const nextTrackWidth = masterTrack.scrollWidth;
        if (Math.abs(nextTrackWidth - lastTrackWidth) <= 24) return;
        if (trackResizeTimer !== null) {
          window.clearTimeout(trackResizeTimer);
        }
        trackResizeTimer = window.setTimeout(() => {
          trackResizeTimer = null;
          if (Math.abs(masterTrack.scrollWidth - lastTrackWidth) > 24) {
            rebuildPreservingProgress();
          }
        }, 200);
      });
      trackObserver.observe(masterTrack);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      trackObserver?.disconnect();
      trackObserver = null;
      if (resizeTimer !== null) {
        window.clearTimeout(resizeTimer);
        resizeTimer = null;
      }
      if (trackResizeTimer !== null) {
        window.clearTimeout(trackResizeTimer);
        trackResizeTimer = null;
      }
      if (focusRafId !== null) {
        window.cancelAnimationFrame(focusRafId);
        focusRafId = null;
      }
      if (currentTl) {
        currentTl.scrollTrigger?.kill(true);
        currentTl.kill();
        currentTl = null;
      }
      settleMascot.kill();
      if (activeController === controller) {
        activeController = null;
      }
    };
  });

  // ── 分支 B：移动端 / 平板（<1024px）或减少动效偏好 → 原生竖向流，零滚动劫持 ──
  mm.add("(max-width: 1023px), (prefers-reduced-motion: reduce)", () => {
    container.dataset.layout = "vertical";
    onLayoutModeChange?.("vertical");
    const resetProgress = { progress: 0, visible: false, activeLabel: "" };
    broadcastFlightProgress(resetProgress);
    onProgressChange?.(resetProgress);

    const stage1 = container.querySelector<HTMLElement>("#stage1");
    const stage2 = container.querySelector<HTMLElement>("#stage2");
    const stage3 = container.querySelector<HTMLElement>("#stage3");
    const nav = container.querySelector<HTMLElement>("#stage4-nav");
    const mascot = container.querySelector<HTMLElement>("#flying-mascot");

    [stage1, stage2, stage3].forEach((s) => {
      if (s) {
        gsap.set(s, { clearProps: "all" });
      }
    });
    if (nav) {
      gsap.set(nav, { clearProps: "opacity,visibility" });
    }
    if (mascot) {
      gsap.set(mascot, { clearProps: "opacity,visibility,transform" });
      mascot.removeAttribute("data-bubble-dir");
      mascot.removeAttribute("data-running");
    }

    // 竖向模式下立刻展示所有文本容器与 Unseen 动效元素，杜绝隐藏陷阱
    container
      .querySelectorAll<HTMLElement>(
        `[data-work-card], [data-category-intro], ${UNSEEN_REVEAL_SELECTOR}`,
      )
      .forEach((el) => el.classList.add("is-visible"));

    const controller: FlightTimelineController = {
      isHorizontalActive: () => false,
      getTimeline: () => null,
      getScrollTrigger: () => null,
      getScrollYForLabel: () => null,
      getScrollYForElement: () => null,
      resolveWorkElement: (slugOrId) =>
        findWorkElementByLookup(slugOrId, workLookup),
      revealElement: revealItemsIn,
      refresh: () => {},
    };
    activeController = controller;

    let focusRafId: number | null = null;
    if (focusWork) {
      focusRafId = window.requestAnimationFrame(() => {
        focusRafId = null;
        const el = controller.resolveWorkElement(focusWork);
        if (el) {
          revealItemsIn(el);
          el.scrollIntoView({ behavior: "auto", block: "start" });
        }
      });
    }

    let lastTheaterActive = true;
    const handleVerticalScroll = () => {
      const theaterEl = container.querySelector<HTMLElement>("#theater-stage");
      if (!theaterEl) return;
      const rect = theaterEl.getBoundingClientRect();
      const active = rect.bottom > 0;
      if (active !== lastTheaterActive) {
        lastTheaterActive = active;
        onTheaterActiveChange?.(active);
      }
    };

    window.addEventListener("scroll", handleVerticalScroll, { passive: true });
    handleVerticalScroll();

    return () => {
      window.removeEventListener("scroll", handleVerticalScroll);
      if (focusRafId !== null) {
        window.cancelAnimationFrame(focusRafId);
        focusRafId = null;
      }
      if (activeController === controller) {
        activeController = null;
      }
    };
  });

  return () => {
    mm.revert();
    activeController = null;
  };
}
