import { Sticker } from "./ui.jsx";

export default function FunFact() {
  return (
    <div className="relative lg:col-span-4">
      <div className="relative flex h-full rotate-[1.2deg] flex-col rounded-2xl border-[1.5px] border-line bg-sun p-6 text-[#1e1e1e] shadow-[var(--shadow-pop)]">
        <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-3 rounded-sm bg-pink/70" />
        <Sticker tone="pink" rotate={-4} className="mb-3">Fun Fact</Sticker>
        <p className="font-hand text-[30px] font-bold leading-[1.05]">
          Kalau diukur lewat jalan, bukan garis lurus, warga yang terlayani turun dari 76% jadi 54%!
        </p>
        <p className="mt-4 font-mono text-[11.5px] leading-relaxed">
          Koja satu-satunya kecamatan prioritas tinggi: sangat padat (±30.171 jiwa/km²) tapi baru 34,7% terlayani.
        </p>
        <div className="mt-auto flex flex-wrap items-end gap-2 pt-5">
          <span className="font-mono text-[11px] font-bold uppercase">Prioritas:</span>
          <Sticker tone="coral" rotate={-2}>1 tinggi</Sticker>
          <Sticker tone="card" rotate={1}>7 sedang</Sticker>
          <Sticker tone="peri" rotate={-1}>34 rendah</Sticker>
        </div>
      </div>
    </div>
  );
}
