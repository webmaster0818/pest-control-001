import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Breadcrumb from "@/app/components/Breadcrumb";
import { agents, getAgent, hasSourcedReviews } from "../agentsData";
import RelatedLinkList from "@/app/components/RelatedLinkList";
import { brandAreas } from "@/app/data/brandAreas";
import { AffBanner, AffText, hasAff } from "@/app/components/AffLink";
import { pausedAff } from "@/app/data/affiliateCodes";
import CompanyVisual from "@/app/components/CompanyVisual";
import { DEFAULT_OG_IMAGE } from "@/app/lib/og";

const SITE = "https://gaichu-pro.com";
const UPDATED = "2026-06-10";
const jpDate = (d: string) => { const [y, m, dd] = d.split("-").map(Number); return `${y}年${m}月${dd}日`; };

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return agents.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getAgent(slug);
  if (!a) return {};
  const url = `${SITE}/agents/${slug}`; // 末尾スラッシュ付きは本番で308になるため無しで自己参照
  return {
    title: { absolute: a.metaTitle },
    description: a.metaDesc,
    alternates: { canonical: url },
    // 提携業者（ASP コードあり）の a.image は出どころ不明の画像のため使わない（2026-10-28 okina 承認）。サイト既定の OG 画像にする
    openGraph: { title: a.metaTitle, description: a.metaDesc, url, type: "article", images: [hasAff(a.slug) ? DEFAULT_OG_IMAGE : a.image] },
  };
}

export default async function AgentPage({ params }: Props) {
  const { slug } = await params;
  const a = getAgent(slug);
  if (!a) {
    return <div className="max-w-4xl mx-auto px-4 py-20 text-center">該当する業者の情報はありません。</div>;
  }

  const rv = hasSourcedReviews(a) || !!a.keepReviewWording;
  const rvTitle = rv && !a.noReviewWording; // title 相当の見出し（h1・パンくず・headline）に「口コミ・評判」を出すか
  const toc: [string, string][] = [
    ["about", `${a.name}の概要`],
    ["taiou", "対応している害獣・害虫の種類"],
    ["price", `${a.name}の料金体系と相場`],
    ...(a.flow && a.flow.length > 0 ? ([["flow", `${a.name}の依頼の流れ`]] as [string, string][]) : []),
    ["reviews", rv ? "利用者の口コミ・評判" : "口コミの掲載について"],
    ["merit", "メリットとデメリット"],
    ["recommend", `${a.name}の利用が適している方`],
    ["compare", "他社と比較する際の確認項目"],
    ["faq", "よくある質問"],
    ["summary", "まとめ"],
  ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: rvTitle ? `${a.name}の口コミ・評判・料金` : `${a.name}の料金・サービス内容`,
    description: a.metaDesc,
    image: hasAff(a.slug) ? `${SITE}${DEFAULT_OG_IMAGE.url}` : `${SITE}${a.image}`,
    datePublished: `${a.updated ?? UPDATED}T00:00:00+09:00`,
    dateModified: `${a.updated ?? UPDATED}T00:00:00+09:00`,
    author: { "@type": "Organization", name: "害虫・害獣駆除プロ比較ナビ編集部", url: SITE },
    publisher: { "@type": "Organization", name: "害虫・害獣駆除プロ比較ナビ", url: SITE },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE}/agents/${slug}` },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: a.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <Breadcrumb
        items={[
          { label: "害虫・害獣駆除プロ比較ナビ", href: "/" },
          { label: "駆除業者", href: "/agents" },
          { label: rvTitle ? `${a.name}の口コミ・評判` : a.name },
        ]}
      />

      <article className="bg-white">
        <header className="ph" data-no-reveal>
          <div className="ph-inner ph-grid">
            <div className="ph-copy">
              <p className="eyebrow">{rvTitle ? "害獣・害虫駆除業者の口コミ・評判" : "害獣・害虫駆除業者の調査"}</p>
              <h1 className="ph-title">
                {rvTitle ? `${a.h1Name ?? a.name}の口コミ・評判` : `${a.h1Name ?? a.name}の料金・サービス内容`}
                <br className="hidden md:block" />
                <span className="ph-title-sub">{rvTitle ? "料金・サービス内容・メリットとデメリット" : "対応範囲・保証・メリットとデメリット"}</span>
              </h1>
              <p className="ph-lead">{a.heroLead}</p>
              <div className="ph-badges">
                {a.badges.map((b) => (
                  <span key={b} className="ph-badge">{b}</span>
                ))}
              </div>
            </div>
            <aside className="ph-side">
              {hasAff(a.slug, true) ? (
                <div className="ph-cta">
                  <AffBanner slug={a.slug} onAgentPage />
                  <AffText slug={a.slug} onAgentPage variant="button" label={`${a.name}の公式サイトで無料見積もり`} />
                  <p className="ph-pr">※本ページはプロモーションを含みます</p>
                </div>
              ) : (
                <CompanyVisual id={a.image} name={a.name} size="wide" />
              )}
            </aside>
          </div>
        </header>

        <div className="mx-auto max-w-4xl px-4 py-8 md:py-12">
          <p className="meta-line">最終更新日：{jpDate(a.updated ?? UPDATED)}　／　害虫・害獣駆除プロ比較ナビ編集部</p>

          {pausedAff[a.slug] && (
            <p className="mb-8 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-bold leading-relaxed text-slate-800">
              {pausedAff[a.slug].notice}
            </p>
          )}

          <nav aria-label="目次" className="toc">
            <p className="toc-title">目次</p>
            <ol className="toc-list">
              {toc.map(([id, label], i) => (
                <li key={id}>
                  <a href={`#${id}`}>
                    <span className="toc-no">{String(i + 1).padStart(2, "0")}</span>{label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <section id="about" className="scroll-mt-20 mb-14">
            <h2 className="h2-sec">{a.name}の概要</h2>
            {a.about.map((p, i) => (
              <p key={i} className="text-slate-700 leading-loose mb-4">{p}</p>
            ))}
            <div className="mt-6 overflow-x-auto">
              <table className="table w-full border border-slate-200">
                <tbody>
                  {a.infoTable.map((r, i) => (
                    <tr key={i} className={i < a.infoTable.length - 1 ? "border-b border-slate-200" : ""}>
                      <th className="bg-slate-50 text-slate-600 w-44">{r.k}</th>
                      <td>{r.v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="taiou" className="scroll-mt-20 mb-14">
            <h2 className="h2-sec">対応している害獣・害虫の種類</h2>
            {a.serviceTags ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {a.serviceTags.map((s) => (
                  <div key={s} className="rounded-xl border border-slate-200 p-4 text-center font-medium text-slate-700">{s}</div>
                ))}
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4">
                {a.servicesAnimals && (
                  <div className="rounded-xl border border-slate-200 p-5">
                    <h3 className="font-bold text-slate-800 mb-2">対応する主な害獣</h3>
                    <p className="text-slate-700 text-sm leading-relaxed">{a.servicesAnimals}</p>
                  </div>
                )}
                {a.servicesPests && (
                  <div className="rounded-xl border border-slate-200 p-5">
                    <h3 className="font-bold text-slate-800 mb-2">対応する主な害虫</h3>
                    <p className="text-slate-700 text-sm leading-relaxed">{a.servicesPests}</p>
                  </div>
                )}
              </div>
            )}
          </section>

          <section id="price" className="scroll-mt-20 mb-14" data-no-reveal>
            <h2 className="h2-sec">{a.name}の料金体系と相場</h2>
            <div className="overflow-x-auto">
              <table className="table w-full border border-slate-200">
                <thead><tr className="bg-slate-100 text-slate-700"><th>項目</th><th>料金の目安</th><th>備考</th></tr></thead>
                <tbody>
                  {a.priceRows.map((r, i) => (
                    <tr key={i} className={i < a.priceRows.length - 1 ? "border-b border-slate-200" : ""}>
                      <td className="font-medium">{r.item}</td>
                      <td className="font-bold text-amber-700">{r.price}</td>
                      <td className="text-sm text-slate-600">{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-500 mt-3">{a.priceNote ?? "※ 料金は変動する場合があります。正確な金額は無料の現地調査・見積もりでご確認ください。"}</p>
            {hasAff(a.slug, true) && (
              <p className="text-sm text-slate-700 mt-3">
                最新の料金・受付状況は公式サイトでご確認ください：<AffText slug={a.slug} onAgentPage label={`${a.name}の公式サイト`} />
              </p>
            )}
          </section>

          {a.flow && a.flow.length > 0 && (
            <section id="flow" className="scroll-mt-20 mb-14">
              <h2 className="h2-sec">{a.name}の依頼の流れ</h2>
              <ol className="space-y-3">
                {a.flow.map((f, i) => (
                  <li key={i} className="rounded-xl border border-slate-200 p-4">
                    <p className="font-bold text-slate-800 mb-1">{i + 1}. {f.step}</p>
                    <p className="text-slate-700 text-sm leading-relaxed">{f.body}</p>
                  </li>
                ))}
              </ol>
              {a.flowNote && <p className="text-sm text-slate-500 mt-3">{a.flowNote}</p>}
            </section>
          )}

          <section id="reviews" className="scroll-mt-20 mb-14">
            <h2 className="h2-sec">{rv ? "利用者の口コミ・評判" : "口コミの掲載について"}</h2>
            <div className="rv-summary">
              {a.satisfaction && (
                <div className="text-center">
                  <p className="text-4xl font-bold text-amber-700">{a.satisfaction}<span className="text-xl text-slate-500">/5</span></p>
                  <p className="text-xs text-slate-500 mt-1">利用者満足度の目安</p>
                </div>
              )}
              <p className="text-slate-700 text-sm leading-relaxed flex-1">{a.reviewsSummary}</p>
            </div>
            {a.goodReviews.length > 0 && (<>
            <h3 className="font-bold text-lg text-slate-800 mb-3">良い口コミ</h3>
            <div className="space-y-4 mb-8">
              {a.goodReviews.map((r, i) => (
                <div key={i} className="rounded-xl border border-slate-200 p-5">
                  <p className="font-bold text-slate-800 mb-1">{r.title}</p>
                  <p className="text-slate-700 text-sm leading-relaxed mb-2 whitespace-pre-line">{r.body}</p>
                  <p className="text-xs text-slate-400">
                    {r.url ? <a href={r.url} target="_blank" rel="nofollow noopener" className="underline">{r.meta}</a> : r.meta}
                  </p>
                </div>
              ))}
            </div>
            </>)}
            {a.badReviews.length > 0 && (<>
            <h3 className="font-bold text-lg text-slate-800 mb-3">気になる口コミ・注意点</h3>
            <div className="space-y-4">
              {a.badReviews.map((r, i) => (
                <div key={i} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <p className="font-bold text-slate-800 mb-1">{r.title}</p>
                  <p className="text-slate-700 text-sm leading-relaxed mb-2 whitespace-pre-line">{r.body}</p>
                  <p className="text-xs text-slate-400">
                    {r.url ? <a href={r.url} target="_blank" rel="nofollow noopener" className="underline">{r.meta}</a> : r.meta}
                  </p>
                </div>
              ))}
            </div>
            </>)}
            {a.goodReviews.length + a.badReviews.length > 0 && <p className="text-xs text-slate-500 mt-4">{a.reviewsNote ?? "※ 口コミは、各口コミの下に記載した出典（公式サイトに掲載された利用者の声、第三者サイトの口コミ・アンケートなど）から、口コミごとに引用または要約したものです。「」で囲んだ部分は原文のままです。出典の確認日は各口コミに記載しています。感じ方には個人差があります。"}</p>}
          </section>

          <section id="merit" className="scroll-mt-20 mb-14">
            <h2 className="h2-sec">メリットとデメリット</h2>
            <div className="grid md:grid-cols-2 gap-5">
              <div className="pm-box pm-good">
                <h3 className="pm-title">メリット</h3>
                <ul className="space-y-2 text-sm text-slate-700">{a.merits.map((m, i) => <li key={i}>{m}</li>)}</ul>
              </div>
              <div className="pm-box pm-bad">
                <h3 className="pm-title">デメリット・注意点</h3>
                <ul className="space-y-2 text-sm text-slate-700">{a.demerits.map((m, i) => <li key={i}>{m}</li>)}</ul>
              </div>
            </div>
          </section>

          <section id="recommend" className="scroll-mt-20 mb-14">
            <h2 className="h2-sec">{a.name}の利用が適している方</h2>
            <div className="rec-box">
              <Image src="/images/hero-animal-new.jpg" alt="天井裏に侵入する害獣のイメージ" width={1200} height={480} className="w-full h-48 md:h-56 object-cover" />
              <div className="p-6">
                <ul className="space-y-3 text-slate-700">
                  {a.recommend.map((r, i) => (
                    <li key={i} className="flex gap-3"><span className="text-amber-600 font-bold">●</span>{r}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section id="compare" className="scroll-mt-20 mb-14">
            <h2 className="h2-sec">他社と比較する際の確認項目</h2>
            {a.compareTable && (
              <div className="mb-8">
                <h3 className="font-bold text-lg text-slate-800 mb-3">{a.compareTable.caption}</h3>
                <div className="overflow-x-auto">
                  <table className="table w-full min-w-[640px] border border-slate-200">
                    <thead><tr className="bg-slate-100 text-slate-700">{a.compareTable.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
                    <tbody>
                      {a.compareTable.rows.map((r) => (
                        <tr key={r[0]} className="border-b border-slate-200">
                          {r.map((c, i) => (i === 0 ? <th key={i} className="bg-slate-50 text-slate-600">{c}</th> : <td key={i} className="text-sm">{c}</td>))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-sm text-slate-500 mt-3">{a.compareTable.note}</p>
                <p className="text-sm mt-2">
                  {a.compareTable.links.map((l) => <Link key={l.href} href={l.href} className="text-amber-700 underline mr-4">{l.label}</Link>)}
                </p>
              </div>
            )}
            <p className="text-slate-700 leading-loose mb-4">駆除業者を選ぶ際は、料金の安さだけでなく、保証や施工体制を含めて総合的に比較することが大切です。{a.name}を他社と比べる際は、次の点を確認すると判断しやすくなります。</p>
            <ol className="space-y-3 text-slate-700">
              {a.comparePoints.map((c, i) => (
                <li key={i} className="flex gap-3"><span className="font-bold text-amber-600">{i + 1}.</span>{c}</li>
              ))}
            </ol>
            <p className="text-slate-700 leading-loose mt-4">
              料金や対応は地域・被害状況で変わるため、{a.name}を含めて
              <Link href="/" className="text-amber-700 underline">複数の駆除業者を比較</Link>
              し、無料見積もりを取ったうえで選ぶことをおすすめします。
            </p>
          </section>

          <section id="faq" className="scroll-mt-20 mb-14">
            <h2 className="h2-sec">よくある質問</h2>
            <div className="space-y-3">
              {a.faqs.map((f, i) => (
                <div key={i} className="collapse collapse-arrow border border-slate-200 rounded-xl bg-white">
                  <input type="checkbox" defaultChecked={i === 0} />
                  <div className="collapse-title font-bold text-slate-800">{f.q}</div>
                  <div className="collapse-content"><p className="text-slate-700 text-sm leading-relaxed">{f.a}</p></div>
                </div>
              ))}
            </div>
          </section>

          <section id="summary" className="scroll-mt-20" data-no-reveal>
            <h2 className="h2-sec">まとめ</h2>
            {a.summary.map((p, i) => (
              <p key={i} className="text-slate-700 leading-loose mb-4">{p}</p>
            ))}
            <div className="end-cta">
              <p className="font-bold text-lg mb-2">害獣・害虫の被害でお困りの方へ</p>
              <p className="text-slate-300 text-sm mb-4">地域・被害状況に合った駆除業者を比較し、無料見積もりの依頼にお役立てください。</p>
              {hasAff(a.slug, true) ? (
                <div className="flex flex-col items-center gap-3">
                  <AffBanner slug={a.slug} onAgentPage />
                  <AffText slug={a.slug} onAgentPage variant="button" label={`${a.name}の公式サイトで無料見積もり`} />
                  <Link href="/" className="text-slate-300 text-sm underline">他の駆除業者とも比較する</Link>
                  <p className="text-xs text-slate-400">※本ページはプロモーションを含みます</p>
                </div>
              ) : (
                <Link href="/" className="btn bg-amber-500 hover:bg-amber-600 border-0 text-white btn-arrow">駆除業者を比較して探す</Link>
              )}
            </div>
            {a.sources && a.sources.length > 0 && (
              <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="font-bold text-slate-800 mb-2 text-sm">本ページの確認先（{jpDate(a.updated ?? UPDATED)}確認）</p>
                <ul className="space-y-1 text-xs text-slate-600">
                  {a.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="nofollow noopener" className="underline break-all">{s.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {a.relatedLinks && a.relatedLinks.length > 0 && (
              <RelatedLinkList title="あわせて確認したいページ" links={a.relatedLinks} />
            )}
            <RelatedLinkList
              title={`${a.name}のエリア別ページ（拠点・対応市区町村・受付時間）`}
              links={brandAreas
                .filter((b) => b.brandSlug === a.slug)
                .map((b) => ({ href: `/agents/${b.brandSlug}/${b.areaSlug}`, label: b.areaName }))}
            />
          </section>
        </div>
      </article>
    </>
  );
}
