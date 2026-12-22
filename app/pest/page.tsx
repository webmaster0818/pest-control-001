import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumb from "@/app/components/Breadcrumb";
import { pestAreas } from "@/app/data/pestAreas";

const SITE = "https://gaichu-pro.com";

export const metadata: Metadata = {
  title: {
    absolute:
      "害虫・害獣から探す｜種類別の駆除ガイドとエリア別ページ一覧｜害虫・害獣駆除プロ比較ナビ",
  },
  description:
    "ゴキブリ・シロアリ・ネズミ・イタチ・ハクビシン・コウモリなど、害虫・害獣の種類別の駆除ガイドと、エリア別の比較ページをまとめた一覧です。被害の種類から該当するページをお探しいただけます。",
  alternates: { canonical: `${SITE}/pest` },
};

// app 直下に実在する単体ページのみを列挙している（ディレクトリを ls して作成）。
// ページを追加・削除したらこの配列も更新すること。
const animals: { href: string; name: string; note: string }[] = [
  { href: "/nezumi", name: "ネズミ", note: "天井裏の物音・糞尿・配線のかじり" },
  { href: "/itachi", name: "イタチ", note: "屋根裏への棲みつき・獣臭" },
  { href: "/hakubishin", name: "ハクビシン", note: "屋根裏・天井裏の棲みつき" },
  { href: "/araiguma", name: "アライグマ", note: "特定外来生物・家屋侵入" },
  { href: "/koumori", name: "コウモリ", note: "軒下・戸袋への棲みつき" },
  { href: "/tanuki", name: "タヌキ", note: "床下への棲みつき・ため糞" },
  { href: "/anaguma", name: "アナグマ", note: "床下の掘り返し・棲みつき" },
  { href: "/ten", name: "テン", note: "屋根裏への侵入・食害" },
  { href: "/chougai", name: "鳥害（ハト・カラス）", note: "糞害・巣作り・騒音" },
  { href: "/mukudori", name: "ムクドリ", note: "戸袋の巣・街路樹のねぐら・駆除の決まり" },
  { href: "/suzume", name: "スズメ", note: "屋根・換気口の巣・20mm以下の網" },
  { href: "/hiyodori", name: "ヒヨドリ", note: "庭の果実と葉物の食害・庭木の巣" },
  { href: "/tsubame", name: "ツバメ", note: "巣を撤去できる時期・許可・糞の受け方" },
  { href: "/mogura", name: "モグラ", note: "捕獲の許可・庭の通り道の遮断" },
  { href: "/nutria", name: "ヌートリア", note: "水辺の畑の被害・捕獲の許可・侵入防止柵" },
  { href: "/taiwanrisu", name: "タイワンリス", note: "捕獲の届出・庭木と戸袋の被害" },
];

const insects: { href: string; name: string; note: string }[] = [
  { href: "/gokiburi", name: "ゴキブリ", note: "飲食店・住宅での発生と予防" },
  { href: "/shiroari", name: "シロアリ", note: "木部の食害・羽アリ" },
  { href: "/hachi", name: "ハチ", note: "スズメバチ・アシナガバチの巣" },
  { href: "/ari", name: "アリ", note: "イエヒメアリ・ルリアリ" },
  { href: "/dani", name: "ダニ", note: "ダニ・マダニ・ツツガムシ" },
  { href: "/tokojirami", name: "トコジラミ", note: "南京虫・吸血被害" },
  { href: "/mukade", name: "ムカデ・ゲジゲジ", note: "屋内侵入・咬傷" },
  { href: "/kemushi", name: "毛虫", note: "チャドクガ・イラガ" },
  { href: "/kamemushi", name: "カメムシ", note: "大量発生時の対策" },
  { href: "/shibanmushi", name: "シバンムシ", note: "畳・木材・乾物の食害" },
  { href: "/chatatemushi", name: "チャタテムシ", note: "湿気・カビによる大量発生" },
  { href: "/nomi", name: "ノミ", note: "室内・ペット・庭の発生源" },
  { href: "/katsuobushimushi", name: "カツオブシムシ", note: "衣類・じゅうたん・乾物の食害" },
  { href: "/yasude", name: "ヤスデ", note: "大量発生・壁を登る侵入の対策" },
  { href: "/hae", name: "ハエ・コバエ", note: "生ごみ・排水口などの発生源" },
  { href: "/kumo", name: "クモ", note: "アシダカグモ・セアカゴケグモ" },
  { href: "/kikuimushi", name: "ヒラタキクイムシ", note: "床・家具の小さな穴と木の粉" },
  { href: "/shimi", name: "シミ（紙魚）", note: "本・壁紙・衣類を食べる銀色の虫" },
  { href: "/choubae", name: "チョウバエ", note: "風呂場・排水口の汚泥からの発生" },
  { href: "/kokuzoumushi", name: "コクゾウムシ", note: "米びつ・穀物の虫" },
  { href: "/yusurika", name: "ユスリカ", note: "蚊柱・洗濯物への付着" },
  { href: "/meiga", name: "ノシメマダラメイガ", note: "米・小麦粉・菓子に出る小さな蛾" },
  { href: "/nukaka", name: "ヌカカ", note: "網戸を通り抜ける1〜2mmの吸血する虫" },
  { href: "/maimaiga", name: "マイマイガ", note: "大量発生・壁の卵塊の取り除き方" },
  { href: "/yamabiru", name: "ヤマビル", note: "山林・里山での吸血の予防と環境整備" },
  { href: "/takaradani", name: "タカラダニ", note: "ベランダ・外壁に出る赤いダニ" },
  { href: "/arigatabachi", name: "アリガタバチ", note: "シバンムシに寄生するアリに似たハチ" },
  { href: "/yakedomushi", name: "やけど虫", note: "アオバアリガタハネカクシの見分け方と侵入対策" },
  { href: "/tobimushi", name: "トビムシ", note: "湿った場所に群れる1〜2mmの跳ねる虫" },
  { href: "/yokozunasashigame", name: "ヨコヅナサシガメ", note: "桜の幹の集団越冬・刺される場合" },
  { href: "/mizuabu", name: "アメリカミズアブ", note: "トイレ・生ごみ・堆肥に出る幼虫" },
  { href: "/himemakimushi", name: "ヒメマキムシ", note: "カビを食べる1〜2mmの甲虫" },
  { href: "/kurobanekinokobae", name: "クロバネキノコバエ", note: "朝に大量発生する1〜2mmの黒い虫" },
  { href: "/kokunusutomodoki", name: "コクヌストモドキ", note: "小麦粉などの粉類に出る赤褐色の甲虫" },
  { href: "/argentineari", name: "アルゼンチンアリ", note: "行列で家に入る特定外来生物・ベイト剤" },
  { href: "/torisashidani", name: "トリサシダニ", note: "鳥の巣から室内に入る吸血性のダニ" },
  { href: "/mamezoumushi", name: "マメゾウムシ", note: "小豆・いんげんなど乾燥豆の丸い穴" },
  { href: "/koiga", name: "イガ・コイガ", note: "衣類に穴をあける幼虫と小さな蛾" },
  { href: "/kebae", name: "ケバエ", note: "春の黒い虫と落ち葉に群れる幼虫" },
  { href: "/nokogirihiratamushi", name: "ノコギリヒラタムシ", note: "粉・菓子・穀類に出る3mmの平たい虫" },
  { href: "/hyouhonmushi", name: "ヒョウホンムシ", note: "クモに間違われる丸い赤褐色の甲虫" },
  { href: "/bakuga", name: "バクガ", note: "籾・玄米・麦の粒の中で育つ蛾" },
  { href: "/gaganbo", name: "ガガンボ", note: "蚊に似た大きな虫・血は吸わない" },
  { href: "/zatoumushi", name: "ザトウムシ", note: "クモに似た脚の長い生きもの・毒はない" },
  { href: "/kougaibiru", name: "コウガイビル", note: "頭が扇形の細長い生きもの・血は吸わない" },
  { href: "/gomimushi", name: "ゴミムシ", note: "夜に地面を歩く甲虫・刺激のある液に注意" },
  { href: "/kometsukimushi", name: "コメツキムシ", note: "ひっくり返ると跳ねる細長い甲虫" },
];

export default function PestIndexPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { label: "害虫・害獣駆除プロ比較ナビ", href: "/" },
          { label: "害虫・害獣から探す" },
        ]}
      />

      <article className="bg-white">
        <header className="bg-gradient-to-br from-slate-800 to-slate-900 text-white">
          <div className="mx-auto max-w-4xl px-4 py-10 md:py-14">
            <p className="text-sm tracking-widest text-amber-300 mb-3">
              種類から探す
            </p>
            <h1 className="font-bold text-2xl md:text-4xl leading-relaxed mb-4">
              害虫・害獣から探す
            </h1>
            <p className="text-slate-200 leading-relaxed">
              害獣・害虫の種類ごとの駆除ガイドと、エリア別の比較ページをまとめました。被害の内容から該当するページを選んでください。
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-4xl px-4 py-8 md:py-12">
          <section id="animals" className="scroll-mt-20 mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 border-l-4 border-amber-500 pl-4 mb-5">
              害獣から探す
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {animals.map((a) => (
                <Link
                  key={a.href}
                  href={a.href}
                  className="rounded-2xl border border-slate-200 p-5 hover:shadow-md hover:border-amber-300 transition"
                >
                  <p className="font-bold text-slate-800">{a.name}駆除</p>
                  <p className="text-xs text-slate-500 mt-1">{a.note}</p>
                </Link>
              ))}
            </div>
          </section>

          <section id="insects" className="scroll-mt-20 mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 border-l-4 border-amber-500 pl-4 mb-5">
              害虫から探す
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {insects.map((a) => (
                <Link
                  key={a.href}
                  href={a.href}
                  className="rounded-2xl border border-slate-200 p-5 hover:shadow-md hover:border-amber-300 transition"
                >
                  <p className="font-bold text-slate-800">{a.name}駆除</p>
                  <p className="text-xs text-slate-500 mt-1">{a.note}</p>
                </Link>
              ))}
            </div>
          </section>

          <section id="area" className="scroll-mt-20 mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 border-l-4 border-amber-500 pl-4 mb-5">
              エリア × 種別で探す
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-5">
              法令・自治体窓口・対応業者をエリア単位で整理したページです。
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {pestAreas.map((p) => (
                <Link
                  key={`${p.pestSlug}-${p.areaSlug}`}
                  href={`/pest/${p.pestSlug}/${p.areaSlug}`}
                  className="rounded-2xl border border-slate-200 p-5 hover:shadow-md hover:border-amber-300 transition"
                >
                  <p className="font-bold text-slate-800">
                    {p.areaName}の{p.pestName}駆除
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {p.pestSlug === "termite" ? "県・市の記載・相談先" : "捕獲の許可・相談窓口・対応業者"}
                  </p>
                </Link>
              ))}
              <Link
                href="/pest/cockroach/tokyo"
                className="rounded-2xl border border-slate-200 p-5 hover:shadow-md hover:border-amber-300 transition"
              >
                <p className="font-bold text-slate-800">
                  東京都のゴキブリ駆除
                </p>
                <p className="text-xs text-slate-500 mt-1">料金相場・業者比較</p>
              </Link>
              <Link
                href="/pest/nezumi/tokyo"
                className="rounded-2xl border border-slate-200 p-5 hover:shadow-md hover:border-amber-300 transition"
              >
                <p className="font-bold text-slate-800">東京都のネズミ駆除</p>
                <p className="text-xs text-slate-500 mt-1">料金相場・業者比較</p>
              </Link>
              <Link
                href="/pest/termite/tokyo"
                className="rounded-2xl border border-slate-200 p-5 hover:shadow-md hover:border-amber-300 transition"
              >
                <p className="font-bold text-slate-800">
                  東京都のシロアリ駆除
                </p>
                <p className="text-xs text-slate-500 mt-1">料金相場・業者比較</p>
              </Link>
              <Link
                href="/pest/wasp/tokyo"
                className="rounded-2xl border border-slate-200 p-5 hover:shadow-md hover:border-amber-300 transition"
              >
                <p className="font-bold text-slate-800">東京都のハチ駆除</p>
                <p className="text-xs text-slate-500 mt-1">料金相場・業者比較</p>
              </Link>
              <Link
                href="/pest/dani/tokyo"
                className="rounded-2xl border border-slate-200 p-5 hover:shadow-md hover:border-amber-300 transition"
              >
                <p className="font-bold text-slate-800">東京都のダニ駆除</p>
                <p className="text-xs text-slate-500 mt-1">料金相場・業者比較</p>
              </Link>
            </div>
          </section>

          <section id="related" className="scroll-mt-20">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 border-l-4 border-amber-500 pl-4 mb-5">
              関連ページ
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link
                href="/agents"
                className="rounded-2xl border border-slate-200 p-5 hover:shadow-md hover:border-amber-300 transition"
              >
                <p className="font-bold text-slate-800">駆除業者を比較</p>
                <p className="text-xs text-slate-500 mt-1">
                  掲載業者の口コミ・料金
                </p>
              </Link>
              <Link
                href="/price"
                className="rounded-2xl border border-slate-200 p-5 hover:shadow-md hover:border-amber-300 transition"
              >
                <p className="font-bold text-slate-800">料金相場</p>
                <p className="text-xs text-slate-500 mt-1">種類別の費用の目安</p>
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
