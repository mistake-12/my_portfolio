import type { Metadata } from "next";
import { Suspense } from "react";
import NavBar from "@/components/NavBar";
import PortfolioOverview from "@/components/PortfolioOverview";

export const metadata: Metadata = {
  title: "作品全览 · Portfolio Index",
  description:
    "马子航（Zihang Ma / JONY MA.）全部 16 项 HCI、AI 系统、工业硬件、软件全栈、产业实习与建筑跨界作品索引——支持画册全览（Sheet）与目录索引（Ledger）双视图快速浏览。",
  openGraph: {
    title: "作品全览 · Portfolio Index | JONY MA.",
    description:
      "全部 16 项 HCI、AI 系统、工业硬件、软件全栈与产业实习作品全览索引。",
  },
};

export default function WorksOverviewPage() {
  return (
    <>
      <NavBar mode="overview" visible />
      <Suspense fallback={null}>
        <PortfolioOverview />
      </Suspense>
    </>
  );
}
