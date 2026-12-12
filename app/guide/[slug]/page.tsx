import type { Metadata } from "next";
import GuideArticleView from "@/app/components/GuideArticleView";
import { guideArticles, getGuideArticle } from "@/app/data/guideArticles";
import { DEFAULT_OG_IMAGE } from "@/app/lib/og";

// データ駆動テンプレート。app/data/guideArticles.ts に1件足すと /guide/{slug} が1ページ生成される。

const SITE = "https://gaichu-pro.com";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guideArticles.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuideArticle(slug);
  if (!g) return {};
  const url = `${SITE}/guide/${g.slug}`;
  return {
    title: { absolute: `${g.metaTitle}｜害虫・害獣駆除プロ比較ナビ` },
    description: g.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: g.metaTitle, description: g.metaDescription, url, type: "article", images: [DEFAULT_OG_IMAGE] },
  };
}

export default async function GuideArticlePage({ params }: Props) {
  const { slug } = await params;
  const g = getGuideArticle(slug);
  if (!g) {
    return <div className="max-w-4xl mx-auto px-4 py-20 text-center">該当するページの情報はありません。</div>;
  }
  return (
    <GuideArticleView
      g={g}
      crumbs={[
        { label: "害虫・害獣駆除プロ比較ナビ", href: "/" },
        { label: g.parent.label, href: g.parent.href },
        { label: g.h1 },
      ]}
      moreLinks={guideArticles
        .filter((x) => x.slug !== g.slug && !g.related.some((r) => r.href === `/guide/${x.slug}`))
        .map((x) => ({ href: `/guide/${x.slug}`, label: x.h1 }))}
    />
  );
}
