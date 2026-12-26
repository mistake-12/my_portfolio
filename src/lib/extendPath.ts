/** SVG 飞行轨迹路径扩展与全画幅 Unseen Studio 波浪缩放工具 */

export const FLIGHT_DESIGN_WIDTH = 3840;
export const FLIGHT_BASELINE_Y = 617.125;
export const FLIGHT_RAW_MIN_Y = -13.84;
export const FLIGHT_RAW_MAX_Y = 657.79;
export const FLIGHT_RAW_SPAN = FLIGHT_RAW_MAX_Y - FLIGHT_RAW_MIN_Y;

/** 原始 Vector 64 有机飞行曲线（起终点均为 y = 617.125，确保横向平铺无缝衔接） */
export const FLIGHT_BASE_PATH =
  "M0 617.125L177.275 460.241C198.189 441.732 229.108 440.101 251.854 456.307L357.259 531.405C385.529 551.547 424.942 543.569 443.153 514.018L500.973 420.198C515.706 396.291 574.113 414.134 599 401.125C640.518 379.423 654.27 355.94 665.024 328.933C676.677 299.669 708.568 286.453 737.679 298.486L741.145 299.918C772.503 312.88 808.361 297.28 820.256 265.502L901.436 48.6277C917.08 6.83563 971.247 -3.86286 1001.6 28.8435L1042.53 72.9355C1073.21 105.992 1128.03 94.6461 1143.07 52.1254L1147.18 40.4982C1164.33 -7.97377 1230.51 -13.8388 1255.92 30.8628L1370 231.625L1458.54 376.332C1475.49 404.051 1511.44 413.231 1539.61 397.041L1646.83 335.424C1679.57 316.614 1721.33 332.347 1733.52 368.078L1796.69 553.301C1813.81 603.496 1882.86 608.427 1906.94 561.174L1914.92 545.499C1932.39 511.224 1977.14 502.008 2006.73 526.592L2117.08 618.287C2139.56 636.967 2172.24 636.729 2194.44 617.721L2323.5 507.255C2329.77 501.892 2334.86 495.296 2338.46 487.878L2450.5 257.125L2517.13 122.044C2530.91 94.0968 2563.79 81.3535 2592.81 92.7144L2790.42 170.082C2817.17 180.559 2847.6 170.592 2862.98 146.315L2869.1 136.646C2893.2 98.6051 2949.05 99.6713 2971.67 138.604L2973.2 141.239C2991.56 172.834 3033.66 180.82 3062.31 158.144L3203.08 46.7422C3239.62 17.8321 3293.72 39.7706 3299.8 85.9591L3327.51 296.378C3333.63 342.871 3388.33 364.685 3424.77 335.165L3430.94 330.167C3460.74 306.018 3505.25 315.661 3522.38 349.983L3656.68 618.921C3669.61 644.821 3699.19 657.793 3727.01 649.76L3840 617.125";

export interface SweepingFlightPathResult {
  /** 平铺覆盖整个横轨宽度的完整 SVG path `d` */
  d: string;
  /** 单个周期的缩放后 SVG path `d`（供 flightTimeline 构建 O(1) 周期查找表） */
  singleTileD: string;
  /** 单个周期的水平宽度（px） */
  tileWidth: number;
  /** 起终点基准线在视口中的 Y 坐标（px） */
  baselineY: number;
}

/**
 * 还原 Unseen Studio / 7c666fe 标志性全画幅波浪曲线：
 * - Y 轴按视口高度等比舒展至 [14%vh .. 82%vh]（~68% 纵深起伏，720p–1440p 均不裁顶不碰底）
 * - X 轴与视口高度等比缩放 scaleX = clamp(vh / 1080, 0.65, 1.35)，保持各分辨率下一致的优雅斜率
 * - 返回完整平铺路径及单周期几何信息，支撑 O(1) 小鸟沿线飞行采样
 */
export function buildSweepingFlightPath(
  totalWidthPx: number,
  viewportHeight: number,
): SweepingFlightPathResult {
  const safeH = Math.max(480, viewportHeight);
  const topPeakY = safeH * 0.14;
  const bottomTroughY = safeH * 0.82;
  const scaleY = (bottomTroughY - topPeakY) / FLIGHT_RAW_SPAN;
  const scaleX = Math.max(0.65, Math.min(1.35, safeH / 1080));
  const tileWidth = Math.max(1, Math.round(FLIGHT_DESIGN_WIDTH * scaleX));

  const mapX = (x: number) => x * scaleX;
  const mapY = (y: number) => topPeakY + (y - FLIGHT_RAW_MIN_Y) * scaleY;

  const singleTileD = transformPathXY(FLIGHT_BASE_PATH, mapX, mapY);
  const baselineY = mapY(FLIGHT_BASELINE_Y);
  const d = extendPath(
    singleTileD,
    tileWidth,
    Math.max(tileWidth, totalWidthPx),
  );

  return { d, singleTileD, tileWidth, baselineY };
}

export function extendPath(
  d: string,
  designWidth: number,
  actualWidth: number,
): string {
  if (!d) return d;

  // 页面比设计稿窄：不做裁剪，交给 SVG viewBox/width 控制可视区域
  if (actualWidth <= designWidth) return d;

  let extended = d;
  let covered = designWidth;

  while (covered < actualWidth) {
    const offsetD = offsetPathX(d, covered);
    // 用 L 连接到下一段起点，再拼接后续指令，避免路径断裂
    extended += " L " + offsetD.replace(/^M\s*/, "");
    covered += designWidth;
  }

  return extended;
}

function transformPathXY(
  d: string,
  mapX: (x: number) => number,
  mapY: (y: number) => number,
): string {
  const tokens = d.match(/[A-Za-z]|-?\d*\.?\d+(?:e[-+]?\d+)?/g);
  if (!tokens) return d;

  let isX = false;
  let lastCmd = "";
  const out: string[] = [];

  for (const t of tokens) {
    if (/^[A-Za-z]$/.test(t)) {
      lastCmd = t;
      out.push(t);
      isX = lastCmd !== "V";
      continue;
    }

    const num = Number(t);
    if (!Number.isFinite(num)) {
      out.push(t);
      continue;
    }

    if (lastCmd === "V") {
      out.push(trimNum(mapY(num)));
      continue;
    }

    if (lastCmd === "H") {
      out.push(trimNum(mapX(num)));
      continue;
    }

    if (isX) out.push(trimNum(mapX(num)));
    else out.push(trimNum(mapY(num)));

    isX = !isX;
  }

  return out.join(" ");
}

function offsetPathX(d: string, offset: number): string {
  const tokens = d.match(/[A-Za-z]|-?\d*\.?\d+(?:e[-+]?\d+)?/g);
  if (!tokens) return d;

  let isX = false;
  let lastCmd = "";
  const out: string[] = [];

  for (const t of tokens) {
    if (/^[A-Za-z]$/.test(t)) {
      lastCmd = t;
      out.push(t);
      isX = lastCmd !== "V";
      continue;
    }

    const num = Number(t);
    if (!Number.isFinite(num)) {
      out.push(t);
      continue;
    }

    if (lastCmd === "V") {
      out.push(trimNum(num));
      continue;
    }

    if (lastCmd === "H") {
      out.push(trimNum(num + offset));
      continue;
    }

    if (isX) out.push(trimNum(num + offset));
    else out.push(trimNum(num));

    isX = !isX;
  }

  return out.join(" ");
}

function trimNum(n: number): string {
  const s = n.toFixed(3);
  return s.replace(/\.0+$/, "").replace(/(\.\d*?)0+$/, "$1");
}
