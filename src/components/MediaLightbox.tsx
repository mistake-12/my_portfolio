"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import {
  X,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import type { ProjectMediaItem, MediaProvenance } from "@/data/works";

export interface MediaLightboxProps {
  items: ProjectMediaItem[];
  initialIndex: number;
  isOpen: boolean;
  onClose: () => void;
}

const PROVENANCE_LABELS: Record<MediaProvenance, string> = {
  "live-ui": "实机界面 · Live UI",
  render: "三维渲染 · Render",
  prototype: "实体原型 · Prototype",
  diagram: "架构图示 · Diagram",
  "field-photo": "现场实拍 · Field",
  "pdf-spread": "作品集版面 · Plate",
  "demo-video": "动态演示 · Video",
};

export default function MediaLightbox({
  items,
  initialIndex,
  isOpen,
  onClose,
}: MediaLightboxProps) {
  const [mounted, setMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState<1 | 2>(1);
  const [isDragging, setIsDragging] = useState(false);

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    scrollLeft: number;
    scrollTop: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    scrollLeft: 0,
    scrollTop: 0,
    moved: false,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      const clamped = Math.max(0, Math.min(initialIndex, Math.max(0, items.length - 1)));
      setActiveIndex(clamped);
      setZoom(1);
    }
  }, [isOpen, initialIndex, items.length]);

  const count = items.length;
  const currentItem = items[activeIndex];
  const canNavigate = count > 1;
  const isImage = currentItem?.kind === "image";

  const goPrev = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
    setZoom(1);
  }, [count]);

  const goNext = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev + 1) % count);
    setZoom(1);
  }, [count]);

  const toggleZoom = useCallback(() => {
    if (!isImage) return;
    setZoom((prev) => (prev === 1 ? 2 : 1));
  }, [isImage]);

  // Center scroll container when zooming into 2x, and reset drag state when returning to 1x
  useEffect(() => {
    if (zoom === 1) {
      dragStateRef.current.moved = false;
      return;
    }
    if (stageRef.current) {
      const el = stageRef.current;
      requestAnimationFrame(() => {
        el.scrollLeft = Math.max(0, (el.scrollWidth - el.clientWidth) / 2);
        el.scrollTop = Math.max(0, (el.scrollHeight - el.clientHeight) / 2);
      });
    }
  }, [zoom, activeIndex]);

  // Body scroll lock + focus management
  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  // Keyboard navigation & zoom controls
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "+" || e.key === "=") {
        if (isImage) {
          e.preventDefault();
          setZoom(2);
        }
      } else if (e.key === "-" || e.key === "_" || e.key === "0") {
        if (isImage) {
          e.preventDefault();
          setZoom(1);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, goPrev, goNext, isImage]);

  // Pointer drag-to-pan when zoomed to 2x
  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom !== 2 || !stageRef.current) return;
    if (e.button !== 0) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      scrollLeft: stageRef.current.scrollLeft,
      scrollTop: stageRef.current.scrollTop,
      moved: false,
    };
    setIsDragging(true);
    stageRef.current.setPointerCapture(e.pointerId);
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active || !stageRef.current) return;
    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragStateRef.current.moved = true;
    }
    stageRef.current.scrollLeft = dragStateRef.current.scrollLeft - dx;
    stageRef.current.scrollTop = dragStateRef.current.scrollTop - dy;
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
    if (stageRef.current?.hasPointerCapture(e.pointerId)) {
      stageRef.current.releasePointerCapture(e.pointerId);
    }
  };

  if (!mounted || !isOpen || !currentItem) return null;

  const counterText = `${String(activeIndex + 1).padStart(2, "0")} / ${String(
    count,
  ).padStart(2, "0")}`;
  const provenanceText = PROVENANCE_LABELS[currentItem.provenance] ?? currentItem.provenance;
  const captionZh = currentItem.caption?.zh ?? currentItem.alt.zh;
  const captionEn = currentItem.caption?.en ?? currentItem.alt.en;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`媒体画廊放大检视 ${counterText}`}
      className="fixed inset-0 z-[300] flex flex-col bg-[#141416]/95 backdrop-blur-md text-white"
    >
      {/* Top Bar — Strictly outside media bounds */}
      <div className="h-14 shrink-0 flex items-center justify-between gap-3 px-4 sm:px-6 border-b border-white/15 bg-[#141416]/90">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-white tabular-nums">
            {counterText}
          </span>
          <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
          <span className="font-mono text-xs text-zinc-300 border border-white/15 bg-white/5 px-2.5 py-0.5 rounded-sm truncate">
            {provenanceText}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {isImage && (
            <button
              type="button"
              onClick={toggleZoom}
              aria-pressed={zoom === 2}
              aria-label={zoom === 2 ? "还原至 1 倍缩放" : "放大至 2 倍检视"}
              title="切换 1× / 2× 缩放 (+ / -)"
              className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-md border text-xs font-mono transition-colors focus-visible:outline-[#FF4D00] ${
                zoom === 2
                  ? "border-[#FF4D00] bg-[#FF4D00]/25 text-white"
                  : "border-white/20 bg-white/5 text-white hover:border-[#FF4D00]/70 hover:bg-white/10"
              }`}
            >
              {zoom === 2 ? <ZoomOut size={15} /> : <ZoomIn size={15} />}
              <span className="tabular-nums">{zoom === 2 ? "2×" : "1×"}</span>
              <span className="hidden sm:inline text-zinc-300">
                {zoom === 2 ? "还原" : "放大"}
              </span>
            </button>
          )}

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="关闭检视器"
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md border border-white/20 bg-white/5 text-white hover:border-[#FF4D00]/70 hover:bg-white/15 text-xs font-mono transition-colors focus-visible:outline-[#FF4D00]"
          >
            <X size={16} />
            <span className="hidden sm:inline">ESC</span>
          </button>
        </div>
      </div>

      {/* Center Media Stage */}
      <div
        ref={stageRef}
        onClick={(e) => {
          if (e.target === e.currentTarget && !dragStateRef.current.moved) {
            onClose();
          }
        }}
        onPointerDown={handleStagePointerDown}
        onPointerMove={handleStagePointerMove}
        onPointerUp={handleStagePointerUp}
        onPointerCancel={handleStagePointerUp}
        className={`flex-1 min-h-0 relative ${
          zoom === 2
            ? `overflow-auto p-6 ${isDragging ? "cursor-grabbing" : "cursor-grab"}`
            : "flex items-center justify-center p-4 sm:p-6 overflow-hidden"
        }`}
      >
        {currentItem.kind === "video" ? (
          <video
            key={currentItem.id}
            src={currentItem.url}
            poster={currentItem.posterUrl}
            controls
            playsInline
            className="max-h-[calc(100dvh-148px)] max-w-[92vw] w-auto h-auto rounded-[8px] bg-black shadow-2xl"
          />
        ) : zoom === 2 ? (
          <div className="min-w-full min-h-full flex items-center justify-center">
            <img
              key={`${currentItem.id}-2x`}
              src={currentItem.url}
              alt={currentItem.alt.zh}
              draggable={false}
              onClick={() => {
                if (!dragStateRef.current.moved) {
                  setZoom(1);
                }
              }}
              style={{
                height: "calc((100dvh - 148px) * 1.9)",
                width: "auto",
                maxWidth: "none",
              }}
              className="rounded-[6px] select-none bg-[#18181B]"
            />
          </div>
        ) : (
          <img
            key={`${currentItem.id}-1x`}
            src={currentItem.url}
            alt={currentItem.alt.zh}
            draggable={false}
            onClick={toggleZoom}
            className="max-h-[calc(100dvh-148px)] max-w-[92vw] w-auto h-auto object-contain rounded-[8px] cursor-zoom-in select-none"
          />
        )}
      </div>

      {/* Bottom Docked Caption & Stepper Bar — Strictly outside media bounds */}
      <div className="shrink-0 min-h-[72px] border-t border-white/15 bg-[#141416]/95 px-4 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs sm:text-sm text-white leading-relaxed">
            {captionZh}
          </p>
          {captionEn && (
            <p className="mt-0.5 text-xs text-zinc-400 leading-snug">
              {captionEn}
            </p>
          )}
        </div>

        {canNavigate && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={goPrev}
              aria-label="上一张媒体"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md border border-white/20 bg-white/5 text-xs font-mono text-white hover:border-[#FF4D00]/70 hover:bg-white/15 transition-colors focus-visible:outline-[#FF4D00]"
            >
              <ChevronLeft size={15} />
              <span>上一张</span>
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="下一张媒体"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md border border-white/20 bg-white/5 text-xs font-mono text-white hover:border-[#FF4D00]/70 hover:bg-white/15 transition-colors focus-visible:outline-[#FF4D00]"
            >
              <span>下一张</span>
              <ChevronRight size={15} />
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
