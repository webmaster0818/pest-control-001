import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Breadcrumb from "@/app/components/Breadcrumb";
import { DEFAULT_OG_IMAGE } from "@/app/lib/og";
import { AffBanner, AffText } from "@/app/components/AffLink";

import CompanyVisual from "@/app/components/CompanyVisual";
import EstimatorSection from "@/app/components/EstimatorSection";
export const metadata: Metadata = {
  alternates: { canonical: "/araiguma" },
  title: "アライグマ駆除の基礎知識 | 駆除方法と再発防止",
  description: "アライグマ駆除業者の選び方をご説明します。特定外来生物としての法的扱い、捕獲の手続き、家屋侵入の被害と侵入口封鎖などの対策を、環境省・農林水産省の資料にもとづきご紹介します。",
  openGraph: {
    title: "アライグマ駆除の基礎知識と業者比較 | 法的扱い・駆除方法・業者の選び方",
    description: "アライグマの法的扱いと被害の特徴、駆除方法、駆除業者の比較を掲載しています。",
    url: "https://gaichu-pro.com/araiguma",
    images: [DEFAULT_OG_IMAGE],
  },
};

const SOURCES = {
  "egov_gairai": {
    "label": "e-Gov法令検索「特定外来生物による生態系等に係る被害の防止に関する法律」",
    "url": "https://laws.e-gov.go.jp/law/416AC0000000078"
  },
  "egov_choju": {
    "label": "e-Gov法令検索「鳥獣の保護及び管理並びに狩猟の適正化に関する法律」",
    "url": "https://laws.e-gov.go.jp/law/414AC0000000088"
  },
  "env_kisei": {
    "label": "環境省「何が禁止されているの？（外来生物法）」",
    "url": "https://www.env.go.jp/nature/intro/1law/regulation.html"
  },
  "env_tebiki": {
    "label": "環境省「アライグマ防除の手引き（地域から構築する効果的な防除）」",
    "url": "https://www.env.go.jp/nature/intro/3control/files/araiguma_tebiki_kansei.pdf"
  },
  "maff_ara": {
    "label": "農林水産省「野生鳥獣被害防止マニュアル【中型獣類編】2-1 アライグマ」",
    "url": "https://www.maff.go.jp/j/seisan/tyozyu/higai/manyuaru/R5_tyuugata/r5_tyuugata_2_1.pdf"
  },
  "maff_hokaku": {
    "label": "農林水産省「野生鳥獣被害防止マニュアル【中型獣類編】第3章 3 被害軽減のための捕獲」",
    "url": "https://www.maff.go.jp/j/seisan/tyozyu/higai/manyuaru/R5_tyuugata/r5_tyuugata_3_3.pdf"
  }
} as const;

type SourceKey = keyof typeof SOURCES;

function Cite({ ids, checked = "2026年10月17日" }: { ids: SourceKey[]; checked?: string }) {
  return (
    <p className="text-xs text-gray-500 mt-3">
      出典：
      {ids.map((id, i) => (
        <span key={id}>
          {i > 0 && "、"}
          <a href={SOURCES[id].url} target="_blank" rel="nofollow noopener" className="underline">
            {SOURCES[id].label}
          </a>
        </span>
      ))}
      （{checked}確認）
    </p>
  );
}

export default function AraigumaPage() {
  const types: { name: string; label: string; description: string; features: string[]; color: string; src: SourceKey[] }[] = [
    {
      "name": "外見・大きさ",
      "label": "北米原産の外来種",
      "description": "体毛は灰褐色で、目の周りにマスク状の黒い模様があり、尾には黒い縞模様があります。頭胴長は42〜60cm、尾長は20〜41cm、体重は4〜10kgで、タヌキよりも一回り大きく、長い尾をもちます。",
      "features": [
        "前肢・後肢ともに指は5本で長く、足跡は人の子供の手形のような形をしています",
        "野外ではタヌキ、アナグマ、ハクビシンと誤認しやすいとされています"
      ],
      "color": "badge-error",
      "src": [
        "env_tebiki"
      ]
    },
    {
      "name": "生息環境・行動",
      "label": "夜行性・木登りが得意",
      "description": "森林や湿地、農耕地、市街地など幅広い環境に定着します。巣には樹洞や岩の割れ目のほか、住居や倉庫、畜舎などの屋根裏や壁の隙間を使うことも多いとされています。",
      "features": [
        "基本的に夜行性ですが、日中も活動します",
        "木登りや泳ぎが得意です",
        "雑食性で、果実、野菜、穀類、小動物、昆虫などを食べます",
        "2024年に取りまとめられた市町村へのアンケート調査では、沖縄県を除くすべての都道府県で生息が確認されています"
      ],
      "color": "badge-warning",
      "src": [
        "env_tebiki"
      ]
    },
    {
      "name": "繁殖・活動時期",
      "label": "春に出産",
      "description": "日本では一般的に1〜3月頃が交尾期で、主に3〜5月頃に出産します。産仔数は3〜6頭です。地域によっては夏から秋の出産も確認されています。",
      "features": [
        "2月頃の厳冬期には、家屋に侵入して繁殖場所を確保することが多くなるとされています",
        "出産は建物の壁の隙間や木の樹洞などで行われます",
        "子は6月上旬頃から野外活動を始め、秋遅くまで母親と行動を共にします"
      ],
      "color": "badge-info",
      "src": [
        "env_tebiki",
        "maff_ara"
      ]
    }
  ];

  const damages: { category: string; icon: string; examples: string[]; src: SourceKey[] }[] = [
    {
      "category": "建物・生活環境への被害",
      "icon": "",
      "examples": [
        "住宅や倉庫などに入り込み、屋根裏や壁の隙間をねぐらにすることがあります",
        "侵入された屋根裏では、たまった糞尿による汚損が発生します",
        "外壁と内壁の間に入り込み、断熱材を巣材にしてねぐらを作ることがあります",
        "社寺などの木造建築物では、柱の爪痕や糞尿による被害が見られています"
      ],
      "src": [
        "env_tebiki"
      ]
    },
    {
      "category": "衛生面のリスク",
      "icon": "",
      "examples": [
        "人獣共通感染症の媒介者となるおそれがあり、公衆衛生の観点からも対策が求められています",
        "血液・唾液・排泄物には病原体が含まれる可能性があるため、素手で触れないことが推奨されています",
        "ダニ等の寄生虫にも注意が必要とされています"
      ],
      "src": [
        "env_tebiki"
      ]
    },
    {
      "category": "農作物・生態系への被害",
      "icon": "",
      "examples": [
        "トウモロコシ、スイカ、メロン、ブドウなど甘味のある農作物に大きな被害が生じています",
        "農作物被害金額は、2022年度に全国で4億5千万円を超えました",
        "両生類・爬虫類やフクロウのひなの捕食など、在来の生き物への影響が報告されています"
      ],
      "src": [
        "env_tebiki"
      ]
    }
  ];

  const difficulties: { title: string; description: string; src: SourceKey[] }[] = [
    {
      "title": "法令にもとづく捕獲の手続き",
      "description": "アライグマの捕獲は、外来生物法にもとづく防除（都道府県による公示、市町村の防除実施計画に対する国の確認、民間事業者や個人等による防除の認定）か、鳥獣保護管理法にもとづく許可捕獲のいずれかで行います。いずれの場合も、定められた区域・期間・方法に沿って捕獲する必要があります。",
      "src": [
        "env_tebiki",
        "egov_gairai"
      ]
    },
    {
      "title": "高い登攀能力と狭い隙間への侵入",
      "description": "木登りが得意で、前肢を手のように使って上下に移動します。狭い隙間にも入り込めるため、住宅の屋根裏や壁の隙間に侵入します。果樹や家屋への侵入被害が拡大している原因は、この登る能力によるところが大きいとされています。",
      "src": [
        "maff_ara",
        "env_tebiki"
      ]
    },
    {
      "title": "冬から春にかけての繁殖",
      "description": "2月頃の厳冬期には家屋に侵入して繁殖場所を確保することが多くなり、主に3〜5月頃に出産します。建物内で子育てが行われている場合もあるため、時期に応じた対応が必要です。",
      "src": [
        "env_tebiki",
        "maff_ara"
      ]
    },
    {
      "title": "他の動物の錯誤捕獲",
      "description": "アライグマ用のわなに、ハクビシンやタヌキなどの別の動物や、住宅地では飼いネコがかかることがあります。直ちに放せば捕獲に関する許可は不要ですが、殺処分等を行う場合は、捕獲された種について鳥獣保護管理法にもとづく許可が必要とされています。",
      "src": [
        "env_tebiki",
        "maff_hokaku"
      ]
    }
  ];

  const methods: { name: string; label: string; description: string; pros: string[]; cons: string[]; src: SourceKey[] }[] = [
    {
      "name": "捕獲（箱わな）",
      "label": "防除・許可の手続きが必要",
      "description": "外来生物法にもとづく防除、または鳥獣保護管理法の許可にもとづき、箱わなで捕獲します。家屋侵入の現場では、侵入経路や侵入口を確認したうえで、建物に沿うようにわなを設置することで捕獲が進むとされています。",
      "pros": [
        "許可等の範囲内で、侵入している個体を取り除けます"
      ],
      "cons": [
        "防除または許可の手続きが必要です",
        "原則として1日1回のわなの見回りが必要です",
        "住宅地ではネコ等の錯誤捕獲に注意が必要です"
      ],
      "src": [
        "env_tebiki",
        "maff_hokaku"
      ]
    },
    {
      "name": "追い出し",
      "label": "方法は業者により異なります",
      "description": "侵入口を塞ぐ前に、建物内に残っている個体を外へ出す作業です。使用する薬剤や方法は業者・製品により異なるため、見積もりの段階で内容をご確認ください。",
      "pros": [
        "捕獲を伴わない方法として検討できます"
      ],
      "cons": [
        "侵入口の封鎖と組み合わせない場合、再び侵入されるおそれがあります"
      ],
      "src": []
    },
    {
      "name": "侵入口封鎖",
      "label": "再侵入の防止",
      "description": "建物に残された爪痕や侵入状況から侵入経路を特定し、隙間を資材で塞ぎます。木登りが得意なため、屋根まわりの隙間や、家屋に登る足場となる立木の周辺も確認の対象になります。",
      "pros": [
        "再侵入の防止につながります"
      ],
      "cons": [
        "侵入経路の特定には、建物の構造に関する知識が必要です"
      ],
      "src": [
        "maff_hokaku",
        "env_tebiki"
      ]
    },
    {
      "name": "清掃・消毒",
      "label": "衛生面の対策",
      "description": "屋根裏などにたまった糞尿や巣材を取り除き、清掃・消毒します。作業時は長袖・長ズボン・手袋を着用し、血液・唾液・排泄物に触れないことや、作業後の手洗いの徹底が推奨されています。",
      "pros": [
        "糞尿による汚損を取り除けます"
      ],
      "cons": [
        "被害の範囲により、作業量と費用が変わります"
      ],
      "src": [
        "env_tebiki"
      ]
    }
  ];

  const beforeRequest: { title: string; description: string }[] = [
    {
      "title": "動物の種類の確認",
      "description": "アライグマはタヌキ、アナグマ、ハクビシンと誤認しやすく、種類によって適用される法律や手続きが異なります。足跡（前肢・後肢ともに5本指）や尾の縞模様などの特徴を、業者の調査結果とあわせてご確認ください。"
    },
    {
      "title": "自治体の窓口と防除の実施状況",
      "description": "多くの都道府県・市町村がアライグマの防除実施計画を策定しています。お住まいの市区町村で、相談窓口、防除の実施状況、捕獲器の貸出の有無をご確認ください。"
    },
    {
      "title": "捕獲許可の要否と申請者",
      "description": "業者が捕獲を行う場合、外来生物法の防除（自治体の防除への従事や防除の認定）と鳥獣保護管理法の許可のどちらにもとづくのか、申請を誰が行うのかをご確認ください。"
    },
    {
      "title": "捕獲した個体の扱い",
      "description": "捕獲した個体の運搬・処分を誰がどのように行うかをご確認ください。捕獲個体は、個人的な持ち帰りや野外への放置がないようにする必要があるとされています。"
    },
    {
      "title": "見積もりの内訳",
      "description": "調査、捕獲、追い出し、侵入口封鎖、清掃・消毒、保証のそれぞれについて、作業範囲と費用が分けて記載されているかをご確認ください。"
    }
  ];

  const sourceList: SourceKey[] = [
    "egov_gairai",
    "egov_choju",
    "env_kisei",
    "env_tebiki",
    "maff_ara",
    "maff_hokaku"
  ];


  const checklist = [
    "侵入口の調査を建物全体で行うか",
    "捕獲を行う場合、防除の手続きや捕獲許可の申請を誰が行うか",
    "自治体の防除実施計画や捕獲器貸出の有無を確認したか",
    "捕獲した個体の運搬・処分の方法が説明されているか",
    "清掃・消毒作業も含まれているか",
    "見積もりに侵入口封鎖の費用が含まれているか",
    "保証の対象と期間（再侵入時の対応を含む）が書面で示されているか"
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
        { label: "アライグマ" }
      ]} />

      {/* ヒーローセクション */}
      <section className="hero min-h-[50vh] bg-gradient-to-r from-gray-700 to-gray-900 text-white relative overflow-hidden">
        <Image
          src="/images/hero-animal-new.jpg"
          alt="アライグマ駆除の専門業者"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/30 z-0"></div>
        <div className="hero-content text-center relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              アライグマ駆除の基礎知識と業者比較
            </h1>
            <p className="text-xl mb-8">
              アライグマの法的扱い、被害の特徴、駆除方法と業者の選び方をご説明します
            </p>
            <Link href="/price" className="btn btn-lg btn-neutral">
              料金相場を詳しく見る
            </Link>
          </div>
        </div>
      </section>

      {/* 見積機能（依頼内容を選んだ状態で開始・okina 2026-11-11 承認） */}
      <EstimatorSection pest="hakubishin" />

      {/* キャッチコピー */}
      <section className="py-8 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            アライグマの法的扱いと被害の特徴
          </h2>
          <p className="text-lg text-gray-700">
            アライグマは外来生物法にもとづく特定外来生物に指定されており、捕獲には法令にもとづく手続きが必要です。当サイトでは、環境省・農林水産省などの公式資料にもとづき、特徴・被害・駆除方法をご説明します。
          </p>
        </div>
      </section>

      {/* 選び方の要点（2026-12-25 「アライグマ駆除 選び方」向け） */}
      <section className="py-10 px-4 bg-white" id="erabikata">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">アライグマ駆除業者の選び方：契約前に確認する3点</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            アライグマの駆除業者は、捕獲の手続き、捕獲したあとの扱い、侵入口をふさぐ作業の3点を、見積もりの段階で説明できるかどうかで比べます。依頼の前に、市区町村の窓口にも確認してください。<Link href="/pest/araiguma/kawaguchi" className="underline">川口市</Link>のように、敷地内に設置する罠の費用を市が負担する自治体もあります。
          </p>
          <ol className="list-decimal pl-6 space-y-3 text-gray-700 leading-relaxed">
            <li><strong>捕獲の許可を誰が申請するか。</strong>捕獲には、鳥獣保護管理法の許可か、外来生物法にもとづく防除の手続きが必要です。鳥獣保護管理法の許可は、被害を受けた人から依頼を受けた業者も申請できます。申請する人と、許可された期間・方法を確認します。</li>
            <li><strong>罠の見回りと、捕獲したあとの扱い。</strong>罠は原則として1日1回の見回りが必要です。特定外来生物のアライグマを許可などの手続きなしに持ち帰ることは禁止されているため、見回りの担当と、捕獲した個体の運搬・処分の方法を確認します。</li>
            <li><strong>侵入口の封鎖と清掃が見積もりに入っているか。</strong>捕獲だけでは、侵入口が残ります。封鎖する箇所、糞尿の清掃・消毒、再侵入したときの保証を、作業ごとの金額とあわせて書面で確認します。</li>
          </ol>
          <p className="text-xs text-gray-500 mt-4">
            出典：<a href={SOURCES.env_tebiki.url} target="_blank" rel="nofollow noopener" className="underline">{SOURCES.env_tebiki.label}</a>、<a href={SOURCES.env_kisei.url} target="_blank" rel="nofollow noopener" className="underline">{SOURCES.env_kisei.label}</a>、<a href="https://www.env.go.jp/nature/choju/capture/capture1.html" target="_blank" rel="nofollow noopener" className="underline">環境省「捕獲許可制度の概要」</a>をもとに当サイト編集部が作成（2026年12月25日確認）
          </p>
        </div>
      </section>

      {/* おすすめ業者比較表 */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="heading-primary text-center mb-8">アライグマ駆除業者の比較</h2>
          <div className="overflow-x-auto">
            <table className="table w-full bg-white text-black border border-gray-300">
              <thead>
                <tr>
                  <th className="bg-gray-800 text-white border border-gray-300">項目</th>
                  <th className="text-center border border-gray-300">
                    <div className="flex flex-col items-center gap-2">
                      <span className="rank rank-1">1</span>
                      <CompanyVisual id="/images/companies/kujyo-zaurus.png" name="駆除ザウルス" size="thumb" />
                      <strong className="text-black">駆除ザウルス</strong>
                    </div>
                  </th>
                  <th className="text-center border border-gray-300">
                    <div className="flex flex-col items-center gap-2">
                      <span className="rank rank-2">2</span>
                      <CompanyVisual id="/images/companies/roy.png" name="害獣駆除のROY" size="thumb" />
                      <strong className="text-black">害獣駆除のROY</strong>
                    </div>
                  </th>
                  <th className="text-center border border-gray-300">
                    <div className="flex flex-col items-center gap-2">
                      <span className="rank rank-3">3</span>
                      <CompanyVisual id="/images/companies/buzz.png" name="害獣BUZZ" size="thumb" />
                      <strong className="text-black">害獣BUZZ</strong>
                    </div>
                  </th>
                  <th className="text-center border border-gray-300">
                    <div className="flex flex-col items-center gap-2">
                      <span className="rank">4</span>
                      <CompanyVisual id="/images/companies/sankyo.png" name="サンキョークリーンサービス" size="thumb" />
                      <strong className="text-black">サンキョークリーンサービス</strong>
                    </div>
                  </th>
                  <th className="text-center border border-gray-300">
                    <div className="flex flex-col items-center gap-2">
                      <span className="rank">5</span>
                      <CompanyVisual id="/images/companies/house-protect.png" name="ハウスプロテクト" size="thumb" />
                      <strong className="text-black">ハウスプロテクト</strong>
                      <AffText slug="house-protect" variant="small" label="公式サイト" />
                    </div>
                  </th>
                  <th className="text-center border border-gray-300">
                    <div className="flex flex-col items-center gap-2">
                      <span className="rank">6</span>
                      <CompanyVisual id="name-only" name="害獣駆除110番" size="thumb" />
                      <strong className="text-black">害獣駆除110番</strong>
                    </div>
                  </th>
                  <th className="text-center border border-gray-300">
                    <div className="flex flex-col items-center gap-2">
                      <span className="rank">7</span>
                      <CompanyVisual id="/images/companies/protec.png" name="害獣プロテック" size="thumb" />
                      <strong className="text-black">害獣プロテック</strong>
                      <AffText slug="protec" variant="small" label="公式サイト" />
                    </div>
                  </th>
                  <th className="text-center border border-gray-300">
                    <div className="flex flex-col items-center gap-2">
                      <span className="rank">8</span>
                      <CompanyVisual id="/images/companies/ratter.png" name="ラッター" size="thumb" />
                      <strong className="text-black">ラッター</strong>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th className="bg-gray-800 text-white border border-gray-300">対応エリア</th>
                  <td className="text-center border border-gray-300">全国（北海道・沖縄除く）</td>
                  <td className="text-center border border-gray-300">全国（一部不可）</td>
                  <td className="text-center border border-gray-300">関東・関西・東海・中国・九州</td>
                  <td className="text-center border border-gray-300">関東6都県を中心</td>
                  <td className="text-center border border-gray-300">関東・関西・東海・中国・四国</td>
                  <td className="text-center border border-gray-300">全国</td>
                  <td className="text-center border border-gray-300">関東・東北・関西・東海・北陸・中国・九州</td>
                  <td className="text-center border border-gray-300">東京・神奈川・埼玉・千葉（一部の市区を除く）</td>
                </tr>
                <tr>
                  <th className="bg-gray-800 text-white border border-gray-300">電話受付時間</th>
                  <td className="text-center border border-gray-300">24時間365日</td>
                  <td className="text-center border border-gray-300">24時間</td>
                  <td className="text-center border border-gray-300">24時間365日</td>
                  <td className="text-center border border-gray-300">8:00〜20:00（年中無休）</td>
                  <td className="text-center border border-gray-300">24時間365日</td>
                  <td className="text-center border border-gray-300">24時間365日</td>
                  <td className="text-center border border-gray-300">24時間365日</td>
                  <td className="text-center border border-gray-300">9:00〜21:00（不定休）</td>
                </tr>
                <tr>
                  <th className="bg-gray-800 text-white border border-gray-300">料金目安</th>
                  <td className="text-center text-primary font-bold border border-gray-300">25,000円〜</td>
                  <td className="text-center text-primary font-bold border border-gray-300">約12,800円〜（概算）</td>
                  <td className="text-center text-primary font-bold border border-gray-300">要見積もり</td>
                  <td className="text-center text-primary font-bold border border-gray-300">要見積もり</td>
                  <td className="text-center text-primary font-bold border border-gray-300">要見積もり</td>
                  <td className="text-center text-primary font-bold border border-gray-300">要見積もり</td>
                  <td className="text-center text-primary font-bold border border-gray-300">状況により変動</td>
                  <td className="text-center text-primary font-bold border border-gray-300">作業例 4,980円〜</td>
                </tr>
                <tr>
                  <th className="bg-gray-800 text-white border border-gray-300">保証期間</th>
                  <td className="text-sm border border-gray-300">最長10年保証</td>
                  <td className="text-sm border border-gray-300">シロアリ5年（ネズミ・ハクビシンは最長5年）</td>
                  <td className="text-sm border border-gray-300">最長10年保証</td>
                  <td className="text-sm border border-gray-300">見積もり時に確認</td>
                  <td className="text-sm border border-gray-300">最長10年保証</td>
                  <td className="text-sm border border-gray-300">施工業者による</td>
                  <td className="text-sm border border-gray-300">最長10年保証</td>
                  <td className="text-sm border border-gray-300">最長5年（無料アフターフォロー）</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="heading-primary text-center mt-16 mb-8">アライグマ駆除業者の詳細</h2>

          {/* 1. 駆除ザウルス */}
          <div className="mb-16 bg-white shadow-lg rounded-lg p-8 company-detail">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="rank rank-1">1</span>
                <h3 className="text-2xl font-bold text-black">駆除ザウルス（アライグマ駆除）</h3>
              </div>
              <CompanyVisual id="/images/companies/kujyo-zaurus.png" name="駆除ザウルス" size="wide" />
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">駆除ザウルスの特徴</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-900">
                <li>創業21年・累計相談件数4万件以上（公式サイトの表記、2026年12月25日確認）</li>
                <li>日本ペストコントロール協会加盟</li>
                <li>最長10年保証</li>
              </ul>
            </div>

            <div className="text-center mb-6">
              <a href="#" className="btn btn-primary btn-lg">
                24時間365日・通話無料<br />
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
                      <td className="bg-white text-black border border-gray-300">全国（北海道・沖縄県・一部地域を除く）</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">電話受付時間</th>
                      <td className="bg-white text-black border border-gray-300">24時間365日</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応可能な害獣</th>
                      <td className="bg-white text-black border border-gray-300">ネズミ・コウモリ・イタチなど害獣全般</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">駆除最低料金</th>
                      <td className="bg-white text-black border border-gray-300">25,000円〜</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">保証期間</th>
                      <td className="bg-white text-black border border-gray-300">最長10年保証</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">無料診断の有無</th>
                      <td className="bg-white text-black border border-gray-300">相談・調査・見積もりは無料</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">支払い方法</th>
                      <td className="bg-white text-black border border-gray-300">現金・銀行振込・クレジットカード</td>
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
                24時間365日・通話無料<br />
                無料相談はこちら
              </a>
            </div>
          </div>

          {/* 2. 害獣駆除のROY */}
          <div className="mb-16 bg-white shadow-lg rounded-lg p-8 company-detail">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="rank rank-2">2</span>
                <h3 className="text-2xl font-bold text-black">害獣駆除のROY（アライグマ駆除）</h3>
              </div>
              <CompanyVisual id="/images/companies/roy.png" name="害獣駆除のROY" size="wide" />
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">害獣駆除のROYの特徴</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-900">
                <li>24時間受付</li>
                <li>作業内容により最長5年のアフターメンテナンス（ネズミ・ハクビシン）</li>
              </ul>
            </div>

            <div className="text-center mb-6">
              <a href="#" className="btn btn-primary btn-lg">
                24時間受付・通話無料<br />
                無料相談はこちら
              </a>
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">◆害獣駆除のROYの基本情報</h4>
              <div className="overflow-x-auto">
                <table className="table w-full bg-white text-black border border-gray-300">
                  <tbody>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応エリア</th>
                      <td className="bg-white text-black border border-gray-300">全国（一部対応不可エリアあり）</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">電話受付時間</th>
                      <td className="bg-white text-black border border-gray-300">24時間</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応可能な害獣</th>
                      <td className="bg-white text-black border border-gray-300">ネズミ・コウモリ・イタチなど害獣全般</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">駆除最低料金</th>
                      <td className="bg-white text-black border border-gray-300">約12,800円〜（税込・概算。公式サイト、2026年12月29日確認）</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">保証期間</th>
                      <td className="bg-white text-black border border-gray-300">シロアリは5年。ネズミ・ハクビシンは最低3か月、作業内容により最長5年（公式サイト、2026年12月28日確認）</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">無料診断の有無</th>
                      <td className="bg-white text-black border border-gray-300">調査は無料（公式サイト、2026年12月29日確認）</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">支払い方法</th>
                      <td className="bg-white text-black border border-gray-300">駆除のページに記載なし（水まわりの工事は現金・クレジットカード・銀行振込。公式サイト、2026年12月29日確認）</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-black">◆害獣駆除のROYの口コミ</h4>
                <a href="https://www.google.com/search?q=害獣駆除のROY+アライグマ駆除+口コミ" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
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
                24時間受付・通話無料<br />
                無料相談はこちら
              </a>
            </div>
          </div>

          {/* 3. 害獣BUZZ */}
          <div className="mb-16 bg-white shadow-lg rounded-lg p-8 company-detail">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="rank rank-3">3</span>
                <h3 className="text-2xl font-bold text-black">害獣BUZZ（アライグマ駆除）</h3>
              </div>
              <CompanyVisual id="/images/companies/buzz.png" name="害獣BUZZ" size="wide" />
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">害獣BUZZの特徴</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-900">
                <li>口コミ多数公開</li>
                <li>日本有害鳥獣駆除防除管理協会加盟</li>
                <li>最短30分で対応</li>
              </ul>
            </div>

            <div className="text-center mb-6">
              <a href="#" className="btn btn-primary btn-lg">
                24時間365日・通話無料<br />
                無料相談はこちら
              </a>
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">◆害獣BUZZの基本情報</h4>
              <div className="overflow-x-auto">
                <table className="table w-full bg-white text-black border border-gray-300">
                  <tbody>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応エリア</th>
                      <td className="bg-white text-black border border-gray-300">関東・関西・東海・中国・九州</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">電話受付時間</th>
                      <td className="bg-white text-black border border-gray-300">24時間365日</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応可能な害獣</th>
                      <td className="bg-white text-black border border-gray-300">ネズミ・コウモリ・イタチなど害獣全般</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">駆除最低料金</th>
                      <td className="bg-white text-black border border-gray-300">要見積もり</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">保証期間</th>
                      <td className="bg-white text-black border border-gray-300">最長10年保証</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">無料診断の有無</th>
                      <td className="bg-white text-black border border-gray-300">相談・調査・見積もりは無料</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">支払い方法</th>
                      <td className="bg-white text-black border border-gray-300">現金・銀行振込・クレジットカード</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-black">◆害獣BUZZの口コミ</h4>
                <a href="https://www.google.com/search?q=害獣BUZZ+アライグマ駆除+口コミ" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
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

          {/* 4. サンキョークリーンサービス */}
          <div className="mb-16 bg-white shadow-lg rounded-lg p-8 company-detail">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="rank">4</span>
                <h3 className="text-2xl font-bold text-black">サンキョークリーンサービス（アライグマ駆除）</h3>
              </div>
              <CompanyVisual id="/images/companies/sankyo.png" name="サンキョークリーンサービス" size="wide" />
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">サンキョークリーンサービスの特徴</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-900">
                <li>1997年4月設立、東京都江東区の業者</li>
                <li>日本ペストコントロール協会加盟</li>
                <li>関東の6都県を中心に対応</li>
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
                      <td className="bg-white text-black border border-gray-300">東京都・神奈川県・千葉県・埼玉県・茨城県・栃木県を中心（一部地域・建物条件により異なる）</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">電話受付時間</th>
                      <td className="bg-white text-black border border-gray-300">年中無休 8:00〜20:00</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応可能な害獣</th>
                      <td className="bg-white text-black border border-gray-300">ネズミ・シロアリ・害虫のメニューを掲載。アライグマへの対応は問い合わせ時に確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">駆除最低料金</th>
                      <td className="bg-white text-black border border-gray-300">要見積もり（公式の料金表にアライグマの記載なし。2026年12月25日確認）</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">保証期間</th>
                      <td className="bg-white text-black border border-gray-300">見積もり時に確認</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">無料診断の有無</th>
                      <td className="bg-white text-black border border-gray-300">相談・調査・見積もりは無料</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">支払い方法</th>
                      <td className="bg-white text-black border border-gray-300">銀行振込・現金・クレジットカード・PayPay（カードとPayPayは工事当日または工事期間中の支払い）</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-black">◆サンキョークリーンサービスの口コミ</h4>
                <a href="https://www.google.com/search?q=サンキョークリーンサービス+アライグマ駆除+口コミ" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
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

          {/* 5. ハウスプロテクト */}
          <div className="mb-16 bg-white shadow-lg rounded-lg p-8 company-detail">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="rank">5</span>
                <h3 className="text-2xl font-bold text-black">ハウスプロテクト（アライグマ駆除）</h3>
              </div>
              <CompanyVisual id="/images/companies/house-protect.png" name="ハウスプロテクト" size="wide" />
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">ハウスプロテクトの特徴</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-900">
                <li>公式サイトに「Googleクチコミ件数は業界トップクラス」との記載（2024年2月時点・同社調べ。<a href="https://house-protect.net/" target="_blank" rel="noopener noreferrer" className="underline">出典：ハウスプロテクト公式サイト</a>、2026年11月3日確認）</li>
                <li>2300件以上の実績掲載</li>
                <li>最短即日対応</li>
              </ul>
            </div>

            <div className="text-center mb-6">
              <AffBanner slug="house-protect" />
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">◆ハウスプロテクトの基本情報</h4>
              <div className="overflow-x-auto">
                <table className="table w-full bg-white text-black border border-gray-300">
                  <tbody>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応エリア</th>
                      <td className="bg-white text-black border border-gray-300">関東・関西・東海・中国・四国</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">電話受付時間</th>
                      <td className="bg-white text-black border border-gray-300">24時間365日</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応可能な害獣</th>
                      <td className="bg-white text-black border border-gray-300">ネズミ・コウモリ・イタチなど害獣全般</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">駆除最低料金</th>
                      <td className="bg-white text-black border border-gray-300">要見積もり</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">保証期間</th>
                      <td className="bg-white text-black border border-gray-300">最長10年保証</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">無料診断の有無</th>
                      <td className="bg-white text-black border border-gray-300">相談・調査・見積もりは無料</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">支払い方法</th>
                      <td className="bg-white text-black border border-gray-300">現金・銀行振込・クレジットカード</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-black">◆ハウスプロテクトの口コミ</h4>
                <a href="https://www.google.com/search?q=ハウスプロテクト+アライグマ駆除+口コミ" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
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
              <AffText slug="house-protect" variant="button" label="ハウスプロテクトの公式サイトで無料相談" />
            </div>
          </div>

          {/* 6. 害獣駆除110番 */}
          <div className="mb-16 bg-white shadow-lg rounded-lg p-8 company-detail">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="rank">6</span>
                <h3 className="text-2xl font-bold text-black">害獣駆除110番（アライグマ駆除）</h3>
              </div>
              <CompanyVisual id="name-only" name="害獣駆除110番" size="wide" />
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">害獣駆除110番の特徴</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-900">
                <li>東証上場企業運営</li>
                <li>累計相談500万件以上の実績</li>
                <li>全国対応で地域を問わず利用可能</li>
              </ul>
            </div>

            <div className="text-center mb-6">
              <a href="#" className="btn btn-primary btn-lg">
                24時間365日・通話無料<br />
                無料相談はこちら
              </a>
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">◆害獣駆除110番の基本情報</h4>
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
                      <th className="bg-gray-800 text-white border border-gray-300">対応可能な害獣</th>
                      <td className="bg-white text-black border border-gray-300">ネズミ・コウモリ・イタチなど害獣全般</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">駆除最低料金</th>
                      <td className="bg-white text-black border border-gray-300">要見積もり</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">保証期間</th>
                      <td className="bg-white text-black border border-gray-300">施工業者による</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">無料診断の有無</th>
                      <td className="bg-white text-black border border-gray-300">相談・調査・見積もりは無料</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">支払い方法</th>
                      <td className="bg-white text-black border border-gray-300">現金・銀行振込・クレジットカード</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-black">◆害獣駆除110番の口コミ</h4>
                <a href="https://www.google.com/search?q=害獣駆除110番+アライグマ駆除+口コミ" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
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

          {/* 7. 害獣プロテック */}
          <div className="mb-16 bg-white shadow-lg rounded-lg p-8 company-detail">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="rank">7</span>
                <h3 className="text-2xl font-bold text-black">害獣プロテック（アライグマ駆除）</h3>
              </div>
              <CompanyVisual id="/images/companies/protec.png" name="害獣プロテック" size="wide" />
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">害獣プロテックの特徴</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-900">
                <li>「工務店歴50年以上のプロ」が駆除と再発防止施工を担当（公式サイトの記載・2026年11月3日確認）</li>
                <li>最短30分で対応</li>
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
                      <td className="bg-white text-black border border-gray-300">関東・東北・関西・東海・北陸・中国・九州</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">電話受付時間</th>
                      <td className="bg-white text-black border border-gray-300">24時間365日</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応可能な害獣</th>
                      <td className="bg-white text-black border border-gray-300">ネズミ・コウモリ・イタチなど害獣全般</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">駆除最低料金</th>
                      <td className="bg-white text-black border border-gray-300">状況に応じて変動</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">保証期間</th>
                      <td className="bg-white text-black border border-gray-300">最長10年保証</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">無料診断の有無</th>
                      <td className="bg-white text-black border border-gray-300">相談・調査・見積もりは無料</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">支払い方法</th>
                      <td className="bg-white text-black border border-gray-300">現金・銀行振込・クレジットカード</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-black">◆害獣プロテックの口コミ</h4>
                <a href="https://www.google.com/search?q=害獣プロテック+アライグマ駆除+口コミ" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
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

          {/* 8. ラッター */}
          <div className="mb-16 bg-white shadow-lg rounded-lg p-8 company-detail">
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="rank">8</span>
                <h3 className="text-2xl font-bold text-black">ラッター（アライグマ駆除）</h3>
              </div>
              <CompanyVisual id="/images/companies/ratter.png" name="ラッター" size="wide" />
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">ラッターの特徴</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-900">
                <li>ネズミ駆除の専門業者</li>
                <li>最短10分で対応</li>
                <li>経験のあるスタッフによる施工</li>
              </ul>
            </div>

            <div className="text-center mb-6">
              <a href="#" className="btn btn-primary btn-lg">
                9:00〜21:00受付・不定休<br />
                無料相談はこちら
              </a>
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-lg text-black mb-3">◆ラッターの基本情報</h4>
              <div className="overflow-x-auto">
                <table className="table w-full bg-white text-black border border-gray-300">
                  <tbody>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応エリア</th>
                      <td className="bg-white text-black border border-gray-300">東京・神奈川・埼玉・千葉（埼玉県のほかは、対応する市区の指定あり）</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">電話受付時間</th>
                      <td className="bg-white text-black border border-gray-300">9:00〜21:00（不定休）</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">対応可能な害獣</th>
                      <td className="bg-white text-black border border-gray-300">ネズミ（ほかの害獣も相談可。害虫の駆除は公式サイトに記載なし）</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">駆除最低料金</th>
                      <td className="bg-white text-black border border-gray-300">基本料金なし。作業例は4,980円〜18,000円（公式サイト、2026年12月28日確認）</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">保証期間</th>
                      <td className="bg-white text-black border border-gray-300">最長5年の無料アフターフォロー（年2回の無料点検つき）</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">無料診断の有無</th>
                      <td className="bg-white text-black border border-gray-300">相談・調査・見積もりは無料</td>
                    </tr>
                    <tr>
                      <th className="bg-gray-800 text-white border border-gray-300">支払い方法</th>
                      <td className="bg-white text-black border border-gray-300">公式サイトに記載なし</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-black">◆ラッターの口コミ</h4>
                <a href="https://www.google.com/search?q=ラッター+アライグマ駆除+口コミ" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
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
        </div>
      </section>

      {/* アライグマの特徴 */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="heading-primary text-center">アライグマの特徴</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {types.map((type) => (
              <div key={type.name} className="card bg-white shadow-xl">
                <div className="card-body">
                  <h3 className="card-title text-2xl">{type.name}</h3>
                  <div className={`badge ${type.color} badge-lg h-auto py-1`}>{type.label}</div>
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
                  <Cite ids={type.src} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 被害事例 */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="heading-primary text-center">アライグマによる被害</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {damages.map((damage, idx) => (
              <div key={idx} className="card bg-white shadow-xl">
                <div className="card-body">
                  <h3 className="card-title text-xl text-center justify-center">{damage.category}</h3>
                  <ul className="space-y-3 mt-4">
                    {damage.examples.map((example, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mark mark-warn" aria-hidden="true"></span>
                        <span className="text-sm">{example}</span>
                      </li>
                    ))}
                  </ul>
                  <Cite ids={damage.src} />
                </div>
              </div>
            ))}
          </div>
          <div className="alert alert-error mt-8 shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h3 className="font-bold">アライグマを見かけた場合の対応</h3>
              <p className="text-sm">
                アライグマは外来生物法にもとづく特定外来生物に指定されています。飼養・保管・運搬や野外への放出は原則として禁止されており、野外で捕まえた個体を持ち帰ることも運搬にあたるため禁止されています。捕獲は、外来生物法にもとづく防除、または鳥獣保護管理法にもとづく許可を受けて行う必要があります。被害がある場合は、お住まいの市区町村の担当窓口に、防除の実施状況や相談先をご確認ください。
              </p>
              <Cite ids={["egov_gairai", "env_kisei", "egov_choju", "env_tebiki"]} />
            </div>
          </div>
        </div>
      </section>

      {/* アライグマ駆除が難しい理由 */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="heading-primary text-center">アライグマ駆除が難しい理由</h2>
          <div className="space-y-6">
            {difficulties.map((item, idx) => (
              <div key={idx} className="card bg-white shadow-xl">
                <div className="card-body">
                  <div className="flex items-center gap-4">
                    <div className="badge badge-error badge-lg">{idx + 1}</div>
                    <h3 className="card-title text-xl">{item.title}</h3>
                  </div>
                  <p className="text-gray-700 mt-2">{item.description}</p>
                  <Cite ids={item.src} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 駆除方法 */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="heading-primary text-center">アライグマ駆除の方法</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {methods.map((method) => (
              <div key={method.name} className="card bg-white shadow-xl">
                <div className="card-body">
                  <h3 className="card-title text-xl text-primary">{method.name}</h3>
                  <div className="badge badge-lg badge-neutral h-auto py-1">{method.label}</div>
                  <p className="text-gray-700 mt-4">{method.description}</p>

                  <div className="mt-4">
                    <h4 className="font-bold text-sm mb-2 text-success">メリット</h4>
                    <ul className="list-disc list-inside space-y-1">
                      {method.pros.map((pro, i) => (
                        <li key={i} className="text-xs">{pro}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4">
                    <h4 className="font-bold text-sm mb-2 text-error">デメリット・留意点</h4>
                    <ul className="list-disc list-inside space-y-1">
                      {method.cons.map((con, i) => (
                        <li key={i} className="text-xs">{con}</li>
                      ))}
                    </ul>
                  </div>
                  {method.src.length > 0 && <Cite ids={method.src} />}
                </div>
              </div>
            ))}
          </div>
          <div className="alert alert-success shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h3 className="font-bold">対策の組み合わせ</h3>
              <p className="text-sm">
                建物内の被害では、侵入経路の特定と封鎖を基本に、法令にもとづく捕獲や清掃・消毒を組み合わせて計画します。捕獲の手続きや自治体の支援内容は地域により異なるため、事前にお住まいの市区町村にご確認ください。
              </p>
              <Cite ids={["env_tebiki", "maff_hokaku"]} />
            </div>
          </div>
        </div>
      </section>

      {/* 業者に依頼する前に確認すること */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="heading-primary text-center">業者に依頼する前に確認すること</h2>
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <ol className="space-y-5">
                {beforeRequest.map((item, idx) => (
                  <li key={idx}>
                    <h3 className="font-bold text-lg">{idx + 1}. {item.title}</h3>
                    <p className="text-gray-700 mt-1">{item.description}</p>
                    {idx === 0 && <Cite ids={["env_tebiki"]} checked="2026年12月29日" />}
                  </li>
                ))}
              </ol>
              <p className="text-sm text-gray-700 mt-6">
                法令の運用や自治体の支援内容は地域により異なります。ご利用前に、お住まいの都道府県・市区町村の公式サイトにて最新情報をご確認ください。
              </p>
            </div>
          </div>

          <div className="mt-10">
            <h3 className="font-bold text-lg mb-3">出典</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
              {sourceList.map((id) => (
                <li key={id}>
                  <a href={SOURCES[id].url} target="_blank" rel="nofollow noopener" className="underline">
                    {SOURCES[id].label}
                  </a>
                  （2026年10月17日確認）
                </li>
              ))}
            </ul>
            <p className="text-xs text-gray-500 mt-2">
              当サイトでは、本ページの特徴・被害・法令に関する記述を上記の公式資料にもとづいて掲載しています。
            </p>
          </div>
        </div>
      </section>

      {/* 料金相場 */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="heading-primary text-center">アライグマ駆除の料金の確かめ方</h2>
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <p className="text-gray-700">
                駆除の作業内容や料金は、建物の大きさや構造、被害の状況によって異なります。広告の「〇〇円から」「基本料金□□円」といった表示の料金で依頼できるとは限らないため、作業の前に見積書を受け取り、作業内容と金額を確認してから依頼してください。複数の業者から見積もりを取って比べること、納得できない請求はその場で支払わずに消費者ホットライン「188」に相談することが勧められています。
              </p>
              <p className="text-xs text-gray-600 mt-2">
                出典：<a href="https://www.kokusen.go.jp/news/data/n-20250304_1.html" target="_blank" rel="nofollow noopener" className="underline">国民生活センター「【広告の格安料金に要注意！】作業後に高額請求する害虫駆除トラブル」（2025年3月4日公表）</a>（2026年10月26日確認）
              </p>
            </div>
          </div>
          <p className="text-sm text-gray-300 mt-4 text-center">
            ※ 被害の程度や建物の構造、侵入口の数によって料金は変動します。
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
              <div className="alert alert-warning mt-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <div>
                  <h4 className="font-bold text-sm">保証内容の確認</h4>
                  <p className="text-xs">侵入口の封鎖に漏れがあると、別の隙間から侵入が続くことがあります。保証の対象（再侵入時の再施工の有無など）と期間を、見積もりの段階で書面にてご確認ください。</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 地域別リンク */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="heading-primary text-center">地域別のアライグマ駆除業者</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {areas.map((area) => (
              <Link
                key={area.name}
                href={area.href}
                className="card bg-white shadow-lg hover:shadow-xl transition-shadow border-2 border-base-300 hover:border-primary"
              >
                <div className="card-body items-center text-center">
                  <h3 className="card-title text-xl">{area.name}でアライグマ駆除</h3>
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
              アライグマ駆除のご相談について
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
  );
}
