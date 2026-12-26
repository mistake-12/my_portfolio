"use client";

import { forwardRef, useMemo } from "react";

export type CloudVariantIndex = 0 | 1 | 2 | 3 | 4 | 5;

export interface CloudSymbolMeta {
  lightHref: string;
  darkHref: string;
  viewBox: string;
  baseW: number;
  baseH: number;
}

/**
 * 6 套完全统一设计语言的 2D 叠层剪纸云（图二同款：纯白圆润多穹顶 + 暖砂错位底影 + 柔和穹顶内弧），
 * 仅在造型宽窄、大小比例、单朵 / 双朵依偎 / 一大一小 / 三朵云群上做自然变化，零滤镜 60fps。
 */
const V0_PATH =
  "M 46.00 102.00 A 24.00 24.00 0 1 1 52.17 54.81 A 30.00 30.00 0 0 1 98.97 33.26 A 38.00 38.00 0 0 1 171.78 52.09 A 26.00 26.00 0 1 1 182.00 102.00 L 46.00 102.00 Z";
const V0_ARC = "M 113.94 29.93 A 27.00 27.00 0 0 1 151.36 27.32";

const V1_PATH =
  "M 38.00 92.00 A 19.00 19.00 0 1 1 46.09 55.81 A 28.00 28.00 0 0 1 91.83 36.41 A 35.00 35.00 0 0 1 160.04 35.84 A 27.00 27.00 0 0 1 204.84 58.96 A 20.00 20.00 0 1 1 220.00 92.00 L 38.00 92.00 Z";
const V1_ARC = "M 107.23 28.25 A 24.50 24.50 0 0 1 141.08 24.69";

const V2_PATH =
  "M 44.00 94.00 A 22.00 22.00 0 1 1 56.48 53.89 A 36.00 36.00 0 1 1 127.74 52.35 A 24.00 24.00 0 1 1 144.00 94.00 L 44.00 94.00 Z";
const V2_ARC = "M 71.91 32.30 A 25.50 25.50 0 0 1 106.99 27.37";

const V3_BACK =
  "M 48.00 88.00 A 20.00 20.00 0 1 1 54.01 48.93 A 30.00 30.00 0 0 1 113.19 41.09 A 24.00 24.00 0 0 1 155.65 51.93 A 19.00 19.00 0 1 1 164.00 88.00 L 48.00 88.00 Z";
const V3_BACK_ARC = "M 67.85 35.38 A 20.50 20.50 0 0 1 94.86 30.62";
const V3_FRONT =
  "M 114.00 116.00 A 20.00 20.00 0 1 1 124.41 78.92 A 30.00 30.00 0 0 1 181.50 62.01 A 26.00 26.00 0 0 1 228.00 77.67 A 20.00 20.00 0 1 1 236.00 116.00 L 114.00 116.00 Z";
const V3_FRONT_ARC = "M 137.45 61.07 A 21.00 21.00 0 0 1 166.34 57.01";

const V4_MAIN =
  "M 42.00 98.00 A 22.00 22.00 0 1 1 48.12 54.87 A 34.00 34.00 0 0 1 114.27 41.30 A 26.00 26.00 0 0 1 155.65 57.73 A 21.00 21.00 0 1 1 164.00 98.00 L 42.00 98.00 Z";
const V4_ARC = "M 63.09 37.22 A 24.00 24.00 0 0 1 96.11 32.58";
const V4_SUB =
  "M 206.00 97.00 A 11.00 11.00 0 1 1 208.52 75.29 A 15.50 15.50 0 0 1 239.49 76.60 A 10.50 10.50 0 1 1 243.00 97.00 L 206.00 97.00 Z";

const V5_LEFT =
  "M 34.00 75.00 A 13.00 13.00 0 1 1 37.00 49.35 A 19.00 19.00 0 1 1 74.97 50.01 A 13.00 13.00 0 1 1 80.00 75.00 L 34.00 75.00 Z";
const V5_MAIN =
  "M 82.00 108.00 A 22.00 22.00 0 1 1 90.19 65.58 A 34.00 34.00 0 0 1 156.97 53.70 A 25.00 25.00 0 0 1 198.57 67.36 A 21.00 21.00 0 1 1 206.00 108.00 L 82.00 108.00 Z";
const V5_ARC = "M 105.09 47.22 A 24.00 24.00 0 0 1 138.11 42.58";
const V5_RIGHT =
  "M 238.00 103.00 A 11.00 11.00 0 1 1 240.00 81.18 A 16.00 16.00 0 1 1 271.93 82.46 A 10.50 10.50 0 1 1 275.00 103.00 L 238.00 103.00 Z";

export const CLOUD_SYMBOLS: ReadonlyArray<CloudSymbolMeta> = [
  // 0: 经典 4 穹顶单朵积云（图二同款主造型）
  { lightHref: "#cloud-light-0", darkHref: "#cloud-dark-0", viewBox: "0 0 240 124", baseW: 248, baseH: 128 },
  // 1: 舒展 5 穹顶宽幅单朵长云
  { lightHref: "#cloud-light-1", darkHref: "#cloud-dark-1", viewBox: "0 0 284 114", baseW: 288, baseH: 116 },
  // 2: 圆润饱满 3 穹顶小单云
  { lightHref: "#cloud-light-2", darkHref: "#cloud-dark-2", viewBox: "0 0 200 116", baseW: 206, baseH: 119 },
  // 3: 两朵依偎叠层双云组合（前后错落）
  { lightHref: "#cloud-light-3", darkHref: "#cloud-dark-3", viewBox: "0 0 286 136", baseW: 292, baseH: 139 },
  // 4: 一大一小伴飞双云
  { lightHref: "#cloud-light-4", darkHref: "#cloud-dark-4", viewBox: "0 0 278 122", baseW: 284, baseH: 125 },
  // 5: 三朵错落云群（左后小云 + 主云 + 右侧迷你云）
  { lightHref: "#cloud-light-5", darkHref: "#cloud-dark-5", viewBox: "0 0 300 132", baseW: 306, baseH: 135 },
];

// 单朵、双朵依偎、圆小朵、一大一小、宽云、三朵云群自然交错轮播
const VARIANT_SEQUENCE: readonly CloudVariantIndex[] = [0, 3, 2, 4, 1, 5];

export interface CloudsProps {
  id?: string;
  className?: string;
  style?: React.CSSProperties;
  /** Number of Flight works to scale ambient cloud density cleanly */
  workCount?: number;
  /** Optional track width in px for density tuning; positions always span 0–100% of container */
  containerWidth?: number;
  /** Optional explicit visibility override; leave undefined when GSAP manages opacity/visibility */
  visible?: boolean;
}

interface CloudDef {
  id: string;
  variant: CloudVariantIndex;
  flip: boolean;
  leftPercent: number;
  topPercent: number;
  scale: number;
  opacity: number;
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
}

/** Deterministic PRNG (Mulberry32) so SSR & client hydration match with zero CLS */
function createSeededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * 作品集暖白纸面云层：全套统一图二叠纸云设计，通过大中小尺度和单朵/双朵/三朵云群错落排布，
 * 丰富画面天空呼吸感且绝不抢文字与作品主视觉（z-0）。
 */
function generateClouds(count: number): CloudDef[] {
  const rand = createSeededRandom(20260502 + count * 157);
  const clouds: CloudDef[] = [];

  const spanStart = 1.8;
  const spanWidth = 84.5;
  const step = spanWidth / Math.max(1, count);

  for (let i = 0; i < count; i++) {
    const jitter = (rand() - 0.5) * step * 0.58;
    const leftPercent = Math.max(
      1.2,
      Math.min(87.2, spanStart + step * (i + 0.5) + jitter),
    );

    const lanePick = i % 7;
    const isMidGap = lanePick === 3;
    const inUpperBand = lanePick === 0 || lanePick === 2 || lanePick === 5;
    const tier = i % 3;

    let topPercent: number;
    let scale: number;
    let opacity: number;
    let duration: number;
    let driftX: number;
    let driftY: number;

    if (isMidGap) {
      // 中景留白缝隙柔和云：拉通上下天空层次
      topPercent = 31 + rand() * 20;
      scale = 0.84 + rand() * 0.24;
      opacity = 0.68 + rand() * 0.14;
      duration = 44 + rand() * 18;
      driftX = 16 + rand() * 10;
      driftY = -4 - rand() * 3;
    } else if (tier === 0) {
      // 大尺幅远景/主角云（300px–420px）
      topPercent = inUpperBand ? 1.5 + rand() * 8 : 66 + rand() * 13;
      scale = 1.18 + rand() * 0.30;
      opacity = 0.88 + rand() * 0.10;
      duration = 48 + rand() * 20;
      driftX = 16 + rand() * 12;
      driftY = -6 - rand() * 4;
    } else if (tier === 1) {
      // 中景标准云（225px–310px）
      topPercent = inUpperBand ? 4 + rand() * 11 : 70 + rand() * 12;
      scale = 0.90 + rand() * 0.22;
      opacity = 0.92 + rand() * 0.08;
      duration = 34 + rand() * 14;
      driftX = 20 + rand() * 14;
      driftY = -5 - rand() * 4;
    } else {
      // 轻巧小云/小云群（160px–235px）
      topPercent = inUpperBand ? 6 + rand() * 12 : 74 + rand() * 11;
      scale = 0.68 + rand() * 0.20;
      opacity = 0.92 + rand() * 0.08;
      duration = 26 + rand() * 12;
      driftX = 24 + rand() * 14;
      driftY = -4 - rand() * 3;
    }

    const variant = VARIANT_SEQUENCE[i % VARIANT_SEQUENCE.length];

    clouds.push({
      id: `cloud-${i}`,
      variant,
      flip: i % 2 === 1,
      leftPercent,
      topPercent,
      scale,
      opacity,
      duration,
      delay: -(rand() * 40),
      driftX,
      driftY,
    });
  }

  return clouds;
}

const Clouds = forwardRef<HTMLDivElement, CloudsProps>(
  (
    {
      id,
      className = "",
      style,
      workCount,
      containerWidth,
      visible,
    },
    ref,
  ) => {
    const cloudCount = useMemo(() => {
      if (typeof workCount === "number" && workCount > 0) {
        return Math.max(46, Math.min(58, Math.round(workCount * 4.7)));
      }
      if (typeof containerWidth === "number" && containerWidth > 0) {
        return Math.max(42, Math.min(58, Math.round(containerWidth / 390)));
      }
      return 52;
    }, [workCount, containerWidth]);

    const clouds = useMemo(() => generateClouds(cloudCount), [cloudCount]);

    const visibilityStyle: React.CSSProperties =
      visible === false
        ? { opacity: 0, visibility: "hidden" }
        : visible === true
          ? { opacity: 1, visibility: "visible" }
          : {};

    return (
      <div
        ref={ref}
        id={id}
        aria-hidden="true"
        className={`absolute inset-0 z-0 overflow-hidden pointer-events-none ${className}`}
        style={{ ...visibilityStyle, ...style }}
      >
        {/* 共享统一 2D 叠层剪纸云矢量符号库（图二同款风格，单朵 / 双朵 / 三朵云群，浅底与暗底全套，60fps 零滤镜） */}
        <svg
          aria-hidden="true"
          width="0"
          height="0"
          style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
        >
          <defs>
            {/* ════════ 浅底暖纸版（#FDF8ED） ════════ */}

            {/* 0: 经典 4 穹顶单朵积云 */}
            <symbol id="cloud-light-0" viewBox="0 0 240 124">
              <path d={V0_PATH} transform="translate(6 8)" fill="#E1D2B8" />
              <path
                d={V0_PATH}
                fill="#FFFFFF"
                stroke="#CFC0A6"
                strokeWidth="1.25"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={V0_ARC}
                fill="none"
                stroke="#E5D8C2"
                strokeWidth="1.35"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </symbol>

            {/* 1: 舒展 5 穹顶宽幅单朵长云 */}
            <symbol id="cloud-light-1" viewBox="0 0 284 114">
              <path d={V1_PATH} transform="translate(6 8)" fill="#E1D2B8" />
              <path
                d={V1_PATH}
                fill="#FFFFFF"
                stroke="#CFC0A6"
                strokeWidth="1.25"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={V1_ARC}
                fill="none"
                stroke="#E5D8C2"
                strokeWidth="1.35"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </symbol>

            {/* 2: 圆润饱满 3 穹顶小单云 */}
            <symbol id="cloud-light-2" viewBox="0 0 200 116">
              <path d={V2_PATH} transform="translate(5.5 7.5)" fill="#E1D2B8" />
              <path
                d={V2_PATH}
                fill="#FFFFFF"
                stroke="#CFC0A6"
                strokeWidth="1.25"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={V2_ARC}
                fill="none"
                stroke="#E5D8C2"
                strokeWidth="1.35"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </symbol>

            {/* 3: 两朵依偎叠层双云组合（左后暖白云 + 右前纯白云） */}
            <symbol id="cloud-light-3" viewBox="0 0 286 136">
              <path d={V3_BACK} transform="translate(4.5 6)" fill="#E4D7C0" />
              <path
                d={V3_BACK}
                fill="#F6EFE2"
                stroke="#D4C6AE"
                strokeWidth="1.15"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={V3_BACK_ARC}
                fill="none"
                stroke="#E8DCC7"
                strokeWidth="1.2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              <path d={V3_FRONT} transform="translate(6 8)" fill="#E1D2B8" />
              <path
                d={V3_FRONT}
                fill="#FFFFFF"
                stroke="#CFC0A6"
                strokeWidth="1.25"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={V3_FRONT_ARC}
                fill="none"
                stroke="#E5D8C2"
                strokeWidth="1.35"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </symbol>

            {/* 4: 一大一小伴飞双云 */}
            <symbol id="cloud-light-4" viewBox="0 0 278 122">
              <path d={V4_MAIN} transform="translate(6 8)" fill="#E1D2B8" />
              <path
                d={V4_MAIN}
                fill="#FFFFFF"
                stroke="#CFC0A6"
                strokeWidth="1.25"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={V4_ARC}
                fill="none"
                stroke="#E5D8C2"
                strokeWidth="1.35"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              <path d={V4_SUB} transform="translate(4 5.5)" fill="#E1D2B8" />
              <path
                d={V4_SUB}
                fill="#FFFFFF"
                stroke="#CFC0A6"
                strokeWidth="1.15"
                vectorEffect="non-scaling-stroke"
              />
            </symbol>

            {/* 5: 三朵错落云群（左后伴云 + 中央大云 + 右侧迷你云） */}
            <symbol id="cloud-light-5" viewBox="0 0 300 132">
              <path d={V5_LEFT} transform="translate(3.5 5)" fill="#E4D7C0" />
              <path
                d={V5_LEFT}
                fill="#F7F0E4"
                stroke="#D4C6AE"
                strokeWidth="1.1"
                vectorEffect="non-scaling-stroke"
              />
              <path d={V5_MAIN} transform="translate(6 8)" fill="#E1D2B8" />
              <path
                d={V5_MAIN}
                fill="#FFFFFF"
                stroke="#CFC0A6"
                strokeWidth="1.25"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={V5_ARC}
                fill="none"
                stroke="#E5D8C2"
                strokeWidth="1.35"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              <path d={V5_RIGHT} transform="translate(4 5.5)" fill="#E1D2B8" />
              <path
                d={V5_RIGHT}
                fill="#FFFFFF"
                stroke="#CFC0A6"
                strokeWidth="1.15"
                vectorEffect="non-scaling-stroke"
              />
            </symbol>

            {/* ════════ 暗底章节与 About Me 版（#2E2E2E） ════════ */}

            <symbol id="cloud-dark-0" viewBox="0 0 240 124">
              <path d={V0_PATH} transform="translate(6 8)" fill="#1B1B1E" opacity="0.65" />
              <path
                d={V0_PATH}
                fill="#3A3A40"
                stroke="#FFFFFF"
                strokeOpacity="0.16"
                strokeWidth="1.15"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={V0_ARC}
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.12"
                strokeWidth="1.2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </symbol>

            <symbol id="cloud-dark-1" viewBox="0 0 284 114">
              <path d={V1_PATH} transform="translate(6 8)" fill="#1B1B1E" opacity="0.65" />
              <path
                d={V1_PATH}
                fill="#3A3A40"
                stroke="#FFFFFF"
                strokeOpacity="0.16"
                strokeWidth="1.15"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={V1_ARC}
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.12"
                strokeWidth="1.2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </symbol>

            <symbol id="cloud-dark-2" viewBox="0 0 200 116">
              <path d={V2_PATH} transform="translate(5.5 7.5)" fill="#1B1B1E" opacity="0.65" />
              <path
                d={V2_PATH}
                fill="#3A3A40"
                stroke="#FFFFFF"
                strokeOpacity="0.16"
                strokeWidth="1.15"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={V2_ARC}
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.12"
                strokeWidth="1.2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </symbol>

            <symbol id="cloud-dark-3" viewBox="0 0 286 136">
              <path d={V3_BACK} transform="translate(4.5 6)" fill="#1B1B1E" opacity="0.55" />
              <path
                d={V3_BACK}
                fill="#343439"
                stroke="#FFFFFF"
                strokeOpacity="0.12"
                strokeWidth="1.1"
                vectorEffect="non-scaling-stroke"
              />
              <path d={V3_FRONT} transform="translate(6 8)" fill="#1B1B1E" opacity="0.65" />
              <path
                d={V3_FRONT}
                fill="#3D3D43"
                stroke="#FFFFFF"
                strokeOpacity="0.17"
                strokeWidth="1.15"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={V3_FRONT_ARC}
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.12"
                strokeWidth="1.2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </symbol>

            <symbol id="cloud-dark-4" viewBox="0 0 278 122">
              <path d={V4_MAIN} transform="translate(6 8)" fill="#1B1B1E" opacity="0.65" />
              <path
                d={V4_MAIN}
                fill="#3A3A40"
                stroke="#FFFFFF"
                strokeOpacity="0.16"
                strokeWidth="1.15"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={V4_ARC}
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.12"
                strokeWidth="1.2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              <path d={V4_SUB} transform="translate(4 5.5)" fill="#1B1B1E" opacity="0.6" />
              <path
                d={V4_SUB}
                fill="#3A3A40"
                stroke="#FFFFFF"
                strokeOpacity="0.15"
                strokeWidth="1.05"
                vectorEffect="non-scaling-stroke"
              />
            </symbol>

            <symbol id="cloud-dark-5" viewBox="0 0 300 132">
              <path d={V5_LEFT} transform="translate(3.5 5)" fill="#1B1B1E" opacity="0.55" />
              <path
                d={V5_LEFT}
                fill="#343439"
                stroke="#FFFFFF"
                strokeOpacity="0.12"
                strokeWidth="1.05"
                vectorEffect="non-scaling-stroke"
              />
              <path d={V5_MAIN} transform="translate(6 8)" fill="#1B1B1E" opacity="0.65" />
              <path
                d={V5_MAIN}
                fill="#3D3D43"
                stroke="#FFFFFF"
                strokeOpacity="0.17"
                strokeWidth="1.15"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={V5_ARC}
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.12"
                strokeWidth="1.2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              <path d={V5_RIGHT} transform="translate(4 5.5)" fill="#1B1B1E" opacity="0.6" />
              <path
                d={V5_RIGHT}
                fill="#3A3A40"
                stroke="#FFFFFF"
                strokeOpacity="0.15"
                strokeWidth="1.05"
                vectorEffect="non-scaling-stroke"
              />
            </symbol>
          </defs>
        </svg>

        {/* Desktop horizontal unified 2D paper-cut clouds */}
        <div className="hidden motion-safe:lg:block absolute inset-0">
          {clouds.map((cloud) => {
            const meta = CLOUD_SYMBOLS[cloud.variant];
            return (
              <div
                key={cloud.id}
                data-cloud
                data-weight={cloud.scale.toFixed(2)}
                className="absolute"
                style={{
                  left: `${cloud.leftPercent.toFixed(2)}%`,
                  top: `${cloud.topPercent.toFixed(2)}%`,
                  width: `${Math.round(meta.baseW * cloud.scale)}px`,
                  height: `${Math.round(meta.baseH * cloud.scale)}px`,
                  opacity: Number(cloud.opacity.toFixed(2)),
                  transform: cloud.flip ? "scaleX(-1)" : undefined,
                }}
              >
                <svg
                  viewBox={meta.viewBox}
                  className="animate-cloud-drift absolute inset-0 h-full w-full"
                  style={
                    {
                      animationDuration: `${cloud.duration.toFixed(1)}s`,
                      animationDelay: `${cloud.delay.toFixed(1)}s`,
                      "--drift-x": `${cloud.driftX.toFixed(1)}px`,
                      "--drift-y": `${cloud.driftY.toFixed(1)}px`,
                    } as React.CSSProperties
                  }
                >
                  <use href={meta.lightHref} />
                </svg>
              </div>
            );
          })}
        </div>
      </div>
    );
  },
);

Clouds.displayName = "Clouds";

export default Clouds;
