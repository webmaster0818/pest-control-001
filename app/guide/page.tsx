import Link from 'next/link'
import Image from 'next/image'
import Breadcrumb from "@/app/components/Breadcrumb";
import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE } from "@/app/lib/og";
import { guideArticles } from "@/app/data/guideArticles";

export const metadata: Metadata = {
  alternates: { canonical: "https://gaichu-pro.com/guide" },
  title: "害虫駆除の比較ポイント｜業者を比べる6項目と悪質な業者の見分け方",
  description: "害虫駆除の業者を比較するときに見る6項目（業態・対応害虫・見積もりの総額・保証・登録や資格・支払い）を、厚生労働省・国民生活センター・業界団体の公式情報をもとにまとめました。悪質な業者の見分け方も解説します。",
  openGraph: {
    title: "害虫駆除の比較ポイント｜業者を比べる6項目と悪質な業者の見分け方",
    description: "害虫駆除の業者を比較するときに見る6項目（業態・対応害虫・見積もりの総額・保証・登録や資格・支払い）を、厚生労働省・国民生活センター・業界団体の公式情報をもとにまとめました。悪質な業者の見分け方も解説します。",
    url: "https://gaichu-pro.com/guide",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function GuidePage() {
  return (
    <div className="min-h-screen bg-base-200">
      <Breadcrumb items={[{ label: "害虫・害獣駆除プロ比較ナビ", href: "/" }, { label: "害虫駆除の比較ポイント" }]} />
      {/* ヒーローセクション */}
      <section className="hero min-h-[50vh] bg-white relative overflow-hidden">
        <Image
          src="/images/hero-pest-control.jpg"
          alt="害虫駆除の比較ポイントと業者の選び方"
          fill
          className="object-contain"
          priority
        />
      </section>

      {/* キャッチコピー */}
      <section className="py-8 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            害虫駆除の比較ポイントと業者の選び方
          </h1>
          <p className="text-lg text-gray-700">
            業者を比べるときに見る6項目と、悪質な業者の見分け方をご説明します
          </p>
        </div>
      </section>

      {/* 冒頭の答え：比較の6項目 */}
      <section className="py-8 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="rounded-2xl border-2 border-primary bg-base-100 p-6">
            <h2 className="text-xl font-bold mb-3">害虫駆除の業者は、この6項目を同じ条件でそろえて比較します</h2>
            <ol className="list-decimal pl-6 space-y-2 text-gray-800">
              <li><strong>業態</strong>：自社で施工する会社か、加盟店・提携業者を紹介する窓口か。紹介型では、現場に来るのは加盟店のスタッフです。</li>
              <li><strong>対応する害虫・害獣</strong>：依頼したい害虫・害獣を対象にしているか。</li>
              <li><strong>見積もりの総額</strong>：広告の「○円〜」ではなく、現地調査のうえで出た見積もりの総額で比べます。国民生活センターは、作業後に広告等と異なる高額な請求を受けた事例が多いとして、複数社から見積もりを取って比較・検討するよう呼びかけています。</li>
              <li><strong>保証</strong>：保証の期間だけでなく、対象（害虫の種類・場所）と再発時の対応。</li>
              <li><strong>登録・資格</strong>：建築物ねずみ昆虫等防除業の登録（都道府県知事）、業界団体の会員名簿・資格者名簿に載っているか。</li>
              <li><strong>支払い</strong>：作業後すぐに、その場での支払いを求められないか。</li>
            </ol>
            <p className="mt-4 text-sm text-gray-700">
              各社の料金・対応害獣・保証は<Link href="/agents" className="underline">駆除業者の一覧</Link>、各社が公式に示している料金は<Link href="/price-index" className="underline">料金インデックス</Link>、主な業者を並べた比較表は<Link href="/" className="underline">トップページ</Link>で確認できます。
            </p>
          </div>
        </div>
      </section>

      {/* 駆除のガイド記事（app/data/guideArticles.ts から自動で一覧） */}
      <section className="py-10 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">駆除のガイド（公的機関の資料にもとづく解説）</h2>
          <ul className="list-disc pl-6 space-y-2">
            {guideArticles.map((g) => (
              <li key={g.slug}>
                <Link href={`/guide/${g.slug}`} className="underline">
                  {g.h1}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 業者選びで重要な5つのポイント */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            業者選びで重要な5つのポイント
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                number: '01',
                title: '実績と信頼性',
                description: '施工実績数、創業年数、口コミ評価などを確認してください。'
              },
              {
                number: '02',
                title: '料金の透明性',
                description: '見積もりが明確で、追加料金の条件が事前に説明されているかをご確認ください。'
              },
              {
                number: '03',
                title: '保証期間とアフターフォロー',
                description: '駆除後の保証期間や、再発時の対応について契約前に確認が必要です。'
              },
              {
                number: '04',
                title: '対応スピード',
                description: '緊急時の対応や、見積もりから施工までの期間も重要な判断材料です。'
              },
              {
                number: '05',
                title: '使用薬剤の安全性',
                description: 'ペットや小さなお子様がいるご家庭では、使用する薬剤の安全性を必ずご確認ください。'
              }
            ].map((point, index) => (
              <div key={index} className="card bg-white shadow-xl">
                <div className="card-body">
                  <div className="text-4xl font-bold text-primary mb-4">
                    {point.number}
                  </div>
                  <h3 className="card-title text-xl mb-2">{point.title}</h3>
                  <p className="text-base-content/70">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 確認すべき資格・認証 */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            確認すべき資格・認証
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card bg-base-100 shadow-xl border-2 border-primary">
              <div className="card-body">
                <h3 className="card-title text-xl">日本ペストコントロール協会</h3>
                <p className="text-base-content/70">
                  公益社団法人です。協会のサイトで会員名簿（全国の事業者一覧）と、優良事業所・資格認証者の名簿を公開しています。
                </p>
              </div>
            </div>
            <div className="card bg-base-100 shadow-xl border-2 border-primary">
              <div className="card-body">
                <h3 className="card-title text-xl">日本しろあり対策協会</h3>
                <p className="text-base-content/70">
                  公益社団法人です。シロアリの防除施工を行う技術者の資格「しろあり防除施工士」を設けており、登録施工業者会員名簿を公開しています。
                </p>
              </div>
            </div>
            <div className="card bg-base-100 shadow-xl border-2 border-primary">
              <div className="card-body">
                <h3 className="card-title text-xl">建築物ねずみ昆虫等防除業</h3>
                <p className="text-base-content/70">
                  建築物衛生法にもとづき、営業所ごとに都道府県知事の登録を受けた事業者です。登録は任意で、登録を受けていない事業者は登録業者である旨やこれに類似する表示ができません（厚生労働省）。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 見積もり時のチェックリスト */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            見積もり時のチェックリスト
          </h2>
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <ul className="space-y-4">
                {[
                  {
                    title: '現地調査の有無',
                    description: '電話だけでなく、現地を確認したうえで見積もりを出すか'
                  },
                  {
                    title: '料金の内訳',
                    description: '薬剤費、人件費、出張費など、料金の詳細が明記されているか'
                  },
                  {
                    title: '追加料金の条件',
                    description: 'どのような場合に追加料金が発生するのか、事前に説明があるか'
                  },
                  {
                    title: '保証内容',
                    description: '保証期間、保証範囲、再施工の条件などが明確に記載されているか'
                  },
                  {
                    title: '施工方法',
                    description: '使用する薬剤、施工手順、所要時間などの説明があるか'
                  },
                  {
                    title: '支払い条件',
                    description: '支払い方法、支払いタイミング（前払い/後払い）が明確か'
                  }
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-primary-content font-bold text-sm">
                        ✓
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                      <p className="text-base-content/70">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 注意が必要な業者の特徴 */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            注意が必要な業者の特徴
          </h2>
          <div className="alert alert-warning shadow-lg mb-8">
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>以下のような業者には特にご注意ください。</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: '飛び込み営業',
                description: '事前の連絡なく訪問し、「今すぐ駆除が必要」と不安を煽る業者です。',
                icon: ''
              },
              {
                title: '即決を迫る',
                description: '「今日契約すれば特別割引」などと、検討する時間を与えない業者です。複数の業者を比較検討することが基本です。',
                icon: ''
              },
              {
                title: '見積もりを出さない',
                description: '「作業してみないとわからない」として、明確な見積もりを出さない業者です。後から高額な請求を受けるおそれがあります。',
                icon: ''
              },
              {
                title: '極端に安い料金',
                description: '広告で極端に安い料金を示す業者です。国民生活センターは、作業後に広告等で示された料金と異なる高額な請求を受けた事例が多くみられるとして注意を呼びかけています。',
                icon: ''
              },
              {
                title: '連絡先が不明確',
                description: '固定電話がない、住所が不明など、連絡先が明確でない業者です。トラブルの際に連絡が取れないおそれがあります。',
                icon: ''
              },
              {
                title: '契約を急かす',
                description: '「害虫が増える前に」「被害が広がる前に」と契約を急がせる業者です。冷静な判断が難しくなるため注意が必要です。',
                icon: ''
              }
            ].map((warning, index) => (
              <div key={index} className="card bg-red-50 border-2 border-red-200 shadow-lg">
                <div className="card-body">
                  <h3 className="card-title text-xl text-red-700">{warning.title}</h3>
                  <p className="text-base-content/70">{warning.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 複数業者の比較方法 */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            複数業者の比較方法
          </h2>
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-content font-bold text-xl">
                      1
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">3社以上から見積もりを取る</h3>
                    <p className="text-base-content/70">
                      3社以上から見積もりを取り、料金とサービス内容を比較してください。料金の相場を把握できます。
                    </p>
                  </div>
                </div>
                <div className="divider"></div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-content font-bold text-xl">
                      2
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">同じ条件で比較する</h3>
                    <p className="text-base-content/70">
                      被害状況、施工範囲、保証内容など、できるだけ同じ条件で見積もりを取り、比較してください。
                    </p>
                  </div>
                </div>
                <div className="divider"></div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-content font-bold text-xl">
                      3
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">総合的に判断する</h3>
                    <p className="text-base-content/70">
                      料金だけでなく、実績、保証、対応の丁寧さなどを総合的に判断することが重要です。料金の安さだけで選ぶと、後から不満が生じることがあります。
                    </p>
                  </div>
                </div>
                <div className="divider"></div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-content font-bold text-xl">
                      4
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">疑問点は事前に質問する</h3>
                    <p className="text-base-content/70">
                      疑問点や不安な点は、事前に業者へ質問してください。丁寧に説明する業者であるかどうかも、判断の材料になります。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 請求に納得できないとき・出典 */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">請求額に納得できないとき</h2>
          <p className="text-base-content/80 mb-3">
            国民生活センターは、料金や作業内容に納得できない場合はその場での支払いを避けること、広告の金額と大きく異なる場合などは特定商取引法の訪問販売としてクーリング・オフができる場合があることを案内しています。少しでもおかしいと思ったら、最寄りの消費生活センター（消費者ホットライン188）に相談できます。
          </p>
          <h2 className="text-xl font-bold mt-8 mb-3">出典と確認日</h2>
          <ul className="space-y-2 text-xs text-slate-600 break-all">
            <li>厚生労働省「建築物における衛生的環境の確保に関する事業の登録について」：<a href="https://www.mhlw.go.jp/bunya/kenkou/seikatsu-eisei11/03.html" target="_blank" rel="nofollow noopener" className="underline">https://www.mhlw.go.jp/bunya/kenkou/seikatsu-eisei11/03.html</a>（確認日：2026年12月1日）</li>
            <li>国民生活センター「【広告の格安料金に要注意！】作業後に高額請求する害虫駆除トラブル」（2025年3月4日公表）：<a href="https://www.kokusen.go.jp/news/data/n-20250304_1.html" target="_blank" rel="nofollow noopener" className="underline">https://www.kokusen.go.jp/news/data/n-20250304_1.html</a>（確認日：2026年12月1日）</li>
            <li>公益社団法人日本ペストコントロール協会：<a href="https://www.pestcontrol.or.jp/" target="_blank" rel="nofollow noopener" className="underline">https://www.pestcontrol.or.jp/</a>（確認日：2026年12月1日）</li>
            <li>公益社団法人日本しろあり対策協会「しろあり防除施工士」：<a href="https://www.hakutaikyo.or.jp/jigyou/sekoushi" target="_blank" rel="nofollow noopener" className="underline">https://www.hakutaikyo.or.jp/jigyou/sekoushi</a>・会員名簿：<a href="https://www.hakutaikyo.or.jp/meibo" target="_blank" rel="nofollow noopener" className="underline">https://www.hakutaikyo.or.jp/meibo</a>（確認日：2026年12月1日）</li>
          </ul>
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
    </div>
  )
}
