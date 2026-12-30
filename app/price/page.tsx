import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/price" },
  title: "害虫駆除の料金相場",
  description: "害虫駆除の料金の調べ方をご説明します。シロアリ、ハチ、ゴキブリ、ネズミ、コウモリの各社の公式料金の確認先、追加料金を請求された事例、見積もりの確かめ方、高額な請求を受けたときの相談先をご紹介します。",
};

export default function PricePage() {
  const pestPrices = [
    { pest: "シロアリ駆除", link: "/shiroari" },
    { pest: "ハチ駆除", link: "/hachi" },
    { pest: "ゴキブリ駆除", link: "/gokiburi" },
    { pest: "ネズミ駆除", link: "/nezumi" },
    { pest: "コウモリ駆除", link: "/koumori" },
  ];


  const additionalCases = [
    {
      case: "表示と大きく違う金額を示された",
      reason: "「追加料金一切なし」「税込550円～」という表示を見て依頼したところ、訪問した作業員から薬剤散布などを提案され、料金は十数万円から二十数万円と説明されました。",
    },
    {
      case: "受付の時点で料金の説明がなかった",
      reason: "コールセンターなどから具体的な料金の説明がなく、尋ねて初めて「基本料金は6,600円」と説明された例があります。",
    },
    {
      case: "説明のない作業が契約書に載っていた",
      reason: "作業が終わった後に渡された契約書に、事前に説明のなかった駆除作業の料金が計上されていた例があります。",
    },
    {
      case: "その場で現金での支払いを求められた",
      reason: "手元に現金がない場合に、深夜でもコンビニなどのATMで引き出すよう指示された例があります。",
    },
  ];

  const checkPoints = [
    {
      tip: "極端に安い表示に注意する",
      description: "極端に安い料金を表示しているウェブサイトでは、追加作業が必要と説明され、高額な料金を請求されることがあります。",
    },
    {
      tip: "会社の情報を確かめる",
      description: "会社概要、所在地、駆除作業の実績などを見て、信頼できる業者かどうかを確かめてから選びます。",
    },
    {
      tip: "作業の前に見積書を受け取る",
      description: "請求金額を曖昧にされないように、作業前に必ず見積書を作成してもらい、作業内容と料金を確認します。",
    },
    {
      tip: "市販の駆除剤を用意しておく",
      description: "ゴキブリについては、万が一に備えて市販の駆除剤や殺虫剤を準備しておくことも検討するよう呼びかけています。",
    },
  ];

  const caaSource = (
    <p className="text-xs text-base-content/60 mt-6">
      出典：<a href="https://www.caa.go.jp/notice/assets/consumer_policy_cms103_240930_01.pdf" target="_blank" rel="nofollow noopener" className="underline">消費者庁「ウェブサイト上では適正かつ低額な料金で駆除作業を行うかのように表示しているが、実際には高額な料金を請求するゴキブリ駆除業者に関する注意喚起」（2024年9月30日公表・PDF）</a>をもとに要約（2026年12月30日確認）
    </p>
  );

  return (
    <div className="min-h-screen bg-base-200">
      <Breadcrumb items={[{ label: "害虫・害獣駆除プロ比較ナビ", href: "/" }, { label: "害虫駆除の料金相場" }]} />
      {/* ヒーローセクション */}
      <section className="hero min-h-[50vh] bg-white relative overflow-hidden">
        <Image
          src="/images/hero-pest-control.jpg"
          alt="害虫駆除の料金相場"
          fill
          className="object-contain"
          priority
        />
      </section>

      {/* キャッチコピー */}
      <section className="py-8 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            害虫駆除の料金相場
          </h2>
          <p className="text-lg text-gray-700">
            適正な価格で害虫駆除業者を選ぶための料金ガイド
          </p>
          <div className="mt-6 flex flex-wrap gap-2 justify-center">
            <Link href="/price-index" className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold">
              主要業者の公式料金を確認した「料金インデックス」→
            </Link>
            <Link href="/gaichu-calendar" className="px-4 py-2 bg-white border border-primary/30 text-primary rounded-lg text-sm font-medium">
              害虫カレンダー（発生・駆除の時期）
            </Link>
          </div>
        </div>
      </section>

      {/* コンテンツセクション */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              害虫駆除の料金相場
            </h1>
            <p className="text-xl mb-8">
              害虫・害獣ごとの各社の公式料金の確認先と、駆除の費用を見積もりで確かめる方法をご説明します。
            </p>
          </div>
        </div>
      </section>

      {/* 害虫別の料金の確認先（旧「料金範囲・平均相場」は出典がないため削除 2026-11-04） */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">害虫別の料金の確認先</h2>
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <p className="text-base-content/80">
                主要業者が公式サイトで公表している料金は「料金インデックス」に、害虫ごとの各社の料金表記は各ページの業者比較に、確認日とあわせて掲載しています。
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href="/price-index" className="btn btn-primary btn-sm">料金インデックス →</Link>
                {pestPrices.map((item) => (
                  <Link key={item.pest} href={item.link} className="btn btn-outline btn-sm">
                    {item.pest}の業者比較 →
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 見積もり時の確認ポイント（旧「料金に含まれるもの」の表は出典がないため削除 2026-11-04 okina 承認） */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">見積もり時の確認ポイント</h2>
          <div className="alert alert-info">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <div>
              <p className="text-sm">
                見積書に「どこまでが基本料金に含まれるか」「どんな場合に追加料金が発生するか」を
                明記してもらうことをおすすめします。内容が曖昧な見積書にはご注意ください。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 追加料金の事例（旧「追加料金が発生するケース」は出典がないため差し替え 2026-12-30） */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-center">追加料金を請求された事例</h2>
          <p className="text-base-content/80 mb-8">
            消費者庁は2024年9月、ゴキブリ駆除業者1社について、低額な料金の表示と実際の請求が異なるとして注意を呼びかけました。公表された事例は次のとおりです。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {additionalCases.map((item, idx) => (
              <div key={idx} className="card bg-white shadow-xl">
                <div className="card-body">
                  <h3 className="card-title text-lg">{item.case}</h3>
                  <p className="text-base-content/70 text-sm mt-2">{item.reason}</p>
                </div>
              </div>
            ))}
          </div>
          {caaSource}
        </div>
      </section>

      {/* 料金の確かめ方（旧「地域別の料金差」は出典がないため削除 2026-10-28） */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">見積もりと料金の確かめ方</h2>
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <p className="text-base-content/80">
                駆除の作業内容や料金は、住宅の大きさや構造、害虫の発生状況によって異なります。広告の「〇〇円から」「基本料金□□円」といった表示の料金で依頼できるとは限りません。
                複数の業者から見積もりを取って比べること、料金や作業内容に納得できない場合はその場での支払いを避け、消費者ホットライン「188」に相談することが勧められています。
              </p>
              <p className="text-xs text-base-content/60 mt-2">
                出典：<a href="https://www.kokusen.go.jp/news/data/n-20250304_1.html" target="_blank" rel="nofollow noopener" className="underline">国民生活センター「【広告の格安料金に要注意！】作業後に高額請求する害虫駆除トラブル」（2025年3月4日公表）</a>（2026年11月4日確認）
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 依頼の前に確かめること（旧「料金を抑える方法」は出典がないため差し替え 2026-12-30） */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-center">依頼の前に確かめること</h2>
          <p className="text-base-content/80 mb-8">
            消費者庁は、ゴキブリ駆除業者への注意喚起の中で、次の点を助言しています。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {checkPoints.map((item, idx) => (
              <div key={idx} className="card bg-white shadow-xl">
                <div className="card-body">
                  <h3 className="card-title text-xl">{item.tip}</h3>
                  <p className="text-base-content/70">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
          {caaSource}
        </div>
      </section>

      {/* 相談先と解約（旧「悪質な業者の見分け方」は出典がないため差し替え 2026-12-30） */}
      <section className="py-16 px-4 bg-error/10">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-error">
            高額な請求を受けたときの相談先と解約
          </h2>
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <ul className="space-y-3 list-disc pl-5 text-base-content/80">
                <li>最寄りの消費生活センターなどは、消費者ホットライン「188」で案内を受けられます。</li>
                <li>見積書を見て断ったのに、契約するまで帰らないなどのトラブルになった場合は、一人で対応せず、警察や家族などに連絡します。警察の相談専用電話は「#9110」です。</li>
                <li>特定商取引法の訪問販売にあたる場合は、契約（申込み）のための書面を受け取った日から数えて8日以内であれば、クーリング・オフ（無条件での契約解除）ができます。</li>
                <li>自分から訪問を頼んだ場合でも、ウェブサイトの表示額と請求額が大きく異なるときは、クーリング・オフができる可能性があります。</li>
              </ul>
              {caaSource}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-[#66FFFF] text-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <div style={{backgroundColor: "#2B3A50", padding: "1.5rem", borderRadius: "0.5rem", marginBottom: "2rem"}}>
            <h2 className="heading-primary text-white">
              害虫駆除のご相談について
            </h2>
          </div>
          <p className="text-lg mb-8 text-gray-900">
            各社の料金と見積もりの確かめ方をご確認のうえ、業者選びにお役立てください。
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/price-index" className="btn btn-lg btn-neutral">
              料金インデックスを見る
            </Link>
            <Link href="/guide" className="btn btn-lg btn-outline" style={{backgroundColor: "#2F4F4F", borderColor: "orange", color: "white"}}>
              業者選びガイド
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
