import Link from "next/link";
import { ArrowLeft, LayoutGrid } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[100dvh] bg-[#FDF8ED] text-[#141416] selection:bg-[#FF4D00]/20 flex flex-col justify-between px-5 sm:px-8 lg:px-12 py-6 sm:py-8">
      {/* Top Architectural Bar */}
      <header className="max-w-[1280px] w-full mx-auto flex items-center justify-between pb-4 border-b border-[#141416]/10">
        <Link
          href="/"
          className="font-sans text-base sm:text-lg font-extrabold tracking-tight text-[#141416] hover:text-[#FF4D00] transition-colors"
        >
          JONY MA.
        </Link>
        <span className="font-mono text-xs tracking-wider text-[#71717A]">
          [ ERR_404 · OFF_COURSE ]
        </span>
      </header>

      {/* Center Editorial Notice */}
      <main className="max-w-[760px] w-full mx-auto py-12 sm:py-16">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-[#71717A]">
          <span
            className="w-2 h-2 rounded-full bg-[#FF4D00] shrink-0"
            aria-hidden="true"
          />
          <span>FLIGHT PATH INTERRUPTED · 航线偏离</span>
        </div>

        <p
          aria-hidden="true"
          className="mt-4 font-sans text-[clamp(4.5rem,14vw,9rem)] font-black leading-[0.9] tracking-[-0.04em] text-[#141416] select-none"
        >
          404
        </p>

        {/* Signature dashed-to-solid international orange flight line divider */}
        <svg
          viewBox="0 0 640 24"
          fill="none"
          aria-hidden="true"
          className="w-full max-w-[460px] h-6 mt-5 mb-6"
        >
          <path
            d="M2 14 C 120 2, 220 22, 340 12"
            stroke="#FF4D00"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M348 12 C 440 4, 530 20, 638 10"
            stroke="#d4d4d8"
            strokeWidth="1.8"
            strokeDasharray="8 8"
            strokeLinecap="round"
          />
          <circle cx="344" cy="12" r="3.5" fill="#FF4D00" />
        </svg>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141416]">
          未找到该页面或项目案例
        </h1>
        <p className="mt-3 text-sm sm:text-base leading-[1.75] text-[#52525B] max-w-[54ch]">
          你访问的地址可能已更新、迁移，或不在当前公开作品集目录中。可以直接前往作品全览浏览全部精选案例，或返回主页进入漫游模式。
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/?mode=overview"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#141416] text-[#FDF8ED] hover:bg-[#FF4D00] text-xs sm:text-sm font-mono font-medium transition-colors"
          >
            <LayoutGrid size={15} aria-hidden="true" />
            <span>作品全览 · Overview</span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#141416]/20 bg-[#FFFDF8] text-[#141416] hover:border-[#FF4D00] hover:text-[#D93E00] text-xs sm:text-sm font-mono font-medium transition-colors"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>返回主页</span>
          </Link>
        </div>
      </main>

      {/* Bottom Stamp */}
      <footer className="max-w-[1280px] w-full mx-auto pt-4 border-t border-[#141416]/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#71717A]">
        <span>ZIHANG MA · 马子航 · SJTU</span>
        <Link
          href="/works"
          className="text-[#D93E00] hover:underline"
        >
          /works 全部目录索引 →
        </Link>
      </footer>
    </div>
  );
}
