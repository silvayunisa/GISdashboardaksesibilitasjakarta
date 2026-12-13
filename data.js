// Data, format angka, dan warna peta/grafik

export const KOTA = ["Jakarta Pusat", "Jakarta Utara", "Jakarta Barat", "Jakarta Selatan", "Jakarta Timur"];
export const KAT = ["Prioritas tinggi", "Prioritas sedang", "Prioritas rendah"];
export const DKI = { buffer: 76.1, sa: 54.15 }; // persen DKI dari analisis kelompok
export const TOTAL_HALTE = 4524;

export const BREAKS = {
  persen: [34.7, 54.3, 71.6, 89.1], // Natural Breaks, sama dengan peta kartografi kelompok
  kepadatan: [12500, 17000, 21000, 30000],
  selisih: [15, 20, 25, 30],
};

// Warna data per tema (sudah dicek agar tetap terbaca oleh penderita buta warna;
// stasiun juga dibedakan lewat bentuk ikon)
export const PAL = {
  light: {
    kategori: { "Prioritas tinggi": "#e84c3d", "Prioritas sedang": "#f7d147", "Prioritas rendah": "#d6e6f9" },
    persen: ["#1d3a8f", "#3d63d6", "#6693f5", "#a9c3fa", "#e6eefd"], // gelap = makin kurang terlayani
    kepadatan: ["#fde7f2", "#f9bddb", "#f28dc0", "#e2549b", "#a8236a"],
    selisih: ["#fff6d6", "#fbe38f", "#f7d147", "#e3a21a", "#b36b00"],
    moda: { "KRL / KAI": "#e84c3d", MRT: "#4f7ff0", LRT: "#d9a400", "Kereta cepat (Whoosh)": "#1e1e1e" },
    edge: "#1e1e1e", kota: "#1e1e1e", halte: "#4f7ff0", jb: "#4f7ff0", jsa: "#e8559e",
    tiles: "World_Light_Gray_Base",
  },
  dark: {
    kategori: { "Prioritas tinggi": "#e0503f", "Prioritas sedang": "#e3bd2f", "Prioritas rendah": "#2a3c5c" },
    persen: ["#e6eefd", "#a9c3fa", "#6693f5", "#3d5fc2", "#22345e"], // terang = makin kurang terlayani
    kepadatan: ["#3a1f2e", "#6b2a4c", "#a8366f", "#e2549b", "#f9a8d0"],
    selisih: ["#3a3218", "#6b5a1d", "#a8891f", "#e3bd2f", "#fbe38f"],
    moda: { "KRL / KAI": "#e0503f", MRT: "#6286ee", LRT: "#e3bd2f", "Kereta cepat (Whoosh)": "#f4f3ee" },
    edge: "#161616", kota: "#f4f3ee", halte: "#9db8fa", jb: "#6286ee", jsa: "#e2549b",
    tiles: "World_Dark_Gray_Base",
  },
};
export const BENTUK = { "KRL / KAI": "circle", MRT: "square", LRT: "triangle", "Kereta cepat (Whoosh)": "star" };

const nf0 = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const nf2 = new Intl.NumberFormat("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const fmt = { n0: (v) => nf0.format(v), n1: (v) => nf1.format(v), n2: (v) => nf2.format(v) };
export const pct = (v, d = 1) => (d === 2 ? nf2 : nf1).format(v) + "%";
export const kelas = (warna, batas, v) => {
  for (let i = 0; i < batas.length; i++) if (v <= batas[i]) return warna[i];
  return warna[warna.length - 1];
};
export const persenOf = (p, metode) => (metode === "buffer" ? p.persen_terlayani : p.persen_sa);

export async function loadData() {
  const get = (n) => fetch(`/${n}.geojson`).then((r) => {
    if (!r.ok) throw new Error(n);
    return r.json();
  });
  const [kec, kota, sta, jb] = await Promise.all(["kecamatan", "batas_kota", "stasiun", "jangkauan_buffer"].map(get));
  return { kec, kota, sta, jb, rows: kec.features.map((f) => f.properties) };
}
export const loadLater = (n) => fetch(`/${n}.geojson`).then((r) => r.json());

export function ringkas(rows) {
  const pend = rows.reduce((s, p) => s + p.penduduk, 0);
  const b = rows.reduce((s, p) => s + p.pop_terlayani, 0);
  const s = rows.reduce((t, p) => t + p.pop_sa, 0);
  return { pend, b, s, pb: (b / pend) * 100, ps: (s / pend) * 100 };
}
