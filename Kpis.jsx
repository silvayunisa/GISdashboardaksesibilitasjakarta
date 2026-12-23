import { Icon, Sticker } from "./ui.jsx";
import { fmt, pct, KAT } from "./data.js";

function Kpi({ tone, icon, label, value, unit, sub, sticker, rotate = 0 }) {
  const bg = { peri: "bg-peri text-white", pink: "bg-card", sun: "bg-card", mint: "bg-card" }[tone];
  const chip = { peri: "bg-white text-[#1e1e1e]", pink: "bg-pink text-white", sun: "bg-sun text-[#1e1e1e]", mint: "bg-mint text-white" }[tone];
  return (
    <div className={`card relative p-4 sm:p-5 ${bg}`} style={{ transform: `rotate(${rotate}deg)` }}>
      {sticker && <span className="absolute -top-3 right-4">{sticker}</span>}
      <div className={`mb-3 grid h-10 w-10 place-items-center rounded-xl border-[1.5px] border-line ${chip}`}>
        <Icon name={icon} />
      </div>
      <div className={`font-mono text-[11px] font-bold uppercase tracking-wide ${tone === "peri" ? "text-white/85" : "text-ink-2"}`}>{label}</div>
      <div className="mt-1 font-display text-[24px] leading-none tracking-[-0.03em] sm:text-[34px]">
        {value}
        {unit && <span className={`ml-1 font-body text-[14px] font-bold tracking-normal ${tone === "peri" ? "text-white/85" : "text-ink-2"}`}>{unit}</span>}
      </div>
      <div className={`mt-2 text-[12.5px] ${tone === "peri" ? "text-white/90" : "text-ink-2"}`}>{sub}</div>
    </div>
  );
}

export default function Kpis({ metode, sum, rows, nHalte, nSta, kota }) {
  const terl = metode === "buffer" ? sum.b : sum.s;
  const tinggi = rows.filter((p) => p.kategori === KAT[0]).length;
  const sedang = rows.filter((p) => p.kategori === KAT[1]).length;
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:col-span-12 lg:grid-cols-4">
      <Kpi tone="peri" icon="walk" label={`Terlayani · ${metode === "buffer" ? "buffer" : "service area"}`} value={pct((terl / sum.pend) * 100, 2)}
        sub={`${fmt.n0(terl)} dari ${fmt.n0(sum.pend)} jiwa`} rotate={-0.6}
        sticker={<Sticker tone="sun" rotate={4}>{kota === "Semua" ? "DKI" : kota.replace("Jakarta ", "Jak. ")}</Sticker>} />
      <Kpi tone="pink" icon="users" label={`Di luar jangkauan · ${metode === "buffer" ? "buffer" : "serv. area"}`} value={fmt.n0(sum.pend - terl)} unit="jiwa"
        sub={`${tinggi} prioritas tinggi · ${sedang} sedang`} />
      <Kpi tone="sun" icon="route" label="Efek jaringan jalan" value={`−${fmt.n2(sum.pb - sum.ps)}`} unit="poin"
        sub={`buffer ${pct(sum.pb)} → service area ${pct(sum.ps)}`} />
      <Kpi tone="mint" icon="bus" label="Titik layanan" value={nHalte == null ? "…" : fmt.n0(nHalte)} unit="halte"
        sub={`${nSta} stasiun KRL/MRT/LRT${kota === "Semua" ? " · area studi" : ""}`} rotate={0.5} />
    </div>
  );
}
