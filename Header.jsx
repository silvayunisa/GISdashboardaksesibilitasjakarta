import { Card, Sticker, Sparkle, RetroMonitor } from "./ui.jsx";
import { KOTA, pct } from "./data.js";

function Monitor({ nilai, className = "" }) {
  return (
    <div className={`relative w-[160px] flex-none sm:w-[190px] md:w-[210px] ${className}`}>
      <div className="absolute inset-x-6 bottom-1 h-10 rounded-[50%] border-[1.5px] border-line bg-mint/80" aria-hidden="true" />
      <RetroMonitor value={pct(nilai)} className="relative w-full" />
    </div>
  );
}

export default function Header({ kota, setKota, metode, setMetode, sum }) {
  const nilai = metode === "buffer" ? sum.pb : sum.ps;
  return (
    <Card id="ringkasan" className="relative scroll-mt-6 overflow-hidden p-6 sm:p-8 lg:col-span-8">
      <Sparkle className="absolute left-4 top-4 h-7 w-7" />
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center gap-2 pl-6">
            <Sticker tone="mint">Status · data 2020–2021</Sticker>
            <Sticker tone="card">42 kecamatan</Sticker>
          </div>
          <h1 className="hello text-[56px] sm:text-[78px] xl:text-[92px]">Hello, Jakarta!</h1>
          <p className="mt-4 max-w-[560px] text-[15px] leading-relaxed text-ink-2">
            Seberapa banyak warga yang bisa jalan kaki ke halte bus (≤ 500 m) atau stasiun KRL/MRT/LRT (≤ 800 m)?
            Dihitung per kecamatan dengan dua cara: buffer (garis lurus) dan service area (lewat jalan).
          </p>

          {/* HP: monitor di atas pilihan kota & metode */}
          <Monitor nilai={nilai} className="mx-auto mt-6 md:hidden" />

          <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-5">
            <label className="relative w-full sm:w-auto">
              <span className="sr-only">Kota administrasi</span>
              <select value={kota} onChange={(e) => setKota(e.target.value)}
                className="w-full cursor-pointer appearance-none rounded-full border-[1.5px] border-line bg-card py-2 pl-4 pr-9 text-[13px] font-semibold text-ink shadow-[var(--shadow-pop-sm)]">
                <option value="Semua">Semua kota</option>
                {KOTA.map((k) => <option key={k}>{k}</option>)}
              </select>
              <span aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-ink-2">▾</span>
            </label>
            <div className="seg w-full sm:w-auto" role="radiogroup" aria-label="Metode">
              {[["buffer", "Buffer"], ["sa", "Service area"]].map(([v, l]) => (
                <button key={v} type="button" role="radio" aria-checked={metode === v} onClick={() => setMetode(v)} className="flex-1 sm:flex-none">{l}</button>
              ))}
            </div>
          </div>
        </div>

        {/* Laptop: monitor di kanan */}
        <Monitor nilai={nilai} className="hidden md:block" />
      </div>
    </Card>
  );
}
