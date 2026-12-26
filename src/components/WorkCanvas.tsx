"use client";

import React from "react";
import type { ProjectMediaItem, Work } from "@/data/works";
import WorkMedia from "./WorkMedia";
import WorkMeta from "./WorkMeta";

export interface WorkCanvasProps {
  work: Work;
  index: number;
  className?: string;
}

interface BoxRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface PlacedPlate extends BoxRect {
  media: ProjectMediaItem;
  isHero: boolean;
}

interface PlacedCloud {
  x: number;
  y: number;
  scale: number;
  delay: number;
}

interface SpreadLayout {
  spreadWidth: number;
  marginLeft: number;
  text: { x: number; y: number; w: number; compactSummary?: boolean };
  plates: PlacedPlate[];
  clouds: PlacedCloud[];
}

// 1080p design-space vertical safe bounds (all coordinates multiplied uniformly by var(--u))
const Y_MIN = 96;
const Y_MAX = 984;
const CAP_H = 48; // caption top margin + 1-line text budget

function fitBox(
  ar: number,
  maxW: number,
  maxH: number,
): { w: number; h: number } {
  const safeAr = Number.isFinite(ar) && ar > 0.2 ? ar : 1.6;
  const w = Math.min(maxW, maxH * safeAr);
  const h = w / safeAr;
  return { w: Math.round(w), h: Math.round(h) };
}

function clampPlateY(preferredY: number, h: number, hasCap: boolean): number {
  const totalH = h + (hasCap ? CAP_H : 0);
  const maxY = Math.max(Y_MIN, Y_MAX - totalH);
  return Math.round(Math.max(Y_MIN, Math.min(preferredY, maxY)));
}

/**
 * Unseen Studio 2025 1080u 等比散点排布引擎：
 * 桌面横轨内所有坐标、尺寸与间距统一乘以 var(--u)（100dvh / 1080），
 * 在 1024×768 / 1280×720 / 1366×768 / 1440×900 / 1920×1080 / 2560×1440 全视口等比缩放，
 * 100% 复现 7c666fe 错落杂志画幅（PolarArk / JAKA / WooJob / 交汇桥）同时数学保证零图文重叠。
 */
function computeSpreadLayout(
  work: Work,
  index: number,
  gallery: ProjectMediaItem[],
): SpreadLayout {
  const marginLeft = index === 0 ? 40 : 180;
  const hero = work.media.hero;
  const heroCap = Boolean(hero.caption?.zh);

  // ── Archetype D: bridge-triptych（交汇桥：左文下结构图 + 中竖图 + 右主图） ──
  if (work.slug === "intersection-bridge" && gallery.length >= 2) {
    const diagram = gallery[0];
    const portrait = gallery[1];

    const diagDim = fitBox(diagram.aspectRatio, 440, 286);
    const diagY = clampPlateY(650, diagDim.h, Boolean(diagram.caption?.zh));

    const portDim = fitBox(portrait.aspectRatio, 390, 615);
    const portX = 720;
    const portY = clampPlateY(96, portDim.h, Boolean(portrait.caption?.zh));

    const heroDim = fitBox(hero.aspectRatio, 680, 460);
    const heroX = portX + portDim.w + 110;
    const heroY = clampPlateY(240, heroDim.h, heroCap);

    const spreadWidth = heroX + heroDim.w + 110;

    return {
      spreadWidth,
      marginLeft,
      text: { x: 90, y: 80, w: 540, compactSummary: true },
      plates: [
        { media: hero, isHero: true, x: heroX, y: heroY, ...heroDim },
        { media: diagram, isHero: false, x: 90, y: diagY, ...diagDim },
        { media: portrait, isHero: false, x: portX, y: portY, ...portDim },
      ],
      clouds: [
        { x: portX + 60, y: 820, scale: 0.85, delay: 0 },
        { x: heroX + 180, y: 105, scale: 0.78, delay: 4 },
      ],
    };
  }

  // ── Archetype C: woojob-panoramic（宽幅视频/画幅在左上，文字居右留白） ──
  if (work.flight.preset === "panoramic-solo" || gallery.length === 0) {
    const heroDim = fitBox(hero.aspectRatio, 840, 520);
    const heroX = 90;
    const heroY = clampPlateY(112, heroDim.h, heroCap);
    const textX = heroX + heroDim.w + 95;
    const textW = 540;
    const spreadWidth = textX + textW + 110;

    return {
      spreadWidth,
      marginLeft,
      text: { x: textX, y: 245, w: textW },
      plates: [{ media: hero, isHero: true, x: heroX, y: heroY, ...heroDim }],
      clouds: [
        { x: 240, y: 745, scale: 0.92, delay: 1 },
        { x: textX + 150, y: 106, scale: 0.76, delay: 5 },
      ],
    };
  }

  // ── Archetype B: jaka-diagonal（JAKA / Managed Agents 阶梯式对角 UI 瀑布） ──
  if (work.flight.preset === "stacked-duo" && gallery.length >= 2) {
    const sec1 = gallery[0];
    const sec2 = gallery[1];

    if (work.flight.textSide === "right") {
      // Variant B2 (e.g. managed-agents): 左上主 UI + 左下阶梯副 UI → 中右正文 → 最右高阶副 UI
      const heroDim = fitBox(hero.aspectRatio, 650, 400);
      const heroX = 90;
      const heroY = clampPlateY(96, heroDim.h, heroCap);
      const heroBottom = heroY + heroDim.h + (heroCap ? CAP_H : 0);

      const sec1Dim = fitBox(sec1.aspectRatio, 600, 350);
      const sec1X = 330;
      const sec1Y = clampPlateY(
        heroBottom + 36,
        sec1Dim.h,
        Boolean(sec1.caption?.zh),
      );

      const textX = Math.max(heroX + heroDim.w, sec1X + sec1Dim.w) + 105;
      const textW = 540;

      const sec2Dim = fitBox(sec2.aspectRatio, 640, 410);
      const sec2X = textX + textW + 105;
      const sec2Y = clampPlateY(315, sec2Dim.h, Boolean(sec2.caption?.zh));

      const spreadWidth = sec2X + sec2Dim.w + 110;

      return {
        spreadWidth,
        marginLeft,
        text: { x: textX, y: 155, w: textW },
        plates: [
          { media: hero, isHero: true, x: heroX, y: heroY, ...heroDim },
          { media: sec1, isHero: false, x: sec1X, y: sec1Y, ...sec1Dim },
          { media: sec2, isHero: false, x: sec2X, y: sec2Y, ...sec2Dim },
        ],
        clouds: [
          { x: 115, y: 745, scale: 0.86, delay: 2 },
          { x: textX + 160, y: 765, scale: 0.9, delay: 6 },
          { x: sec2X + 190, y: 115, scale: 0.74, delay: 9 },
        ],
      };
    }

    // Variant B1 (e.g. jaka-internship): 左上正文 → 中上主 UI + 中下阶梯副 UI → 最右高阶副 UI
    const textX = 90;
    const textW = 540;
    const heroX = textX + textW + 100; // 730u
    const heroDim = fitBox(hero.aspectRatio, 650, 396);
    const heroY = clampPlateY(96, heroDim.h, heroCap);
    const heroBottom = heroY + heroDim.h + (heroCap ? CAP_H : 0);

    const sec1Dim = fitBox(sec1.aspectRatio, 590, 352);
    const sec1X = 1090;
    const sec1Y = clampPlateY(
      heroBottom + 36,
      sec1Dim.h,
      Boolean(sec1.caption?.zh),
    );

    const sec2Dim = fitBox(sec2.aspectRatio, 620, 385);
    const sec2X = sec1X + sec1Dim.w + 95;
    const sec2Y = clampPlateY(145, sec2Dim.h, Boolean(sec2.caption?.zh));

    const spreadWidth = sec2X + sec2Dim.w + 110;

    return {
      spreadWidth,
      marginLeft,
      text: { x: textX, y: 125, w: textW },
      plates: [
        { media: hero, isHero: true, x: heroX, y: heroY, ...heroDim },
        { media: sec1, isHero: false, x: sec1X, y: sec1Y, ...sec1Dim },
        { media: sec2, isHero: false, x: sec2X, y: sec2Y, ...sec2Dim },
      ],
      clouds: [
        { x: 230, y: 740, scale: 0.9, delay: 0 },
        { x: sec2X + 160, y: 720, scale: 0.82, delay: 5 },
      ],
    };
  }

  // ── Archetype A: editorial-scatter（Unseen Studio 自由错落水平展板，高低交替呼吸留白） ──
  const plates: PlacedPlate[] = [];
  const clouds: PlacedCloud[] = [];
  const textW = 540;
  let textX = 90;
  let textY = 140;
  let cursorX = 90;
  let heroHigh = false;

  const alt = Math.floor(index / 2) % 2 === 1;

  if (work.flight.textSide === "right") {
    // 主图在左 → 正文居中右 → 副图依次错落向右延展
    const heroDim = fitBox(hero.aspectRatio, 760, 560);
    heroHigh = !alt;
    const heroY = clampPlateY(heroHigh ? 108 : 230, heroDim.h, heroCap);
    plates.push({ media: hero, isHero: true, x: cursorX, y: heroY, ...heroDim });

    // 在主图上下空白天空点缀云朵
    clouds.push({
      x: cursorX + Math.round(heroDim.w * 0.35),
      y: heroHigh ? Math.min(820, heroY + heroDim.h + 90) : 104,
      scale: 0.82,
      delay: (index * 2) % 9,
    });

    cursorX += heroDim.w + 110;
    textX = cursorX;
    textY = heroHigh ? 245 : 135;
    cursorX += textW + 110;
  } else {
    // 正文在左 → 主图错落居右 → 副图依次高低交替向右延展
    textX = cursorX;
    textY = alt ? 245 : 135;
    cursorX += textW + 110;

    const heroDim = fitBox(hero.aspectRatio, 780, 560);
    heroHigh = alt;
    const heroY = clampPlateY(heroHigh ? 108 : 225, heroDim.h, heroCap);
    plates.push({ media: hero, isHero: true, x: cursorX, y: heroY, ...heroDim });

    clouds.push({
      x: textX + 170,
      y: textY < 180 ? 755 : 102,
      scale: 0.85,
      delay: (index * 3) % 10,
    });

    cursorX += heroDim.w + 110;
  }

  // 副图逐张顺序推进（每张严格保持 110u 水平空隙，纵坐标高低交替形成杂志散点节奏）
  gallery.forEach((item, idx) => {
    const isPanoramic = item.aspectRatio >= 2.2;
    const isPortrait = item.aspectRatio < 0.95;
    const maxW = isPanoramic ? 760 : isPortrait ? 450 : 620;
    const maxH = isPortrait ? 580 : 460;
    const dim = fitBox(item.aspectRatio, maxW, maxH);
    const hasCap = Boolean(item.caption?.zh);
    const totalH = dim.h + (hasCap ? CAP_H : 0);

    let preferredY: number;
    if (idx === 0) {
      // 第一副图与主图反向错落
      preferredY = heroHigh ? Y_MAX - totalH - 18 : 108;
    } else if (idx === 1) {
      // 第二副图与第一副图反向错落
      preferredY = heroHigh ? 114 : Y_MAX - totalH - 18;
    } else {
      // 第三副图（如家和三联）优雅居中偏上
      preferredY = Math.round((Y_MIN + (Y_MAX - totalH)) * 0.45);
    }

    const plateY = clampPlateY(preferredY, dim.h, hasCap);
    plates.push({ media: item, isHero: false, x: cursorX, y: plateY, ...dim });

    // 在高低副图的反向开放天空中放置 1 朵装饰云
    if (idx === 0 || idx === 2) {
      const placeBelow = plateY < 260;
      const cloudY = placeBelow
        ? Math.min(820, plateY + totalH + 65)
        : Math.max(106, plateY - 125);
      clouds.push({
        x: cursorX + Math.round(dim.w * 0.35),
        y: cloudY,
        scale: 0.78 + (idx % 2) * 0.1,
        delay: (index + idx * 3) % 10,
      });
    }

    cursorX += dim.w + 110;
  });

  return {
    spreadWidth: cursorX,
    marginLeft,
    text: { x: textX, y: textY, w: textW },
    plates,
    clouds,
  };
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

function WorkCanvas({
  work,
  index,
  className = "",
}: WorkCanvasProps) {
  const detailHref = `/work/${work.slug}?from=flight&anchor=work-${work.id}`;
  const isPanoramicSolo = work.flight.preset === "panoramic-solo";

  const flightGallery =
    work.flight.maxGalleryPlates > 0 && !isPanoramicSolo
      ? work.media.gallery
          .filter((item) => item.showInFlight)
          .slice(0, work.flight.maxGalleryPlates)
      : [];

  const layout = computeSpreadLayout(work, index, flightGallery);
  const handleNavigate = () => saveFlightReturnState(work);

  const articleStyle = {
    "--u-local": "var(--u, clamp(0.62px, calc(100dvh / 1080), 1.45px))",
    "--spread-w": `calc(${layout.spreadWidth} * var(--u-local))`,
    "--spread-ml": `calc(${layout.marginLeft} * var(--u-local))`,
    "--cap-size": "clamp(12px, calc(13.5 * var(--u-local)), 17px)",
  } as React.CSSProperties;

  const textSlotStyle = {
    "--slot-x": `calc(${layout.text.x} * var(--u-local))`,
    "--slot-y": `calc(${layout.text.y} * var(--u-local))`,
    "--slot-w": `calc(${layout.text.w} * var(--u-local))`,
  } as React.CSSProperties;

  const heroPlate = layout.plates.find((p) => p.isHero) ?? layout.plates[0];
  const secondaryPlates = layout.plates.filter((p) => !p.isHero);

  const renderPlate = (plate: PlacedPlate, isPriority: boolean) => {
    const safeAr =
      Number.isFinite(plate.media.aspectRatio) && plate.media.aspectRatio > 0.2
        ? plate.media.aspectRatio
        : 1.6;
    const isPortrait = safeAr < 0.9;

    const figureStyle = {
      "--slot-x": `calc(${plate.x} * var(--u-local))`,
      "--slot-y": `calc(${plate.y} * var(--u-local))`,
      "--slot-w": `calc(${plate.w} * var(--u-local))`,
      "--slot-h": `calc(${plate.h} * var(--u-local))`,
    } as React.CSSProperties;

    return (
      <figure
        key={plate.media.id}
        style={figureStyle}
        className={`relative z-[4] flex flex-shrink-0 flex-col gap-2 ${
          isPortrait
            ? "mx-auto w-full max-w-[340px] motion-safe:lg:mx-0 motion-safe:lg:max-w-none"
            : "w-full"
        } motion-safe:lg:absolute motion-safe:lg:left-[var(--slot-x)] motion-safe:lg:top-[var(--slot-y)] motion-safe:lg:w-[var(--slot-w)]`}
      >
        <div
          style={{ aspectRatio: String(safeAr) }}
          className="relative w-full overflow-hidden motion-safe:lg:h-[var(--slot-h)]"
        >
          <WorkMedia
            media={plate.media}
            priority={isPriority}
            href={detailHref}
            linkAriaLabel={
              plate.isHero
                ? `进入「${work.title.zh}」完整案例页`
                : `查看「${work.title.zh}」详情：${plate.media.alt.zh}`
            }
            onClick={handleNavigate}
          />
        </div>

        {plate.media.caption?.zh && (
          <figcaption className="w-0 min-w-full text-center font-sans text-xs leading-snug text-[#52525B] motion-safe:lg:truncate motion-safe:lg:[font-size:var(--cap-size)]">
            {plate.media.caption.zh}
          </figcaption>
        )}
      </figure>
    );
  };

  return (
    <article
      id={`work-${work.id}`}
      data-work-card
      data-work-id={work.id}
      data-work-slug={work.slug}
      style={articleStyle}
      className={`relative z-[3] flex w-full flex-shrink-0 flex-col gap-6 overflow-hidden border-b border-[var(--hairline-subtle)] px-5 pt-16 pb-10 scroll-mt-20 md:px-10 md:pt-16 md:pb-14 motion-reduce:lg:mx-auto motion-reduce:lg:max-w-5xl motion-safe:lg:block motion-safe:lg:h-[100dvh] motion-safe:lg:w-[var(--spread-w)] motion-safe:lg:ml-[var(--spread-ml)] motion-safe:lg:scroll-mt-0 motion-safe:lg:border-b-0 motion-safe:lg:p-0 ${className}`}
    >
      {/* 主视觉画幅（移动端居首；桌面端按 1080u 坐标自由定位；Flight 全画幅预解码消除横滑白屏与解码卡顿） */}
      {heroPlate && renderPlate(heroPlate, true)}

      {/* 独立文字编排区（桌面端严格避开所有画幅与图注，零重叠） */}
      <div
        style={textSlotStyle}
        className="relative z-[5] w-full motion-safe:lg:absolute motion-safe:lg:left-[var(--slot-x)] motion-safe:lg:top-[var(--slot-y)] motion-safe:lg:w-[var(--slot-w)]"
      >
        <WorkMeta
          work={work}
          index={index}
          compactSummary={Boolean(layout.text.compactSummary)}
        />
      </div>

      {/* 副图画幅（移动端响应栅格；桌面端通过 contents 释放子节点直接按 1080u 坐标散落） */}
      {secondaryPlates.length > 0 && (
        <div
          className={`grid w-full gap-4 ${
            secondaryPlates.length === 1
              ? "grid-cols-1"
              : "grid-cols-1 sm:grid-cols-2"
          } motion-safe:lg:contents`}
        >
          {secondaryPlates.map((plate) => renderPlate(plate, true))}
        </div>
      )}
    </article>
  );
}

export default React.memo(WorkCanvas);
