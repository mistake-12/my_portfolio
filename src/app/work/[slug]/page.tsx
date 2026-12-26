import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllStaticSlugs,
  getWorkBySlug,
  getAdjacentWorks,
} from "@/data/works";
import { getDisciplineById } from "@/data/disciplines";
import ProjectDetailView from "@/components/ProjectDetailView";

export const dynamicParams = false;

export function generateStaticParams(): Array<{ slug: string }> {
  return getAllStaticSlugs().map((slug) => ({ slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = getWorkBySlug(slug);

  if (!work) {
    return {
      title: "未找到项目",
      description: "请求的作品案例不存在或已迁移。",
    };
  }

  const discipline = getDisciplineById(work.disciplineId);
  const ogImageUrl =
    work.media.hero.kind === "video"
      ? work.media.hero.posterUrl
      : work.media.hero.url;

  return {
    title: `${work.title.zh} — ${work.categoryLabel.zh}`,
    description: work.tagline.zh,
    keywords: [
      work.title.zh,
      ...(work.title.en ? [work.title.en] : []),
      ...work.tags,
      discipline.title.zh,
      "Zihang Ma",
      "马子航",
    ],
    openGraph: {
      type: "article",
      title: `${work.title.zh} | JONY MA.`,
      description: work.tagline.zh,
      ...(ogImageUrl
        ? {
            images: [
              {
                url: ogImageUrl,
                alt: work.media.hero.alt.zh,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${work.title.zh} | JONY MA.`,
      description: work.tagline.zh,
      ...(ogImageUrl ? { images: [ogImageUrl] } : {}),
    },
  };
}

export default async function WorkDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);

  if (!work) {
    notFound();
  }

  const discipline = getDisciplineById(work.disciplineId);
  const { prev, next } = getAdjacentWorks(work.slug);

  return (
    <Suspense fallback={null}>
      <ProjectDetailView
        work={work}
        discipline={discipline}
        prevWork={prev}
        nextWork={next}
      />
    </Suspense>
  );
}
