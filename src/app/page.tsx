"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import FlightShowcase, { type PortfolioMode } from "@/components/FlightShowcase";
import PortfolioOverview from "@/components/PortfolioOverview";
import NavBar from "@/components/NavBar";

function parseModeFromQuery(raw: string | null): PortfolioMode {
  return raw === "overview" ? "overview" : "flight";
}

function PortfolioHome() {
  const searchParams = useSearchParams();
  const queryMode = parseModeFromQuery(searchParams.get("mode"));
  const queryFocus =
    searchParams.get("focus") || searchParams.get("anchor") || null;

  const [mode, setMode] = useState<PortfolioMode>(queryMode);
  const [focusWork, setFocusWork] = useState<string | null>(queryFocus);

  // 同步 Next <Link> 导航导致的 searchParams 变化（如 /?mode=overview 或 /?mode=flight&focus=...）
  useEffect(() => {
    setMode(queryMode);
    setFocusWork(queryFocus);
  }, [queryMode, queryFocus]);

  // 同步浏览器前进/后退（replaceState / popstate）
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const nextMode = parseModeFromQuery(params.get("mode"));
      const nextFocus = params.get("focus") || params.get("anchor") || null;
      setMode(nextMode);
      setFocusWork(nextFocus);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handleModeChange = useCallback(
    (nextMode: PortfolioMode) => {
      if (nextMode === mode) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      setMode(nextMode);
      setFocusWork(null);
      if (nextMode === "overview") {
        window.history.replaceState(null, "", "/?mode=overview");
      } else {
        window.history.replaceState(null, "", "/");
      }
      window.scrollTo({ top: 0, behavior: "auto" });
    },
    [mode],
  );

  const handleEnterFlight = useCallback((workSlug?: string) => {
    const target = workSlug?.trim() || null;
    setFocusWork(target);
    setMode("flight");

    if (target) {
      const params = new URLSearchParams();
      params.set("mode", "flight");
      params.set("focus", target);
      window.history.replaceState(null, "", `/?${params.toString()}`);
    } else {
      window.history.replaceState(null, "", "/");
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, []);

  // 严格条件挂载（绝不使用 display:none 隐藏 FlightShowcase），确保卸载时 GSAP pin-spacer 与 WebGL 彻底清理
  if (mode === "overview") {
    return (
      <>
        <NavBar mode="overview" onModeChange={handleModeChange} visible />
        <PortfolioOverview onEnterFlight={handleEnterFlight} />
      </>
    );
  }

  return (
    <FlightShowcase
      mode="flight"
      onModeChange={handleModeChange}
      focusWork={focusWork}
    />
  );
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <PortfolioHome />
    </Suspense>
  );
}
