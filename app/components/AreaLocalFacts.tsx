import data from "@/app/data/areaFacts.json";

// 地域ページの「その自治体だけの公的な事実」。app/data/areaFacts.json を表示する。
// キーは "pest/{pestSlug}/{areaSlug}" か "agents/{brandSlug}/{areaSlug}"。データが無いページでは何も出さない。
// 件数・電話番号は、公式ページを CHECKED の日に開いて確認した値。更新時は公式を開き直して日付も直す。
const CHECKED = "2026年12月22日";

interface AreaFacts {
  title: string;
  checked?: string;
  blocks: {
    h3: string;
    paras: string[];
    table?: { head: string[]; rows: string[][] };
    sources: { label: string; url: string }[];
  }[];
}

// 電話番号が途中で改行されないようにする
function withTel(s: string) {
  return s
    .split(/(\d{2,5}-\d{1,4}-\d{3,4})/)
    .map((x, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{x}</span> : x));
}

export default function AreaLocalFacts({ id }: { id: string }) {
  const facts = (data as Record<string, AreaFacts>)[id];
  if (!facts) return null;
  return (
    <section id="local-facts" className="scroll-mt-20 mb-12">
      <h2 className="h2-sec">{facts.title}</h2>
      {facts.blocks.map((b) => (
        <div key={b.h3} className="mb-8">
          <h3 className="mb-3 text-lg font-bold text-slate-800">{b.h3}</h3>
          {b.paras.map((p) => (
            <p key={p.slice(0, 40)} className="text-slate-700 leading-loose mb-4">
              {withTel(p)}
            </p>
          ))}
          {b.table && (
            <div className="mb-3 overflow-x-auto">
              <table className="table w-full border border-slate-200 text-sm">
                <thead>
                  <tr className="bg-slate-800 text-white">
                    {b.table.head.map((h) => (
                      <th key={h} scope="col" className="border border-slate-300 whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.table.rows.map((r) => (
                    <tr key={r[0]}>
                      {r.map((c, i) => (
                        <td key={i} className="border border-slate-200 whitespace-nowrap">
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p className="text-xs text-slate-500 leading-relaxed">
            出典：
            {b.sources.map((s, i) => (
              <span key={s.url}>
                {i > 0 && "、"}
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">
                  {s.label}
                </a>
              </span>
            ))}
            （{facts.checked ?? CHECKED}確認）
          </p>
        </div>
      ))}
    </section>
  );
}
