import { Card, Sticker, Tape } from "./ui.jsx";
import { PAL, KAT, fmt, pct } from "./data.js";

const Bar = ({ l, v, c }) => (
  <div className="my-3">
    <div className="flex justify-between text-[12.5px] font-semibold text-ink-2"><span>{l}</span><b className="font-mono text-ink">{pct(v)}</b></div>
    <div className="mt-1.5 h-3 overflow-hidden rounded-full border-[1.5px] border-line bg-card">
      <div className="h-full rounded-full" style={{ width: `${Math.min(v, 100)}%`, background: c }} />
    </div>
  </div>
);
const Stat = ({ l, v }) => (
  <div className="rounded-xl border-[1.5px] border-line bg-card px-3 py-2.5">
    <div className="font-mono text-[10.5px] uppercase text-ink-2">{l}</div>
    <div className="text-[18px] font-extrabold">{v}</div>
  </div>
);

export default function DetailCard({ rows, all, kota, sel, onSelect, sum, theme, metode }) {
  const p = all.find((x) => x.kode_wil === sel);
  const luar = (x) => (metode === "buffer" ? x.pop_tidak : x.penduduk - x.pop_sa);
  const met = metode === "buffer" ? "buffer" : "service area";
  return (
    <Card sky className="relative p-6 lg:col-span-4">
      <Tape className="-top-3 left-8" rotate={-5} />
      {!p ? (
        <>
          <Sticker tone="peri" rotate={-2}>Ringkasan</Sticker>
          <h2 className="mt-3 font-display text-[30px] leading-none tracking-[-0.03em]">{kota === "Semua" ? "DKI Jakarta" : kota}</h2>
          <Bar l="Terlayani · buffer" v={sum.pb} c="var(--color-s1)" />
          <Bar l="Terlayani · service area" v={sum.ps} c="var(--color-s2)" />
          <div className="mt-4 font-mono text-[11px] font-bold uppercase text-ink-2">Warga di luar jangkauan terbanyak ({met})</div>
          <ol className="mt-2 space-y-1.5">
            {[...rows].sort((a, b) => luar(b) - luar(a)).slice(0, 3).map((w, i) => (
              <li key={w.kode_wil} className="flex items-center gap-2 text-[13.5px]">
                <span className="grid h-5 w-5 place-items-center rounded-full border-[1.5px] border-line bg-sun font-mono text-[10px] font-bold text-[#1e1e1e]">{i + 1}</span>
                <button type="button" onClick={() => onSelect(w.kode_wil)} className="font-bold text-peri-ink underline decoration-2 underline-offset-2">{w.nama_wil}</button>
                <span className="ml-auto font-mono text-[12px]">{fmt.n0(luar(w))}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 font-hand text-[20px] font-bold leading-tight text-ink-2">psst… klik kecamatan di peta buat lihat detailnya ↗</p>
        </>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <Sticker tone="card">{p.kota}</Sticker>
            <span className="pill" style={{ background: PAL[theme].kategori[p.kategori], color: p.kategori === KAT[2] && theme === "dark" ? "#f4f3ee" : "#1e1e1e" }}>{p.kategori}</span>
          </div>
          <h2 className="mt-3 font-display text-[30px] leading-none tracking-[-0.03em]">{p.nama_wil}</h2>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Stat l={`Penduduk ${p.tahun_data}`} v={fmt.n0(p.penduduk)} />
            <Stat l="Jiwa/km²" v={fmt.n0(p.kepadatan)} />
            <Stat l={`Di luar jangkauan (${met})`} v={fmt.n0(luar(p))} />
            <Stat l="Peringkat terendah" v={`#${[...all].sort((a, b) => a.persen_terlayani - b.persen_terlayani).findIndex((x) => x.kode_wil === p.kode_wil) + 1} / 42`} />
          </div>
          <Bar l="Terlayani · buffer" v={p.persen_terlayani} c="var(--color-s1)" />
          <Bar l="Terlayani · service area" v={p.persen_sa} c="var(--color-s2)" />
          <button type="button" onClick={() => onSelect(p.kode_wil)} className="pill mt-2 bg-card !text-ink shadow-[var(--shadow-pop-sm)]">← kembali</button>
        </>
      )}
    </Card>
  );
}
