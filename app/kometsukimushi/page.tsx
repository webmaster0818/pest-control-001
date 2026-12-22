import type { Metadata } from "next";
import GuideArticleView from "@/app/components/GuideArticleView";
import { getPestHub } from "@/app/data/pestHubs";
import { DEFAULT_OG_IMAGE } from "@/app/lib/og";

const g = getPestHub("kometsukimushi");
const url = `https://gaichu-pro.com/${g.slug}`;

export const metadata: Metadata = {
  title: { absolute: `${g.metaTitle}｜害虫・害獣駆除プロ比較ナビ` },
  description: g.metaDescription,
  alternates: { canonical: url },
  openGraph: { title: g.metaTitle, description: g.metaDescription, url, type: "article", images: [DEFAULT_OG_IMAGE] },
};

export default function KometsukimushiPage() {
  return (
    <GuideArticleView
      g={g}
      crumbs={[
        { label: "害虫・害獣駆除プロ比較ナビ", href: "/" },
        { label: g.parent.label, href: g.parent.href },
        { label: g.h1 },
      ]}
      sourceNote="次の県立博物館・県・北海道の振興局・町の公式ページと資料"
    />
  );
}
