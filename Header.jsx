import { Card, Sticker, Sparkle, RetroMonitor } from "./ui.jsx";
import { KOTA, pct } from "./data.js";

export default function Header({ kota, setKota, metode, setMetode, sum }) {
  const nilai = metode === "buffer" ? sum.pb : sum.ps;
  return (
    <Card className="relative overflow-hidden p-6 sm:p-8 lg:col-span-8">
      <Sparkle className="absolute left-4 top-4 h-7 w-7" />
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center gap-2 pl-6">
            <Sticker tone="mint" rotate={-3}>Status · data 2020–2021</Sticker>
            <Sticker tone="card" rotate={2}>42 kecamatan</Sticker>
          </div>
          <h1 className="hello text-[56px] sm:text-[78px] xl:text-[92px]">Hello, Jakarta!</h1>
          <p className="mt-4 max-w-[560px] text-[15px] leading-relaxed text-ink-2">
            Seberapa banyak warga yang bisa <b className="text-ink">jalan kaki</b> ke halte TransJakarta (≤ 500 m) atau stasiun KRL/MRT/LRT (≤ 800 m)?
            Dihitung per kecamatan dengan dua cara: <b className="text-ink">buffer</b> (garis lurus) dan <b className="text-ink">service area</b> (lewat jalan).
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <label className="relative">
              <span className="sr-only">Kota administrasi</span>
              <select value={kota} onChange={(e) => setKota(e.target.value)}
                className="cursor-pointer appearance-none rounded-full border-[1.5px] border-line bg-card py-2 pl-4 pr-9 text-[13px] font-bold text-ink shadow-[var(--shadow-pop-sm)]">
                <option value="Semua">Semua kota</option>
                {KOTA.map((k) => <option key={k}>{k}</option>)}
              </select>
              <span aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-ink-2">▾</span>
            </label>
            <div className="seg" role="radiogroup" aria-label="Metode">
              {[["buffer", "Buffer"], ["sa", "Service area"]].map(([v, l]) => (
                <button key={v} type="button" role="radio" aria-checked={metode === v} onClick={() => setMetode(v)}>{l}</button>
              ))}
            </div>
          </div>
        </div>
        <div className="relative mx-auto w-[150px] flex-none sm:w-[190px] md:mx-0 md:w-[210px]">
          <div className="absolute inset-x-6 bottom-1 h-10 rounded-[50%] border-[1.5px] border-line bg-mint/80" aria-hidden="true" />
          <RetroMonitor value={pct(nilai)} className="relative w-full" />
        </div>
      </div>
    </Card>
  );
}
