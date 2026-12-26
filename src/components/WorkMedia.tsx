"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import type { ProjectMediaItem } from "@/data/works";

export interface WorkMediaProps {
  media: ProjectMediaItem;
  priority?: boolean;
  href?: string;
  linkAriaLabel?: string;
  onClick?: () => void;
  className?: string;
  roundedClassName?: string;
  hoverZoom?: boolean;
  fit?: "cover" | "contain";
}

function getPrintSurfaceClasses(
  tone: ProjectMediaItem["surfaceTone"],
  fit: "cover" | "contain",
): string {
  // Borderless print-on-paper philosophy:
  // - Dark contain plates (UI/CAD) rest on deep matte so edges never float on warm cream paper.
  // - Light UI/document plates get only a whisper-subtle ring so white app windows stay crisply defined.
  // - Photography, renders, and videos sit directly borderless on #FDF8ED warm gallery paper.
  if (tone === "dark" && fit === "contain") {
    return "bg-[#18181B]";
  }
  if (tone === "light" && fit === "contain") {
    return "bg-[#F4EFE2]/80 ring-1 ring-inset ring-[#141416]/10";
  }
  if (tone === "light") {
    return "ring-1 ring-inset ring-[#141416]/10";
  }
  return "";
}

export default function WorkMedia({
  media,
  priority = false,
  href,
  linkAriaLabel,
  onClick,
  className = "",
  roundedClassName = "rounded-[15px]",
  hoverZoom = true,
  fit,
}: WorkMediaProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const altText = media.alt.zh || media.alt.en || "";
  const effectiveFit = fit ?? media.fit ?? "cover";
  const fitClass = effectiveFit === "contain" ? "object-contain" : "object-cover";
  const surfaceClasses = getPrintSurfaceClasses(media.surfaceTone, effectiveFit);

  useEffect(() => {
    if (media.kind !== "video") return;
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isIntersecting = false;

    const syncPlayback = () => {
      if (!videoEl) return;
      if (isIntersecting && !reducedMotionQuery.matches && !document.hidden) {
        const playPromise = videoEl.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            // Autoplay may be blocked by browser policy; poster stays cleanly visible.
          });
        }
      } else if (!videoEl.paused) {
        videoEl.pause();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = Boolean(entry?.isIntersecting);
        syncPlayback();
      },
      { threshold: 0.2 },
    );

    observer.observe(videoEl);

    const handleVisibilityChange = () => syncPlayback();
    const handleMotionChange = () => syncPlayback();

    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotionQuery.addEventListener("change", handleMotionChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
      if (!videoEl.paused) {
        videoEl.pause();
      }
    };
  }, [media.kind, media.url]);

  const zoomClass =
    hoverZoom && effectiveFit === "cover"
      ? "transition-transform duration-700 ease-out group-hover/media:scale-[1.04] motion-reduce:transform-none"
      : "";

  const mediaNode =
    media.kind === "video" ? (
      <video
        ref={videoRef}
        src={media.url}
        poster={media.posterUrl}
        preload="metadata"
        muted
        loop
        playsInline
        aria-label={altText}
        className={`block h-full w-full ${fitClass}`}
      />
    ) : (
      <img
        src={media.url}
        alt={altText}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        style={
          media.focalPoint ? { objectPosition: media.focalPoint } : undefined
        }
        className={`block h-full w-full ${fitClass} ${zoomClass}`}
      />
    );

  const wrappedMedia = href ? (
    <Link
      href={href}
      onClick={onClick}
      aria-label={linkAriaLabel || altText}
      className="block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-brand)] focus-visible:ring-inset"
    >
      {mediaNode}
    </Link>
  ) : onClick ? (
    <button
      type="button"
      onClick={onClick}
      aria-label={linkAriaLabel || altText}
      className="block h-full w-full cursor-pointer border-0 bg-transparent p-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-brand)] focus-visible:ring-inset"
    >
      {mediaNode}
    </button>
  ) : (
    mediaNode
  );

  return (
    <div
      data-media-frame
      className={`group/media relative h-full w-full overflow-hidden ${surfaceClasses} ${roundedClassName} ${className}`}
    >
      {wrappedMedia}
    </div>
  );
}
