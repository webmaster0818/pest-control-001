import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Breadcrumb from "@/app/components/Breadcrumb";
import RelatedLinkList from "@/app/components/RelatedLinkList";
import { pestAreas } from "@/app/data/pestAreas";
import { DEFAULT_OG_IMAGE } from "@/app/lib/og";
import { AffBanner, AffText } from "@/app/components/AffLink";

import CompanyVisual from "@/app/components/CompanyVisual";
import EstimatorSection from "@/app/components/EstimatorSection";
export const metadata: Metadata = {
  alternates: { canonical: "/shiroari" },
  title: "シロアリ駆除の基礎知識 | 料金相場・業者の選び方",
  description: "シロアリ駆除の料金相場、業者の選び方、駆除方法をご説明します。バリア工法とベイト工法の違い、見積もり時のチェックポイントをわかりやすく紹介します。",
  openGraph: {
    title: "シロアリ駆除業者比較 | 料金相場・主要業者",
    description: "シロアリ駆除業者を、料金・サービス内容の観点から比較しています。",
    url: "https://gaichu-pro.com/shiroari",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function ShiroariPage() {
  const methods = [
    {
      name: "バリア工法",
      description: "薬剤を土壌や木部に散布してシロアリの侵入を防ぐ従来型の工法",
      pros: ["即効性が高い", "広範囲に対応可能"],
      cons: ["定期的な再処理が必要", "薬剤の臭いが気になる場合がある"],
    },
    {
      name: "ベイト工法",
      description: "毒餌を設置してシロアリの巣ごと駆除する工法",
      pros: ["巣ごと根絶できる", "薬剤散布不要で安全", "環境にやさしい"],
      cons: ["効果が出るまで時間がかかる"],
    },
  ];

  // 各社の公式の料金ページの表示（確認日は表の下の出典に記載）
  const priceTable = [
    { name: "駆除ザウルス", href: "/agents/kujo-zaurus", target: "1㎡あたり", price: "1,980円〜" },
    { name: "シロアリ110番", href: "/agents/shiroari-110ban", target: "1㎡あたり（66㎡以下は一律88,000円）", price: "1,320円" },
    { name: "ミヤコ消毒", href: "/agents/miyako", target: "10〜29坪（1坪あたり）", price: "7,150円〜" },
    { name: "ミヤコ消毒", href: "/agents/miyako", target: "30〜39坪（1坪あたり）", price: "6,600円〜" },
    { name: "ミヤコ消毒", href: "/agents/miyako", target: "40坪以上（1坪あたり）", price: "6,050円〜" },
    { name: "大洋防疫研究所", href: "/agents/taiyo", target: "ヤマトシロアリの駆除・10坪（33㎡）", price: "88,000円〜（1坪増すごとに8,800円〜）" },
    { name: "大洋防疫研究所", href: "/agents/taiyo", target: "イエシロアリの駆除・10坪（33㎡）", price: "176,000円〜（1坪増すごとに17,600円〜）" },
    { name: "アサンテ", href: "/agents/asante", target: "築15年以下など5つの条件を満たす住宅の防除プラン・1階部分30㎡まで", price: "60,500円〜" },
  ];

  const checklist = [
    "日本しろあり対策協会に加盟しているか",
    "5年以上の保証があるか",
    "見積もりは無料か・詳細な内訳があるか",
    "施工実績が豊富か（写真付きで確認）",
    "アフターフォロー体制は整っているか",
  ];

  const faqs = [
    {
      q: "シロアリ駆除の費用はどのくらいかかりますか？",
      a: "公式サイトの表示では、駆除ザウルスが1㎡あたり1,980円から、シロアリ110番が1㎡あたり1,320円（66㎡以下は一律88,000円）、大洋防疫研究所がヤマトシロアリの駆除で10坪88,000円からです（いずれも税込）。施工する面積、シロアリの種類、被害の状況で総額が変わるため、現地調査のあとの見積もりで確認してください。",
    },
    {
      q: "シロアリ駆除の効果はどのくらい持続しますか？",
      a: "バリア工法の場合は約5年、ベイト工法の場合は継続的な監視により長期的な効果が期待できます。多くの業者が5年保証を提供しています。",
    },
    {
      q: "シロアリ駆除は自分でできますか？",
      a: "市販の薬剤を使った応急処置は可能ですが、完全な駆除には専門知識と技術が必要です。特に建物の構造部分への被害がある場合は、必ず専門業者に依頼してください。",
    },
    {
      q: "シロアリ駆除に適した時期はありますか？",
      a: "シロアリは一年中活動しますが、活動が活発になる4月〜6月が発見しやすい時期です。ただし、被害を発見したらすぐに対処することをおすすめします。",
    },
  ];

  const areas = [
    { name: "東京", href: "/area/tokyo" },
    { name: "大阪", href: "/area/osaka" },
    { name: "名古屋", href: "/area/nagoya" },
  ];

  return (
    <div className="min-h-screen bg-base-200">
      {/* パンくずリスト */}
      <Breadcrumb items={[
        { label: "害虫・害獣駆除プロ比較ナビ", href: "/" },
        { label: "シロアリ" }
      ]} />

      {/* ヒーローセクション */}
      <section className="hero min-h-[50vh] bg-gradient-to-r from-amber-600 to-amber-800 text-white relative overflow-hidden">
        <Image
          src="/images/hero-pest-new.jpg"
          alt="シロアリ駆除の専門業者"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/30 z-0"></div>
        <div className="hero-content text-center relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              シロアリ駆除の基礎知識と業者比較
            </h1>
            <p className="text-xl mb-8">
              料金相場から業者の選び方まで、シロアリ駆除に関する情報をご説明します
            </p>
            <Link href="/price" className="btn btn-lg btn-neutral">
              料金相場を詳しく見る
            </Link>
          </div>
        </div>
      </section>

      {/* 見積機能（依頼内容を選んだ状態で開始・okina 2026-11-11 承認） */}
      <EstimatorSection pest="shiroari" />

      {/* キャッチコピー */}
      <section className="py-8 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            シロアリ駆除の基礎知識 | 料金相場・業者の選び方 - 害虫駆除の基礎知識
          </h2>
          <p className="text-lg text-gray-700">
            シロアリ駆除の基礎知識 | 料金相場・業者の選び方 - 害虫の特徴・被害状況から駆除方法まで、対処法をご説明します
          </p>
        </div>
      </section>

      {/* おすすめ業者比較 */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="heading-primary text-center">シロアリ駆除業者の比較</h2>
          <div className="overflow-x-auto">
            <table className="table w-full bg-white text-black border border-gray-300">
              <thead>
                <tr>
                  <th className="bg-gray-800 text-white border border-gray-300">項目</th>
                  <th className="text-center">
                    <div className="flex flex-col items-center gap-2">
                      <span className="rank rank-1">1</span>
                      <CompanyVisual id="/images/companies/protec.png" name="害獣プロテック" size="thumb" />
                      <strong className="text-black">害獣プロテック</strong>
                      <AffText slug="protec" variant="small" label="公式サイト" />
                    </div>
                  </th>
                  <th className="text-center">
                    <div className="flex flex-col items-center gap-2">
                      <span className="rank rank-2">2</span>
                      <CompanyVisual id="/images/companies/kujyo-zaurus.png" name="駆除ザウルス" size="thumb" />
                      <strong className="text-black">駆除ザウルス</strong>
                    </div>
                  </th>
                  <th className="text-center">
                    <div className="flex flex-col items-center gap-2">
                      <span className="rank rank-3">3</span>
                      <CompanyVisual id="name-only" name="街角害虫駆除相談所" size="thumb" />
                      <strong className="text-lg font-bold text-gray-900">街角害虫駆除相談所</strong>
                    </div>
                  </th>
                  <th className="text-center">
                    <div className="flex flex-col items-center gap-2">
                      <span className="rank">4</span>
                      <CompanyVisual id="/images/companies/sankyo.png" name="サンキョークリーンサービス" size="thumb" />
                      <strong className="text-lg font-bold text-gray-900">サンキョークリーンサービス</strong>
                    </div>
                  </th>
                  <th className="text-center">
                    <div className="flex flex-col items-center gap-2">
                      <span className="rank">5</span>
                      <CompanyVisual id="name-only" name="キャッツ" size="thumb" />
                      <strong className="text-lg font-bold text-gray-900">キャッツ</strong>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th className="bg-gray-800 text-white border border-gray-300">対応エリア</th>
                  <td className="text-center">◎ 全国対応</td>
                  <td className="text-center">○ 全国（北海道・沖縄県・一部地域を除く）</td>
                  <td className="text-center">◎ 全国対応</td>
                  <td className="text-center">○ 関東6県</td>
                  <td className="text-center">◎ 全国対応</td>
                </tr>
                <tr>
                  <th className="bg-gray-800 text-white border border-gray-300">電話受付時間</th>
                  <td className="text-center">24時間365日</td>
                  <td className="text-center">24時間365日</td>
                  <td className="text-center">6:00〜20:00</td>
                  <td className="text-center">8:00〜20:00</td>
                  <td className="text-center">9:00〜18:00（365日）</td>
                </tr>
                <tr>
                  <th className="bg-gray-800 text-white border border-gray-300">対応害虫・害獣</th>
                  <td className="text-center">害獣・害虫全般</td>
                  <td className="text-center">害獣・害虫全般</td>
                  <td className="text-center">害虫全般</td>
                  <td className="text-center">シロアリ専門</td>
                  <td className="text-center">シロアリ専門</td>
                </tr>
                <tr>
                  <th className="bg-gray-800 text-white border border-gray-300">無料診断</th>
                  <td className="text-center">◎ 無料</td>
                  <td className="text-center">◎ 無料</td>
                  <td className="text-center">◎ 無料</td>
                  <td className="text-center">◎ 無料</td>
                  <td className="text-center">◎ 無料</td>
                </tr>
                <tr>
                  <th className="bg-gray-800 text-white border border-gray-300">キャンセル</th>
                  <td className="text-center">△ 記載なし</td>
                  <td className="text-center">○ 可能</td>
                  <td className="text-center">○ 可能</td>
                  <td className="text-center">△ 記載なし</td>
                  <td className="text-center">△ 記載なし</td>
                </tr>
                <tr>
                  <th className="bg-gray-800 text-white border border-gray-300">公式サイト</th>
                  <td className="text-center">
                    <a href="#" className="btn btn-primary btn-sm">公式サイトへ →</a>
                  </td>
                  <td className="text-center">
                    <a href="#" className="btn btn-primary btn-sm">公式サイトへ →</a>
                  </td>
                  <td className="text-center">
                    <a href="#" className="btn btn-primary btn-sm">公式サイトへ →</a>
                  </td>
                  <td className="text-center">
                    <a href="#" className="btn btn-primary btn-sm">公式サイトへ →</a>
                  </td>
                  <td className="text-center">
                    <a href="#" className="btn btn-primary btn-sm">公式サイトへ →</a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* おすすめ業者詳細 */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="heading-primary text-center mb-12">シロアリ駆除業者の詳細</h2>

          {/* 害獣プロテック */}
          <div className="mb-16 bg-white shadow-lg rounded-lg p-8 company-detail">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="rank rank-1">1</span>
                <h3 className="text-2xl font-bold text-black">害獣プロテック（シロアリ駆除）</h3>
              </div>
              <CompanyVisual id="/images/companies/protec.png" name="害獣プロテック" size="wide" />
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">害獣プロテックの特徴</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-900">
                <li>「コールセンターでの相談→調査見積り→駆除作業」まで自社スタッフがワンストップで担当</li>
                <li>20年以上続くリフォーム会社が母体のため、住宅の構造を踏まえた施工を行う</li>
                <li>弊社施工箇所が破損した場合、保証期間内であれば無償対応ですぐに駆けつけ</li>
              </ul>
            </div>

            <div className="text-center mb-6">
              <AffBanner slug="protec" />
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">◆害獣プロテックの基本情報</h4>
              <div className="overflow-x-auto">
                <table className="table w-full bg-white text-black border border-gray-300">
                  <tbody>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応エリア</th>
                      <td>全国対応</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">電話受付時間</th>
                      <td>24時間365日・通話無料</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応可能な害獣・害虫</th>
                      <td>ネズミ・イタチ・ハクビシン・アライグマ・コウモリ・害鳥・ムササビ・アナグマ・シロアリ・ハチ・その他害獣害虫全般</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">保証期間</th>
                      <td>最長10年間</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">無料診断の有無</th>
                      <td>相談・調査・見積もりは無料</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">支払い方法</th>
                      <td>現金払い・銀行振込・クレジットカード</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-black">◆害獣プロテックの口コミ</h4>
                <a href="https://www.google.com/search?q=害獣プロテック+口コミ" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
                  Google口コミを見る →
                </a>
              </div>
              <div className="space-y-4">
                <div className="border-2 border-base-200 p-4 rounded-lg bg-base-50">
                  <p className="text-sm text-gray-900">実際の口コミは上記「Google口コミを見る」から最新の評価をご確認ください。当サイトでは出典が確認できない個人の体験談は掲載していません。</p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <AffText slug="protec" variant="button" label="害獣プロテックの公式サイトで無料相談" />
            </div>
          </div>

          {/* 駆除ザウルス */}
          <div className="mb-16 bg-white shadow-lg rounded-lg p-8 company-detail">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="rank rank-2">2</span>
                <h3 className="text-2xl font-bold text-black">駆除ザウルス（シロアリ駆除）</h3>
              </div>
              <CompanyVisual id="/images/companies/kujyo-zaurus.png" name="駆除ザウルス" size="wide" />
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">駆除ザウルスの特徴</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-900">
                <li>創業21年・累計相談件数4万件以上（公式サイトの表記、2026年12月25日確認）</li>
                <li>自治体・施設・企業向けに専門講習を提供</li>
                <li>国家資格を含む様々な資格を持つ専門家が多数在籍</li>
              </ul>
            </div>

            <div className="text-center mb-6">
              <a href="#" className="btn btn-primary btn-lg">
                相談・調査・見積もりは無料<br />
                無料相談はこちら
              </a>
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">◆駆除ザウルスの基本情報</h4>
              <div className="overflow-x-auto">
                <table className="table w-full bg-white text-black border border-gray-300">
                  <tbody>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応エリア</th>
                      <td>全国（北海道・沖縄県・一部地域を除く。公式サイトの表記、2026年12月25日確認）</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">電話受付時間</th>
                      <td>24時間365日・通話無料</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応可能な害獣・害虫</th>
                      <td>イタチ・テン・ネズミ・ハクビシン・アライグマ・コウモリ・アナグマ・トコジラミ・シロアリ・その他害獣害虫全般</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">駆除最低料金</th>
                      <td>シロアリ 1,980円/㎡〜（税込。公式の料金ページ、2026年12月25日確認）</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">保証期間</th>
                      <td>最長5年間（シロアリ。公式の料金ページ、2026年12月25日確認）</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">無料診断の有無</th>
                      <td>相談・調査・見積もりは無料</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">支払い方法</th>
                      <td>銀行振込・クレジットカード・電子マネー・QRコード決済</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-black">◆駆除ザウルスの口コミ</h4>
                <a href="https://www.google.com/search?q=駆除ザウルス+口コミ" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
                  Google口コミを見る →
                </a>
              </div>
              <div className="space-y-4">
                <div className="border-2 border-base-200 p-4 rounded-lg bg-base-50">
                  <p className="text-sm text-gray-900">実際の口コミは上記「Google口コミを見る」から最新の評価をご確認ください。当サイトでは出典が確認できない個人の体験談は掲載していません。</p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <a href="#" className="btn btn-primary btn-lg">
                相談・調査・見積もりは無料<br />
                無料相談はこちら
              </a>
            </div>
          </div>

          {/* 街角害虫駆除相談所 */}
          <div className="mb-16 bg-white shadow-lg rounded-lg p-8 company-detail">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="rank rank-3">3</span>
                <h3 className="text-2xl font-bold text-black">街角害虫駆除相談所（シロアリ駆除）</h3>
              </div>
              <CompanyVisual id="name-only" name="街角害虫駆除相談所" size="wide" />
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">街角害虫駆除相談所の特徴</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-900">
                <li>天井や床下の詳細な撮影を伴う、無料の現地調査と見積もりを提供</li>
                <li>ムカデ、クモなど、あらゆる種類の害獣駆除に対応可能</li>
                <li>関東エリア内では最短30分で現地に到着</li>
              </ul>
            </div>

            <div className="text-center mb-6">
              <a href="#" className="btn btn-primary btn-lg">
                通話無料<br />
                無料相談はこちら
              </a>
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">◆街角害虫駆除相談所の基本情報</h4>
              <div className="overflow-x-auto">
                <table className="table w-full bg-white text-black border border-gray-300">
                  <tbody>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応エリア</th>
                      <td>全国対応</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">電話受付時間</th>
                      <td>6時〜20時・通話無料</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応可能な害獣・害虫</th>
                      <td>シロアリ・ゴキブリ・ハチ・ムカデ・クモ など害虫全般</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">駆除最低料金</th>
                      <td>駆除基本料金1,100円/㎡～</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">保証期間</th>
                      <td>最長5年間（施工1年度に無料点検実施）</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">無料診断の有無</th>
                      <td>相談・調査・見積もりは無料</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">支払い方法</th>
                      <td>現金・銀行振込・クレジットカード</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-black">◆街角害虫駆除相談所の口コミ</h4>
                <a href="https://www.google.com/search?q=街角害虫駆除相談所+口コミ" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
                  Google口コミを見る →
                </a>
              </div>
              <div className="space-y-4">
                <div className="border-2 border-base-200 p-4 rounded-lg bg-base-50">
                  <p className="text-sm text-gray-900">実際の口コミは上記「Google口コミを見る」から最新の評価をご確認ください。当サイトでは出典が確認できない個人の体験談は掲載していません。</p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <a href="#" className="btn btn-primary btn-lg">
                通話無料<br />
                無料相談はこちら
              </a>
            </div>
          </div>

          {/* サンキョークリーンサービス */}
          <div className="mb-16 bg-white shadow-lg rounded-lg p-8 company-detail">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="rank">4</span>
                <h3 className="text-2xl font-bold text-black">サンキョークリーンサービス（シロアリ駆除）</h3>
              </div>
              <CompanyVisual id="/images/companies/sankyo.png" name="サンキョークリーンサービス" size="wide" />
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">サンキョークリーンサービスの特徴</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-900">
                <li>1997年4月設立、自社スタッフが施工する業者</li>
                <li>駆除を担当するスタッフのプロフィールや保有資格、施工事例や口コミを多数掲載</li>
                <li>日本ペストコントロール協会と日本しろあり対策協会の両方に加盟</li>
              </ul>
            </div>

            <div className="text-center mb-6">
              <a href="#" className="btn btn-primary btn-lg">
                年中無休・通話無料<br />
                無料相談はこちら
              </a>
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">◆サンキョークリーンサービスの基本情報</h4>
              <div className="overflow-x-auto">
                <table className="table w-full bg-white text-black border border-gray-300">
                  <tbody>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応エリア</th>
                      <td>東京都、埼玉県、千葉県、神奈川県、茨城県、栃木県</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">電話受付時間</th>
                      <td>8:00〜20:00・年中無休</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応可能な害獣・害虫</th>
                      <td>シロアリ・ネズミ・ゴキブリ・ダニ・ハチ・毛虫など</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">駆除最低料金</th>
                      <td>シロアリ駆除工事 2,566円/㎡（税込。1階床面積が10坪未満の場合は10坪の料金。公式の料金表、2026年12月25日確認）</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">保証期間</th>
                      <td>最長5年間（定期点検1・3・5年目）</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">無料診断の有無</th>
                      <td>相談・調査・見積もりは無料</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">支払い方法</th>
                      <td>銀行振込・現金・クレジットカード・PayPay</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-black">◆サンキョークリーンサービスの口コミ</h4>
                <a href="https://www.google.com/search?q=サンキョークリーンサービス+シロアリ駆除+口コミ" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
                  Google口コミを見る →
                </a>
              </div>
              <div className="space-y-4">
                <div className="border-2 border-base-200 p-4 rounded-lg bg-base-50">
                  <p className="text-sm text-gray-900">実際の口コミは上記「Google口コミを見る」から最新の評価をご確認ください。当サイトでは出典が確認できない個人の体験談は掲載していません。</p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <a href="#" className="btn btn-primary btn-lg">
                年中無休・通話無料<br />
                無料相談はこちら
              </a>
            </div>
          </div>

          {/* キャッツ */}
          <div className="mb-16 bg-white shadow-lg rounded-lg p-8 company-detail">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="rank">5</span>
                <h3 className="text-2xl font-bold text-black">キャッツ（シロアリ駆除専門）</h3>
              </div>
              <CompanyVisual id="name-only" name="キャッツ" size="wide" />
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">キャッツの特徴</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-900">
                <li>シロアリの生態をふまえ、状況に応じた駆除を行う</li>
                <li>シロアリの発生場所や被害状況を分析し、状況に合った工法と薬剤を選択</li>
                <li>事前に建物の構造を詳細に調査し、その特性に合わせた適切な処理を行う</li>
              </ul>
            </div>

            <div className="text-center mb-6">
              <a href="#" className="btn btn-primary btn-lg">
                365日対応・通話無料<br />
                無料相談はこちら
              </a>
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">◆キャッツの基本情報</h4>
              <div className="overflow-x-auto">
                <table className="table w-full bg-white text-black border border-gray-300">
                  <tbody>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応エリア</th>
                      <td>全国対応</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">電話受付時間</th>
                      <td>365日対応・9時〜18時・通話無料</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応可能な害獣・害虫</th>
                      <td>シロアリ専門</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">保証期間</th>
                      <td>最長5年間（年に一度無料点検実施）</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">無料診断の有無</th>
                      <td>相談・調査・見積もりは無料</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">支払い方法</th>
                      <td>HPに記載なし</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-black">◆キャッツの口コミ</h4>
                <a href="https://www.google.com/search?q=キャッツ+シロアリ駆除+口コミ" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
                  Google口コミを見る →
                </a>
              </div>
              <div className="space-y-4">
                <div className="border-2 border-base-200 p-4 rounded-lg bg-base-50">
                  <p className="text-sm text-gray-900">実際の口コミは上記「Google口コミを見る」から最新の評価をご確認ください。当サイトでは出典が確認できない個人の体験談は掲載していません。</p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <a href="#" className="btn btn-primary btn-lg">
                365日対応・通話無料<br />
                無料相談はこちら
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 2026-12-14 シロアリ110番（felmat 9640）の紹介。公式で確かめた事実のみ（sharing-tech.co.jp/shiroari/・2026-12-14 確認） */}
      <section className="px-4 pb-4">
        <div className="max-w-5xl mx-auto rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <p className="text-xs font-bold text-slate-500 mb-2">【PR】</p>
          <h3 className="text-lg font-bold text-slate-800 mb-3">加盟店を紹介する窓口：シロアリ110番</h3>
          <p className="text-sm text-slate-700 leading-relaxed mb-3">
            シロアリ110番は、シェアリングテクノロジー株式会社が運営する、シロアリ駆除・予防の加盟店を紹介するサービスです。公式サイトの料金は1㎡あたり1,320円（税込）、66㎡以下は一律88,000円（税込）で、現地調査・出張費用・薬剤費用・木部処理・土壌処理が含まれます。受付は24時間365日です。保証は加盟店によるもので、公式サイト内でも「最長10年間」と「5年間」の2通りの表記があるため、期間と範囲は契約前に書面で確認してください（2026年12月14日確認）。
          </p>
          <p className="text-xs text-slate-500 mb-3">出典：<a href="https://www.sharing-tech.co.jp/shiroari/price/" target="_blank" rel="nofollow noopener" className="underline">シロアリ110番 料金のご案内</a>・<a href="https://www.sharing-tech.co.jp/shiroari/" target="_blank" rel="nofollow noopener" className="underline">公式サイト</a>（2026年12月14日確認）</p>
          <p className="text-sm"><Link href="/agents/shiroari-110ban" className="text-amber-700 underline">シロアリ110番の料金・サービス内容の詳細</Link>　／　【PR】<AffText slug="shiroari-110ban" label="シロアリ110番の公式サイト" /></p>
        </div>
      </section>

      {/* シロアリとは */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="heading-primary">シロアリの見分け方と被害</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card bg-white shadow-xl">
              <div className="card-body">
                <h3 className="card-title text-xl">ヤマトシロアリ</h3>
                <p className="text-gray-700">
                  日本全国に分布する最も一般的なシロアリです。湿った木材を好み、
                  床下や浴室周辺で被害が多く見られます。
                </p>
                <div className="badge badge-warning">全国に分布</div>
              </div>
            </div>
            <div className="card bg-white shadow-xl">
              <div className="card-body">
                <h3 className="card-title text-xl">イエシロアリ</h3>
                <p className="text-gray-700">
                  主に温暖な地域に分布しています。巨大な巣を作り、被害が深刻化しやすい種類です。
                  水を運ぶ能力があり、建物全体に被害が広がることがあります。
                </p>
                <div className="badge badge-error">被害が深刻</div>
              </div>
            </div>
          </div>
          <div className="alert alert-warning mt-8">
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>
              シロアリ被害を放置すると、建物の倒壊リスクが高まる点に注意が必要です。
              少しでも疑わしい場合は、すぐに専門業者に相談してください。
            </span>
          </div>
        </div>
      </section>

      {/* 駆除方法 */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="heading-primary text-center">シロアリ駆除の方法</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {methods.map((method) => (
              <div key={method.name} className="card bg-white shadow-xl">
                <div className="card-body">
                  <h3 className="card-title text-2xl text-primary">{method.name}</h3>
                  <p className="text-gray-700 mb-4">{method.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-bold text-lg text-black mb-2 text-success">メリット</h4>
                    <ul className="list-disc list-inside space-y-1">
                      {method.pros.map((pro, idx) => (
                        <li key={idx} className="text-sm">{pro}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-bold text-lg text-black mb-2 text-error">デメリット</h4>
                    <ul className="list-disc list-inside space-y-1">
                      {method.cons.map((con, idx) => (
                        <li key={idx} className="text-sm">{con}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 料金（公式の表示。出典のない相場表は 2026-12-25 に削除） */}
      <section className="py-16 px-4" id="price">
        <div className="max-w-5xl mx-auto">
          <h2 className="heading-primary text-center">シロアリ駆除の料金（公式サイトの表示）</h2>
          <p className="text-gray-700 mb-6">
            シロアリ駆除の料金は、公式サイトの表示で駆除ザウルスが1㎡あたり1,980円から、シロアリ110番が1㎡あたり1,320円（66㎡以下は一律88,000円）です（いずれも税込）。1㎡あたり、1坪あたり、広さごとの総額と表示の単位が業者で異なるため、施工する面積をそろえた見積もりで比べてください。
          </p>
          <div className="overflow-x-auto">
            <table className="table bg-white text-black shadow-xl border border-gray-300">
              <thead>
                <tr>
                  <th className="bg-gray-800 text-white border border-gray-300">業者</th>
                  <th className="bg-gray-800 text-white border border-gray-300">広さ・対象</th>
                  <th className="bg-gray-800 text-white border border-gray-300">料金（税込）</th>
                </tr>
              </thead>
              <tbody>
                {priceTable.map((row) => (
                  <tr key={row.name + row.target}>
                    <td className="font-bold border border-gray-300">
                      <Link href={row.href} className="underline">{row.name}</Link>
                    </td>
                    <td className="border border-gray-300">{row.target}</td>
                    <td className="text-primary font-semibold border border-gray-300">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-700 mt-4">
            ミヤコ消毒の金額は概算で、特殊な作業が必要な場合は追加料金がかかることがあります。大洋防疫研究所の金額は5年間保証付きで、シロアリの種類によって異なります。アサンテは、状況により追加料金がかかることがあると案内しています。
          </p>
          <p className="text-xs text-gray-600 mt-2">
            出典：<a href="https://kujyo-zaurus.com/cost/" target="_blank" rel="nofollow noopener" className="underline">駆除ザウルス「害獣・害虫駆除の料金・費用」</a>、<a href="https://www.kkmiyako.com/commission/price/" target="_blank" rel="nofollow noopener" className="underline">ミヤコ消毒「料金の目安」</a>、<a href="https://taiyouboueki.co.jp/charge_list/" target="_blank" rel="nofollow noopener" className="underline">大洋防疫研究所「料金案内」</a>、<a href="https://www.asante.co.jp/termite/eco/" target="_blank" rel="nofollow noopener" className="underline">アサンテ「エコ割安心プラン」</a>（2026年12月25日確認）、<a href="https://www.sharing-tech.co.jp/shiroari/price/" target="_blank" rel="nofollow noopener" className="underline">シロアリ110番「料金のご案内」</a>（2026年12月14日確認）
          </p>
        </div>
      </section>

      {/* 業者選びのポイント */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="heading-primary text-center">業者選びのポイント</h2>
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <h3 className="card-title text-xl mb-4">見積もり時のチェックリスト</h3>
              <div className="space-y-3">
                {checklist.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <input type="checkbox" className="checkbox checkbox-primary mt-1" />
                    <span className="text-lg">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 地域別リンク */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="heading-primary text-center">地域別のシロアリ駆除業者</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {areas.map((area) => (
              <Link
                key={area.name}
                href={area.href}
                className="card bg-white shadow-lg hover:shadow-xl transition-shadow border-2 border-base-300 hover:border-primary"
              >
                <div className="card-body items-center text-center">
                  <h3 className="card-title text-xl">{area.name}でシロアリ駆除</h3>
                  <p className="text-gray-700 text-sm">地域の料金相場と業者情報</p>
                  <div className="card-actions mt-4">
                    <button className="btn btn-primary btn-sm">詳しく見る →</button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2026-11-30 県・市の公的機関の記載を整理したシロアリのページ（app/data/pestAreas.ts の termite） */}
      <section className="max-w-4xl mx-auto px-4 pb-12">
        <RelatedLinkList
          title="県・市の公的機関の記載を整理したページ（相談先・住宅の制度・消費者トラブル）"
          links={pestAreas
            .filter((x) => x.pestSlug === "termite")
            .map((x) => ({ href: `/pest/termite/${x.areaSlug}`, label: `${x.areaName}のシロアリ駆除` }))}
        />
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="heading-primary text-center">よくある質問</h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="collapse collapse-plus bg-white shadow-lg">
                <input type="checkbox" />
                <div className="collapse-title text-xl font-medium">{faq.q}</div>
                <div className="collapse-content">
                  <p className="text-gray-700">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-[#66FFFF] text-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <div style={{backgroundColor: "#2B3A50", padding: "1.5rem", borderRadius: "0.5rem", marginBottom: "2rem"}}>
            <h2 className="heading-primary text-white">
              シロアリ駆除のご相談について
            </h2>
          </div>
          <p className="text-lg mb-8 text-gray-900">
            各社の料金をご確認のうえ、業者選びにお役立てください。
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/price" className="btn btn-lg btn-neutral">
              料金相場を見る
            </Link>
            <Link href="/guide" className="btn btn-lg btn-outline" style={{backgroundColor: "#2F4F4F", borderColor: "orange", color: "white"}}>
              業者選びガイド
            </Link>
          </div>
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-4 pb-12">
        <RelatedLinkList title="業者ごとの口コミ・評判（料金・保証を公式表記で確認）" links={[{ href: "/agents/kujo-oh", label: "害獣害虫駆除王の口コミ・評判" }, { href: "/agents/mushi-protec", label: "ムシプロテックの口コミ・評判" }, { href: "/agents/machikado-gaiju-kujo", label: "街角害獣駆除相談所の口コミ・評判" }, { href: "/agents/e-buster", label: "イーバスターの口コミ・評判" }]} />
      </section>
    </div>
  );
}
