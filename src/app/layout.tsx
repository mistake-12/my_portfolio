import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import "./globals.css";
import "./motion.css";
import NoiseTexture from "@/components/NoiseTexture";
import LoadingScreen from "@/components/LoadingScreen";
import RagChat from "@/components/RagChat";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2E2E2E",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      "https://my-portfolio-mistake-12s-projects.vercel.app"
  ),
  title: {
    default: "JONY MA. — Zihang Ma (马子航) | HCI, AI Systems & Industrial Design",
    template: "%s | JONY MA.",
  },
  description:
    "Zihang Ma (马子航) — HCI, AI Systems & Industrial Design Portfolio. SJTU Industrial Design, exploring dual-surface ergonomics across multi-agent AI systems, robotics interaction, embedded hardware, and industrial design.",
  keywords: [
    "Zihang Ma",
    "马子航",
    "JONY MA",
    "HCI",
    "AI Systems",
    "Industrial Design",
    "Interaction Design",
    "Portfolio",
    "SJTU",
  ],
  authors: [{ name: "Zihang Ma (马子航)" }],
  openGraph: {
    type: "website",
    locale: "zh_CN",
    alternateLocale: ["en_US"],
    siteName: "JONY MA. Portfolio",
    title: "JONY MA. — Zihang Ma (马子航) | HCI, AI Systems & Industrial Design",
    description:
      "HCI, AI Systems & Industrial Design portfolio of Zihang Ma (马子航) — multi-agent software, robotics interaction, embedded hardware, and physical-digital design systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: "JONY MA. — Zihang Ma (马子航) | HCI, AI Systems & Industrial Design",
    description:
      "HCI, AI Systems & Industrial Design portfolio of Zihang Ma (马子航).",
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='20' fill='%232E2E2E'/><text x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-weight='800' font-size='64' fill='%23FF4D00'>J</text></svg>",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="font-sans antialiased bg-[var(--surface-theater)] text-[var(--ink-on-dark-primary)]">
        <Suspense fallback={null}>
          <LoadingScreen />
        </Suspense>
        <NoiseTexture />
        {children}
        <RagChat />
      </body>
    </html>
  );
}
