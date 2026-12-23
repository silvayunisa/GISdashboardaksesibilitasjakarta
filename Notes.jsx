import { Sticker } from "./ui.jsx";

const NOTES = [
  {
    tag: ["peri", "Cara hitung"], rot: -0.8, bg: "bg-card",
    body: "Buffer = lingkaran 500 m dari 4.524 halte bus dan 800 m dari 87 stasiun. Service area = jarak yang sama tapi lewat jaringan jalan pejalan kaki (tol dikeluarkan), koridor 30 m. Penduduk terlayani = penduduk × luas terjangkau ÷ luas kecamatan.",
  },
  {
    tag: ["coral", "Prioritas"], rot: 0.6, bg: "bg-sky",
    body: "Tinggi: kepadatan ≥ 22.862 jiwa/km² dan terlayani ≤ 71,6%. Sedang: kepadatan ≥ 18.762 jiwa/km² dan terlayani ≤ 90,4%. Sisanya rendah. Batas dari kuartil & median 42 kecamatan (metode buffer).",
  },
  {
    tag: ["pink", "Keterbatasan"], rot: -0.4, bg: "bg-card",
    body: "Halte yang dipakai adalah semua halte bus di OpenStreetMap (4.524 titik), bukan hanya TransJakarta: 3.821 bertag TransJakarta, 148 Mikrotrans, sisanya halte lain atau tanpa keterangan. Kelengkapan data OpenStreetMap bervariasi. Penduduk dianggap tersebar merata dalam kecamatan. Frekuensi layanan dan kondisi trotoar tidak dihitung. Data penduduk dari BPS (2020–2021); Kepulauan Seribu tidak dianalisis.",
  },
];

export default function Notes() {
  return (
    <div id="catatan" className="grid scroll-mt-6 grid-cols-1 gap-5 md:grid-cols-3 lg:col-span-12">
      {NOTES.map((n) => (
        <div key={n.tag[1]} className={`card ${n.bg} p-5`} style={{ transform: `rotate(${n.rot}deg)` }}>
          <Sticker tone={n.tag[0]} rotate={-2}>{n.tag[1]}</Sticker>
          <p className="mt-3 text-[13.5px] leading-relaxed text-ink-2">{n.body}</p>
        </div>
      ))}
    </div>
  );
}
