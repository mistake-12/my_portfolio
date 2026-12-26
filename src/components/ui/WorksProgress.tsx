"use client";

import React, { useEffect, useRef } from "react";
import {
  subscribeFlightProgress,
  type FlightProgressState,
} from "@/lib/flightTimeline";

export interface WorksProgressProps {
  /** 可选受控进度（0–100）；未传时自动直连 Flight 引擎并仅更新 DOM Ref（零重渲染） */
  progress?: number;
  /** 可选受控可见性 */
  visible?: boolean;
  /** 可选受控当前学科/章节标题 */
  activeLabel?: string;
  /** 保留兼容属性 */
  worksLength?: number;
}

export default function WorksProgress({
  progress,
  visible,
  activeLabel,
}: WorksProgressProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const isControlled =
    typeof progress === "number" ||
    typeof visible === "boolean" ||
    typeof activeLabel === "string";

  useEffect(() => {
    if (isControlled) return;

    const applyState = (state: FlightProgressState) => {
      const clamped = Math.max(0, Math.min(100, Math.round(state.progress)));
      const root = rootRef.current;
      if (root) {
        root.style.opacity = state.visible ? "1" : "0";
        root.setAttribute("aria-label", `作品漫游进度 ${clamped}%`);
      }
      if (labelRef.current) {
        labelRef.current.textContent = state.activeLabel;
        labelRef.current.style.display = state.activeLabel ? "" : "none";
      }
      if (pctRef.current) {
        pctRef.current.textContent = `${String(clamped).padStart(2, "0")}%`;
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${clamped / 100})`;
      }
    };

    return subscribeFlightProgress(applyState);
  }, [isControlled]);

  const initialClamped = Math.max(0, Math.min(100, Math.round(progress ?? 0)));
  const initialVisible = Boolean(visible);

  return (
    <div
      ref={rootRef}
      aria-live="off"
      aria-label={`作品漫游进度 ${initialClamped}%`}
      className="fixed bottom-8 right-8 z-50 hidden pointer-events-none select-none flex-col items-end gap-1 mix-blend-difference transition-opacity duration-300 lg:flex"
      style={{ opacity: initialVisible ? 1 : 0 }}
    >
      <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-white tabular-nums">
        <span
          ref={labelRef}
          className="opacity-70"
          style={{ display: activeLabel ? "" : "none" }}
        >
          {activeLabel ?? ""}
        </span>
        <span ref={pctRef}>{String(initialClamped).padStart(2, "0")}%</span>
      </div>
      <div className="h-px w-16 overflow-hidden bg-white/30">
        <div
          ref={barRef}
          className="h-full origin-left bg-white"
          style={{ transform: `scaleX(${initialClamped / 100})` }}
        />
      </div>
    </div>
  );
}
