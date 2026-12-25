import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Breadcrumb from "@/app/components/Breadcrumb";
import RelatedLinkList from "@/app/components/RelatedLinkList";
import { DEFAULT_OG_IMAGE } from "@/app/lib/og";

import CompanyVisual from "@/app/components/CompanyVisual";
import EstimatorSection from "@/app/components/EstimatorSection";
export const metadata: Metadata = {
  alternates: { canonical: "/gokiburi" },
  title: "ゴキブリ駆除の基礎知識 | 駆除方法と予防策",
  description: "ゴキブリ駆除を業者に頼む料金を、公式サイトに金額がある業者の表示で比べられます。1匹見かけたときの考え方、自力でできる対策と業者に頼む場合の違い、再発を防ぐ方法もご説明します。",
  openGraph: {
    title: "ゴキブリ駆除業者比較 | 料金相場・主要業者",
    description: "ゴキブリ駆除業者を、料金・サービス内容の観点から比較しています。",
    url: "https://gaichu-pro.com/gokiburi",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function GokiburiPage() {
  const types = [
    {
      name: "クロゴキブリ",
      description: "日本で最も一般的な大型のゴキブリで、体長は3〜4cmです。屋外から侵入することが多い種類です。",
      habitat: "一般住宅、マンション",
      features: ["体長: 3〜4cm", "色: 黒褐色", "活動: 屋外・屋内"],
      color: "badge-neutral",
    },
    {
      name: "チャバネゴキブリ",
      description: "小型で繁殖力が高い種類です。飲食店やビルに多く、駆除が難しいとされています。",
      habitat: "飲食店、ビル、集合住宅",
      features: ["体長: 1〜1.5cm", "色: 茶褐色", "活動: 屋内中心"],
      color: "badge-warning",
    },
    {
      name: "ワモンゴキブリ",
      description: "日本最大級のゴキブリで、主に温暖な地域に分布しています。",
      habitat: "沖縄、九州南部",
      features: ["体長: 4〜5cm", "色: 赤褐色", "活動: 温暖地域"],
      color: "badge-error",
    },
  ];

  const comparison = [
    {
      method: "自力駆除（市販グッズ）",
      cost: "費用は市販品の購入費",
      effectiveness: "清掃と、毒餌・粘着シートなどの市販品を組み合わせる方法です",
      pros: ["コストが安い", "手軽に始められる", "自分のペースで対処可能"],
      cons: ["根絶は困難", "侵入口の特定が難しい", "再発しやすい"],
      recommended: "1〜2匹見かけた程度の初期段階",
    },
    {
      method: "業者による駆除（専門業者の施工）",
      cost: "費用は広さや作業内容による",
      effectiveness: "現地調査で生息場所を確認し、薬剤や毒餌などで駆除する方法です",
      pros: ["潜んでいる場所の調査から任せられる", "広い範囲や手の届きにくい場所にも対応しやすい", "保証がある業者もある"],
      cons: ["費用がかかる", "施工日程の調整が必要"],
      recommended: "頻繁に見かける場合、飲食店の場合、市販品で減らない場合",
    },
  ];

  // 各社の公式の料金ページの表示（2026-12-25 確認）。面積の表示がない社に面積を補わない
  const priceTable = [
    { name: "ミヤコ消毒", href: "/agents/miyako", target: "10〜19坪", price: "22,000円〜" },
    { name: "ミヤコ消毒", href: "/agents/miyako", target: "20〜29坪", price: "27,500円〜" },
    { name: "ミヤコ消毒", href: "/agents/miyako", target: "30〜39坪", price: "33,000円〜" },
    { name: "ミヤコ消毒", href: "/agents/miyako", target: "40坪以上", price: "38,500円〜" },
    { name: "大洋防疫研究所", href: "/agents/taiyo", target: "一般家庭向け", price: "22,000円〜" },
    { name: "大洋防疫研究所", href: "/agents/taiyo", target: "事業者向け", price: "27,500円〜" },
  ];

  const prevention = [
    {
      category: "掃除",
      tips: [
        "食べカスやゴミをすぐに片付ける",
        "シンク周りの水気を拭き取る",
        "冷蔵庫や家具の裏を定期的に掃除",
      ],
    },
    {
      category: "侵入経路の遮断",
      tips: [
        "排水口に網をかぶせる",
        "換気扇にフィルターを取り付ける",
        "玄関や窓の隙間をパテで埋める",
      ],
    },
    {
      category: "環境整備",
      tips: [
        "ダンボールは放置しない（産卵場所になる）",
        "ペットフードは密閉容器に保管",
        "ゴミは密閉して毎日捨てる",
      ],
    },
  ];

  const checklist = [
    "侵入口の特定・封鎖技術があるか",
    "使用薬剤の安全性（ペット・子供への配慮）",
    "保証の有無と期間、無料で再施工する条件が書面で示されるか",
    "定期メンテナンスプランはあるか",
    "施工実績と口コミ評価は良好か",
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
        { label: "ゴキブリ" }
      ]} />

      {/* ヒーローセクション */}
      <section className="hero min-h-[50vh] bg-gradient-to-r from-red-700 to-red-900 text-white relative overflow-hidden">
        <Image
          src="/images/hero-pest-new.jpg"
          alt="ゴキブリ駆除の専門業者"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/30 z-0"></div>
        <div className="hero-content text-center relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              ゴキブリ駆除の基礎知識と業者比較
            </h1>
            <p className="text-xl mb-8">
              ゴキブリの駆除方法と再発防止策をご説明します
            </p>
            <Link href="/price" className="btn btn-lg btn-neutral">
              料金相場を詳しく見る
            </Link>
          </div>
        </div>
      </section>

      {/* 見積機能（依頼内容を選んだ状態で開始・okina 2026-11-11 承認） */}
      <EstimatorSection pest="gokiburi" />

      {/* キャッチコピー */}
      <section className="py-8 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            ゴキブリ駆除の基礎知識 | 駆除方法と予防策 - 害虫駆除の基礎知識
          </h2>
          <p className="text-lg text-gray-700">
            ゴキブリ駆除の基礎知識 | 駆除方法と予防策 - 害虫の特徴・被害状況から駆除方法まで、対処法をご説明します
          </p>
        </div>
      </section>

      {/* おすすめ業者比較表 */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="heading-primary text-center mb-8">ゴキブリ駆除業者の比較</h2>
          <div className="overflow-x-auto">
            <table className="table w-full bg-white text-black border border-gray-300">
              <thead>
                <tr>
                  <th className="bg-gray-800 text-white border border-gray-300">項目</th>
                  <th className="text-center border border-gray-300">
                    <div className="flex flex-col items-center gap-2">
                      <span className="rank rank-1">1</span>
                      <CompanyVisual id="name-only" name="害虫の生活救急車" size="thumb" />
                      <strong className="text-black">害虫の生活救急車</strong>
                    </div>
                  </th>
                  <th className="text-center border border-gray-300">
                    <div className="flex flex-col items-center gap-2">
                      <span className="rank rank-2">2</span>
                      <CompanyVisual id="name-only" name="すまサポ" size="thumb" />
                      <strong className="text-black">すまサポ</strong>
                    </div>
                  </th>
                  <th className="text-center border border-gray-300">
                    <div className="flex flex-col items-center gap-2">
                      <span className="rank rank-3">3</span>
                      <CompanyVisual id="name-only" name="害虫獣SOS" size="thumb" />
                      <strong className="text-black">害虫獣SOS</strong>
                    </div>
                  </th>
                  <th className="text-center border border-gray-300">
                    <div className="flex flex-col items-center gap-2">
                      <span className="rank">4</span>
                      <CompanyVisual id="name-only" name="害虫駆除屋" size="thumb" />
                      <strong className="text-black">害虫駆除屋</strong>
                    </div>
                  </th>
                  <th className="text-center border border-gray-300">
                    <div className="flex flex-col items-center gap-2">
                      <span className="rank">5</span>
                      <CompanyVisual id="name-only" name="リベルタコントロール" size="thumb" />
                      <strong className="text-black">リベルタコントロール</strong>
                    </div>
                  </th>
                  <th className="text-center border border-gray-300">
                    <div className="flex flex-col items-center gap-2">
                      <span className="rank">6</span>
                      <CompanyVisual id="/images/companies/gaichu110.png" name="害虫駆除110番" size="thumb" />
                      <strong className="text-black">害虫駆除110番</strong>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th className="bg-gray-800 text-white border border-gray-300">対応エリア</th>
                  <td className="text-center border border-gray-300">要確認</td>
                  <td className="text-center border border-gray-300">要確認</td>
                  <td className="text-center border border-gray-300">要確認</td>
                  <td className="text-center border border-gray-300">要確認</td>
                  <td className="text-center border border-gray-300">要確認</td>
                  <td className="text-center border border-gray-300">全国</td>
                </tr>
                <tr>
                  <th className="bg-gray-800 text-white border border-gray-300">電話受付時間</th>
                  <td className="text-center border border-gray-300">要確認</td>
                  <td className="text-center border border-gray-300">要確認</td>
                  <td className="text-center border border-gray-300">要確認</td>
                  <td className="text-center border border-gray-300">要確認</td>
                  <td className="text-center border border-gray-300">要確認</td>
                  <td className="text-center border border-gray-300">24時間365日</td>
                </tr>
                <tr>
                  <th className="bg-gray-800 text-white border border-gray-300">料金目安</th>
                  <td className="text-center border border-gray-300">要確認</td>
                  <td className="text-center border border-gray-300">要確認</td>
                  <td className="text-center border border-gray-300">要確認</td>
                  <td className="text-center border border-gray-300">要確認</td>
                  <td className="text-center border border-gray-300">要確認</td>
                  <td className="text-center text-primary font-bold border border-gray-300">16,500円〜</td>
                </tr>
                <tr>
                  <th className="bg-gray-800 text-white border border-gray-300">特徴</th>
                  <td className="text-center border border-gray-300">要確認</td>
                  <td className="text-center border border-gray-300">要確認</td>
                  <td className="text-center border border-gray-300">要確認</td>
                  <td className="text-center border border-gray-300">要確認</td>
                  <td className="text-center border border-gray-300">要確認</td>
                  <td className="text-sm border border-gray-300">加盟店を紹介<br/>保証は加盟店ごとに確認<br/>24時間対応</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-700 mt-4">
            「要確認」は、公式サイトを確認できていない業者の項目です（2026年12月25日時点）。対応エリア・受付時間・料金・保証は、依頼する前に業者へ直接ご確認ください。
          </p>

          <h2 className="heading-primary text-center mt-16 mb-8">ゴキブリ駆除業者の詳細</h2>

          {/* 1. 害虫の生活救急車 */}
          <div className="mb-16 bg-white shadow-lg rounded-lg p-8 company-detail">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="rank rank-1">1</span>
                <h3 className="text-2xl font-bold text-black">害虫の生活救急車（ゴキブリ駆除）</h3>
              </div>
              <CompanyVisual id="name-only" name="害虫の生活救急車" size="wide" />
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">害虫の生活救急車の特徴</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-900">
                <li>公式サイトを確認できていません（2026年12月25日時点）。作業を依頼する前に、料金と保証の内容を見積書などの書面で確認してください</li>
              </ul>
            </div>

            <div className="text-center mb-6">
              <a href="#" className="btn btn-primary btn-lg">
                無料相談はこちら
              </a>
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">◆害虫の生活救急車の基本情報</h4>
              <div className="overflow-x-auto">
                <table className="table w-full bg-white text-black border border-gray-300">
                  <tbody>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応エリア</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">電話受付時間</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応可能な害虫</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">駆除最低料金</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">保証期間</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">無料診断の有無</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">支払い方法</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-black">◆害虫の生活救急車の口コミ</h4>
                <a href="https://www.google.com/search?q=害虫の生活救急車+口コミ" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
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
                無料相談はこちら
              </a>
            </div>
          </div>

          {/* 2. すまサポ */}
          <div className="mb-16 bg-white shadow-lg rounded-lg p-8 company-detail">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="rank rank-2">2</span>
                <h3 className="text-2xl font-bold text-black">すまサポ（ゴキブリ駆除）</h3>
              </div>
              <CompanyVisual id="name-only" name="すまサポ" size="wide" />
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">すまサポの特徴</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-900">
                <li>公式サイトを確認できていません（2026年12月25日時点）。作業を依頼する前に、料金と保証の内容を見積書などの書面で確認してください</li>
              </ul>
            </div>

            <div className="text-center mb-6">
              <a href="#" className="btn btn-primary btn-lg">
                無料相談はこちら
              </a>
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">◆すまサポの基本情報</h4>
              <div className="overflow-x-auto">
                <table className="table w-full bg-white text-black border border-gray-300">
                  <tbody>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応エリア</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">電話受付時間</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応可能な害虫</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">駆除最低料金</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">保証期間</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">無料診断の有無</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">支払い方法</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-black">◆すまサポの口コミ</h4>
                <a href="https://www.google.com/search?q=すまサポ+ゴキブリ駆除+口コミ" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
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
                無料相談はこちら
              </a>
            </div>
          </div>

          {/* 3. 害虫獣SOS */}
          <div className="mb-16 bg-white shadow-lg rounded-lg p-8 company-detail">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="rank rank-3">3</span>
                <h3 className="text-2xl font-bold text-black">害虫獣SOS（ゴキブリ駆除）</h3>
              </div>
              <CompanyVisual id="name-only" name="害虫獣SOS" size="wide" />
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">害虫獣SOSの特徴</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-900">
                <li>公式サイトを確認できていません（2026年12月25日時点）。作業を依頼する前に、料金と保証の内容を見積書などの書面で確認してください</li>
              </ul>
            </div>

            <div className="text-center mb-6">
              <a href="#" className="btn btn-primary btn-lg">
                無料相談はこちら
              </a>
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">◆害虫獣SOSの基本情報</h4>
              <div className="overflow-x-auto">
                <table className="table w-full bg-white text-black border border-gray-300">
                  <tbody>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応エリア</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">電話受付時間</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応可能な害虫</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">駆除最低料金</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">保証期間</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">無料診断の有無</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">支払い方法</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-black">◆害虫獣SOSの口コミ</h4>
                <a href="https://www.google.com/search?q=害虫獣SOS+ゴキブリ駆除+口コミ" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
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
                無料相談はこちら
              </a>
            </div>
          </div>

          {/* 4. 害虫駆除屋 */}
          <div className="mb-16 bg-white shadow-lg rounded-lg p-8 company-detail">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="rank">4</span>
                <h3 className="text-2xl font-bold text-black">害虫駆除屋（ゴキブリ駆除）</h3>
              </div>
              <CompanyVisual id="name-only" name="害虫駆除屋" size="wide" />
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">害虫駆除屋の特徴</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-900">
                <li>公式サイトを確認できていません（2026年12月25日時点）。作業を依頼する前に、料金と保証の内容を見積書などの書面で確認してください</li>
              </ul>
            </div>

            <div className="text-center mb-6">
              <a href="#" className="btn btn-primary btn-lg">
                無料相談はこちら
              </a>
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">◆害虫駆除屋の基本情報</h4>
              <div className="overflow-x-auto">
                <table className="table w-full bg-white text-black border border-gray-300">
                  <tbody>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応エリア</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">電話受付時間</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応可能な害虫</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">駆除最低料金</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">保証期間</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">無料診断の有無</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">支払い方法</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-black">◆害虫駆除屋の口コミ</h4>
                <a href="https://www.google.com/search?q=害虫駆除屋+ゴキブリ駆除+口コミ" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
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
                無料相談はこちら
              </a>
            </div>
          </div>

          {/* 5. リベルタコントロール */}
          <div className="mb-16 bg-white shadow-lg rounded-lg p-8 company-detail">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="rank">5</span>
                <h3 className="text-2xl font-bold text-black">リベルタコントロール（ゴキブリ駆除）</h3>
              </div>
              <CompanyVisual id="name-only" name="リベルタコントロール" size="wide" />
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">リベルタコントロールの特徴</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-900">
                <li>公式サイトを確認できていません（2026年12月25日時点）。作業を依頼する前に、料金と保証の内容を見積書などの書面で確認してください</li>
              </ul>
            </div>

            <div className="text-center mb-6">
              <a href="#" className="btn btn-primary btn-lg">
                無料相談はこちら
              </a>
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">◆リベルタコントロールの基本情報</h4>
              <div className="overflow-x-auto">
                <table className="table w-full bg-white text-black border border-gray-300">
                  <tbody>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応エリア</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">電話受付時間</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応可能な害虫</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">駆除最低料金</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">保証期間</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">無料診断の有無</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">支払い方法</th>
                      <td className="bg-white text-black border border-gray-300">要確認</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-black">◆リベルタコントロールの口コミ</h4>
                <a href="https://www.google.com/search?q=リベルタコントロール+ゴキブリ駆除+口コミ" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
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
                無料相談はこちら
              </a>
            </div>
          </div>

          {/* 6. 害虫駆除110番 */}
          <div className="mb-16 bg-white shadow-lg rounded-lg p-8 company-detail">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="rank">6</span>
                <h3 className="text-2xl font-bold text-black">害虫駆除110番（ゴキブリ駆除）</h3>
              </div>
              <CompanyVisual id="/images/companies/gaichu110.png" name="害虫駆除110番" size="wide" />
              <p className="text-sm mt-3"><Link href="/agents/gaichu-kujo-110ban" className="text-amber-700 underline">害虫駆除110番の口コミ・評判と公式の料金表記はこちら</Link></p>
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">害虫駆除110番の特徴</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-900">
                <li>相談を受け付け、作業する加盟店を紹介するサービス（全国対応）</li>
                <li>保証は加盟店によるもので、期間と条件は訪問した加盟店に確認が必要</li>
                <li>見積もり後の追加料金はなしと記載。追加の要望をした場合は、事前確認のうえで追加料金がかかることがある。受付は24時間365日</li>
              </ul>
            </div>

            <div className="text-center mb-6">
              <a href="#" className="btn btn-primary btn-lg">
                24時間365日・通話無料<br />
                無料相談はこちら
              </a>
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">◆害虫駆除110番の基本情報</h4>
              <div className="overflow-x-auto">
                <table className="table w-full bg-white text-black border border-gray-300">
                  <tbody>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応エリア</th>
                      <td className="bg-white text-black border border-gray-300">全国</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">電話受付時間</th>
                      <td className="bg-white text-black border border-gray-300">24時間365日</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応可能な害虫</th>
                      <td className="bg-white text-black border border-gray-300">ゴキブリ・シロアリ・ハチなど害虫全般</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">駆除最低料金</th>
                      <td className="bg-white text-black border border-gray-300">16,500円〜</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">保証期間</th>
                      <td className="bg-white text-black border border-gray-300">加盟店による保証（期間・条件は加盟店に確認）</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">無料診断の有無</th>
                      <td className="bg-white text-black border border-gray-300">無料（エリア・加盟店・現場の状況により、事前確認のうえで費用がかかる場合あり）</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">支払い方法</th>
                      <td className="bg-white text-black border border-gray-300">クレジットカード可（一部の加盟店・エリアでは使えない場合あり）。ほかの方法は加盟店に確認</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-gray-600 mt-2">出典：害虫駆除110番 公式サイト（https://www.sharing-tech.co.jp/gaichu/ ）2026年12月13日確認</p>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-black">◆害虫駆除110番の口コミ</h4>
                <a href="https://www.google.com/search?q=害虫駆除110番+ゴキブリ駆除+口コミ" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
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
                24時間365日・通話無料<br />
                無料相談はこちら
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ゴキブリの種類と生態 */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="heading-primary text-center">ゴキブリの種類と生態</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {types.map((type) => (
              <div key={type.name} className="card bg-white shadow-xl">
                <div className="card-body">
                  <h3 className="card-title text-2xl">{type.name}</h3>
                  <div className={`badge ${type.color} badge-lg`}>{type.habitat}</div>
                  <p className="text-gray-700 mt-4">{type.description}</p>
                  <div className="divider"></div>
                  <ul className="space-y-2">
                    {type.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 自力駆除 vs 業者駆除 */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="heading-primary text-center">自力駆除 vs 業者駆除</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {comparison.map((item, idx) => (
              <div key={idx} className="card bg-white shadow-xl">
                <div className="card-body">
                  <h3 className="card-title text-2xl text-primary">{item.method}</h3>
                  <div className="badge badge-lg badge-outline">{item.cost}</div>
                  <p className="text-gray-700 mt-4 font-semibold">{item.effectiveness}</p>
                  
                  <div className="mt-4">
                    <h4 className="font-bold text-lg mb-2 text-success">メリット</h4>
                    <ul className="list-disc list-inside space-y-1">
                      {item.pros.map((pro, i) => (
                        <li key={i} className="text-sm">{pro}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4">
                    <h4 className="font-bold text-lg mb-2 text-error">デメリット</h4>
                    <ul className="list-disc list-inside space-y-1">
                      {item.cons.map((con, i) => (
                        <li key={i} className="text-sm">{con}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="divider"></div>
                  <div className="alert alert-info">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <div>
                      <h4 className="font-bold text-sm">適している状況</h4>
                      <p className="text-xs">{item.recommended}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 料金（公式の表示。出典のない相場表は 2026-12-25 に削除） */}
      <section className="py-16 px-4 bg-base-100" id="price">
        <div className="max-w-5xl mx-auto">
          <h2 className="heading-primary text-center">ゴキブリ駆除の料金（公式サイトの表示）</h2>
          <p className="text-gray-700 mb-6">
            ゴキブリ駆除の料金は、ミヤコ消毒（10〜19坪）と大洋防疫研究所（一般家庭向け）の公式サイトで、どちらも税込22,000円からです。広さや作業内容によって金額が上がるため、総額は現地調査のあとの見積もりで確認してください。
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
            ミヤコ消毒の金額は概算で、特殊な作業が必要な場合は追加料金がかかることがあります。大洋防疫研究所の料金案内には、広さの表示がありません。
          </p>
          <p className="text-xs text-gray-600 mt-2">
            出典：<a href="https://www.kkmiyako.com/commission/price/" target="_blank" rel="nofollow noopener" className="underline">ミヤコ消毒「料金の目安」</a>、<a href="https://taiyouboueki.co.jp/charge_list/" target="_blank" rel="nofollow noopener" className="underline">大洋防疫研究所「料金案内」</a>（2026年12月25日確認）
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

      {/* 再発防止の予防策 */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="heading-primary text-center">再発させないための予防策</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {prevention.map((item, idx) => (
              <div key={idx} className="card bg-white shadow-xl">
                <div className="card-body">
                  <h3 className="card-title text-xl text-primary">{item.category}</h3>
                  <ul className="space-y-3 mt-4">
                    {item.tips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-success text-xl">✓</span>
                        <span className="text-sm">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <div className="alert alert-warning mt-8 shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <h3 className="font-bold">1匹見かけたら、潜んでいる場所を確認してください</h3>
              <p className="text-sm">「昼に1匹見たら100匹いる」という言い方がありますが、見かけた数から実際の数は計算できません。ゴキブリは昼間、流し台の下や冷蔵庫の裏などの暗く狭い場所に集まって隠れ、日没後に動き始めます。糞に含まれる集合フェロモンで集まるため、糞で汚れた場所が潜んでいる場所の目印になります。通り道に粘着シートを置くと、どの程度いるかを確かめられます。</p>
              <p className="text-xs mt-2">出典：<a href="https://www.city.osaka.lg.jp/taisho/page/0000311377.html" target="_blank" rel="nofollow noopener" className="underline">大阪市大正区「ゴキブリについて」</a>、<a href="https://www.city.osaka.lg.jp/sumiyoshi/page/0000550448.html" target="_blank" rel="nofollow noopener" className="underline">大阪市住吉区「ゴキブリについて」</a>を加工して作成（2026年12月25日確認）</p>
            </div>
          </div>
        </div>
      </section>

      {/* 地域別リンク */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="heading-primary text-center">地域別のゴキブリ駆除業者</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {areas.map((area) => (
              <Link
                key={area.name}
                href={area.href}
                className="card bg-white shadow-lg hover:shadow-xl transition-shadow border-2 border-base-300 hover:border-primary"
              >
                <div className="card-body items-center text-center">
                  <h3 className="card-title text-xl">{area.name}でゴキブリ駆除</h3>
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

      {/* CTA */}
      <section className="py-16 px-4 bg-[#66FFFF] text-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <div style={{backgroundColor: "#2B3A50", padding: "1.5rem", borderRadius: "0.5rem", marginBottom: "2rem"}}>
            <h2 className="heading-primary text-white">
              ゴキブリ駆除のご相談について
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
        <RelatedLinkList title="業者ごとの口コミ・評判（料金・保証を公式表記で確認）" links={[{ href: "/agents/mushi-protec", label: "ムシプロテックの口コミ・評判" }, { href: "/agents/kujo-oh", label: "害獣害虫駆除王の口コミ・評判" }, { href: "/agents/machikado-gaiju-kujo", label: "街角害獣駆除相談所の口コミ・評判" }, { href: "/agents/e-buster", label: "イーバスターの口コミ・評判" }]} />
      </section>
    </div>
  );
}
