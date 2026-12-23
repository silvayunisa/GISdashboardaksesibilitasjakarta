import { Card, Sticker, Tape } from "./ui.jsx";

const KESIMPULAN = [
  "Dengan metode buffer, 76,10% penduduk DKI (±8,17 juta jiwa) berada dalam jarak jalan kaki ke halte bus atau stasiun. Jika jarak diukur lewat jaringan jalan, angkanya turun menjadi 54,15%. Jangkauan sebenarnya lebih rendah daripada yang terlihat di peta buffer.",
  "Jangkauan timpang antarkota: Jakarta Pusat 95,65% terlayani, sedangkan Jakarta Utara 54,41% dan Jakarta Barat 65,45% (buffer).",
  "Kecamatan pinggiran utara dan barat paling tertinggal: Kalideres 28,96% (±305.894 jiwa di luar jangkauan), Cilincing 30,66%, dan Koja 34,67%.",
  "Koja satu-satunya kecamatan prioritas tinggi: sangat padat (±30.171 jiwa/km²) tetapi kurang terlayani. Tujuh kecamatan lain masuk prioritas sedang.",
];

const REKOMENDASI = [
  "Dahulukan penambahan halte atau rute pengumpan (misalnya Mikrotrans) di Koja, lalu di Kalideres dan Cilincing yang memiliki warga di luar jangkauan terbanyak.",
  "Perbaiki akses pejalan kaki (penyeberangan, jalan tembus, trotoar) di kecamatan dengan selisih metode besar, seperti Pademangan (33,1 poin) dan Cempaka Putih (31,0 poin). Halte di sana dekat secara garis lurus tetapi sulit dicapai lewat jalan.",
  "Untuk tujuh kecamatan prioritas sedang (Cengkareng, Kebon Jeruk, Kemayoran, Kramat Jati, Palmerah, Pancoran, Pesanggrahan), evaluasi sebaran halte yang ada sebelum menambah titik baru.",
  "Analisis lanjutan sebaiknya memasukkan frekuensi layanan, data penduduk yang lebih rinci dan terbaru, serta pengecekan lapangan untuk kelengkapan data OpenStreetMap.",
];

function List({ items, tone }) {
  return (
    <ol className="mt-4 space-y-3">
      {items.map((t, i) => (
        <li key={i} className="flex gap-3 text-[14px] leading-relaxed text-ink-2">
          <span className={`mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full border-[1.5px] border-line font-mono text-[11px] font-bold ${tone}`}>{i + 1}</span>
          <span>{t}</span>
        </li>
      ))}
    </ol>
  );
}

export default function Kesimpulan() {
  return (
    <div id="kesimpulan" className="grid scroll-mt-6 grid-cols-1 gap-6 lg:col-span-12 lg:grid-cols-2">
      <Card className="p-6">
        <Sticker tone="peri">Kesimpulan</Sticker>
        <List items={KESIMPULAN} tone="bg-sun text-[#1e1e1e]" />
      </Card>
      <Card sky className="relative p-6">
        <Tape className="-top-3 right-10" rotate={4} />
        <Sticker tone="mint">Rekomendasi</Sticker>
        <List items={REKOMENDASI} tone="bg-card text-ink" />
      </Card>
    </div>
  );
}
