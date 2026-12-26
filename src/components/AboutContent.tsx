"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { scrollToStage } from "@/lib/scrollToCategory";

export interface AboutContentProps {
  onExplore?: () => void;
}

function ProfilePhotoPlaceholder() {
  return (
    <div className="relative aspect-square w-[clamp(132px,20vw,280px)] [@media(max-height:760px)_and_(min-width:1024px)]:w-[clamp(172px,18vw,224px)]">
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-900">
        <span className="font-serif text-[88px] font-bold text-white/10 md:text-[128px]">
          M
        </span>
      </div>
      <div className="absolute inset-0 border border-white/15" />
    </div>
  );
}

export default function AboutContent({ onExplore }: AboutContentProps) {
  const tags = [
    { label: "Location", value: profile.location },
    { label: "Focus", value: profile.focus },
    { label: "Status", value: profile.status },
  ];

  const handleExplore = () => {
    if (onExplore) {
      onExplore();
    } else {
      scrollToStage(3);
    }
  };

  return (
    <section
      aria-label="个人简介"
      className="mx-auto flex w-full max-w-6xl items-center justify-center px-5 py-8 md:px-10 md:py-10 motion-safe:lg:pb-20 [@media(max-height:760px)_and_(min-width:1024px)]:py-4 [@media(max-height:760px)_and_(min-width:1024px)]:pb-16"
    >
      <div className="grid w-full grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-10 lg:gap-12">
        {/* Avatar */}
        <div className="flex justify-center md:col-span-4 lg:col-span-5">
          {profile.image ? (
            <div className="relative aspect-square w-[clamp(132px,20vw,280px)] overflow-hidden rounded-[20px] border-2 border-white/80 bg-[#18181B] shadow-[0_18px_40px_rgba(0,0,0,0.4)] [@media(max-height:760px)_and_(min-width:1024px)]:w-[clamp(172px,18vw,224px)]">
              <img
                src={profile.image}
                alt={profile.name}
                data-preload="critical"
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          ) : (
            <ProfilePhotoPlaceholder />
          )}
        </div>

        {/* Text content */}
        <div className="flex flex-col gap-4 md:col-span-8 md:gap-5 lg:col-span-7 [@media(max-height:760px)_and_(min-width:1024px)]:gap-3">
          {profile.education && (
            <p className="font-mono text-xs tracking-[0.14em] uppercase text-zinc-400">
              {profile.education}
            </p>
          )}

          <h2 className="font-sans font-semibold tracking-tight text-white text-[clamp(1.625rem,3vw,2.75rem)] leading-[1.12]">
            {profile.greeting}
          </h2>

          <p className="max-w-[60ch] font-sans text-[clamp(0.875rem,0.98vw,1.03125rem)] font-normal leading-[1.7] text-zinc-300">
            {profile.bio}
          </p>

          {/* Profile metadata tags */}
          <div className="flex flex-wrap gap-2 md:gap-2.5">
            {tags.map((tag) => (
              <div
                key={tag.label}
                className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-sans text-xs text-white md:px-3.5"
              >
                <span className="font-mono text-zinc-400">{tag.label}</span>
                <span className="font-medium text-white">{tag.value}</span>
              </div>
            ))}
          </div>

          {/* 极简纯排版探索按钮 */}
          <div className="pt-1">
            <button
              type="button"
              onClick={handleExplore}
              className="group inline-flex cursor-pointer items-center gap-2 py-1 font-sans text-sm tracking-widest text-zinc-300 transition-colors duration-300 hover:text-[#FF4D00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2E2E2E]"
            >
              <span>Continue to explore</span>
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
