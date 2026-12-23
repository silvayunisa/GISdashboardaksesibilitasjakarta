import { useState } from "react";
import { Card, CardTitle, Icon } from "./ui.jsx";
import { PAL, KAT, fmt, pct } from "./data.js";

const cols = (metode) => [
  { k: "rank", t: "#", n: 1, g: (p) => p.peringkat },
  { k: "nama", t: "Kecamatan", g: (p) => p.nama_wil },
  { k: "kota", t: "Kota", g: (p) => p.kota.replace("Jakarta ", "Jak. ") },
  { k: "buf", t: "Buffer", n: 1, g: (p) => p.persen_terlayani, f: (v) => pct(v) },
  { k: "sa", t: "Serv. area", n: 1, g: (p) => p.persen_sa, f: (v) => pct(v) },
  { k: "tidak", t: `Di luar jangkauan (${metode === "buffer" ? "buffer" : "serv. area"})`, n: 1, g: (p) => (metode === "buffer" ? p.pop_tidak : p.penduduk - p.pop_sa), f: fmt.n0 },
  { k: "kat", t: "Prioritas", g: (p) => KAT.indexOf(p.kategori) },
];

export default function DataTable({ rows, sel, onSelect, theme, metode }) {
  const COLS = cols(metode);
  const [sort, setSort] = useState({ k: "buf", d: 1 });
  const [q, setQ] = useState("");
  const c = COLS.find((x) => x.k === sort.k);
  const R = rows.filter((p) => !q || p.nama_wil.toLowerCase().includes(q.toLowerCase())).sort((a, b) => {
    const A = c.g(a), B = c.g(b);
    return (typeof A === "string" ? A.localeCompare(B) : A - B) * sort.d;
  });
  return (
    <Card id="tabel" className="scroll-mt-6 p-5 lg:col-span-12">
      <CardTitle no="3" right={
        <label className="flex items-center gap-2 rounded-full border-[1.5px] border-line bg-card px-3 py-1.5">
          <Icon name="search" className="h-4 w-4 text-ink-2" />
          <span className="sr-only">Cari kecamatan</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari kecamatan" className="w-40 bg-transparent text-[13px] outline-none placeholder:text-ink-3" />
        </label>
      }>Daftar kecamatan</CardTitle>
      <div className="scroll-thin max-h-[470px] overflow-auto rounded-xl border-[1.5px] border-line">
        <table className="w-full border-collapse text-[13px]">
          <thead>
            <tr>
              {COLS.map((x) => (
                <th key={x.k} onClick={() => setSort({ k: x.k, d: sort.k === x.k ? -sort.d : 1 })}
                  aria-sort={sort.k === x.k ? (sort.d > 0 ? "ascending" : "descending") : undefined}
                  className={`sticky top-0 z-[1] cursor-pointer select-none whitespace-nowrap border-b-[1.5px] border-line bg-sky px-3 py-2.5 font-mono text-[10.5px] font-bold uppercase ${x.n ? "text-right" : "text-left"}`}>
                  {x.t}{sort.k === x.k ? (sort.d > 0 ? " ↑" : " ↓") : ""}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {R.map((p) => (
              <tr key={p.kode_wil} onClick={() => { onSelect(p.kode_wil); document.getElementById("peta")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
                className={`cursor-pointer border-b border-line/15 hover:bg-soft ${sel === p.kode_wil ? "bg-sun/40" : ""}`}>
                {COLS.map((x) => (
                  <td key={x.k} className={`whitespace-nowrap px-3 py-2.5 ${x.n ? "text-right font-mono text-[12.5px]" : ""} ${x.k === "nama" ? "font-bold" : ""}`}>
                    {x.k === "kat" ? (
                      <span className="inline-flex items-center gap-1.5">
                        <i className="h-2.5 w-2.5 rounded-full border border-line" style={{ background: PAL[theme].kategori[p.kategori] }} />
                        {p.kategori.replace("Prioritas ", "")}
                      </span>
                    ) : x.f ? x.f(x.g(p)) : x.g(p)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
