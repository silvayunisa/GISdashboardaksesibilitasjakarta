import { Sticker } from "./ui.jsx";

export default function FunFact() {
  return (
    <div className="relative lg:col-span-4">
      <div className="relative flex h-full flex-col rounded-2xl border-[1.5px] border-line bg-sun p-6 pt-7 text-[#1e1e1e] shadow-[var(--shadow-pop)]">
        <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rounded-sm bg-pink/70" />
        <Sticker tone="pink" className="self-start">Fun Fact</Sticker>
        <p className="mt-4 font-hand text-[27px] font-bold leading-[1.15]">
          Kalau diukur lewat jalan, bukan garis lurus, warga yang terlayani turun dari 76% jadi 54%!
        </p>
        <p className="mt-4 text-[14px] leading-relaxed text-[#3a3833]">
          Koja satu-satunya kecamatan prioritas tinggi: sangat padat (±30.171 jiwa/km²) tetapi baru 34,7% warganya terlayani.
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
          <span className="font-mono text-[11px] font-bold uppercase">Prioritas</span>
          <Sticker tone="coral">1 tinggi</Sticker>
          <Sticker tone="card">7 sedang</Sticker>
          <Sticker tone="peri">34 rendah</Sticker>
        </div>
      </div>
    </div>
  );
}
