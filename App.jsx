import { useEffect, useMemo, useRef, useState } from "react";
import Sidebar from "./Sidebar.jsx";
import Header from "./Header.jsx";
import FunFact from "./FunFact.jsx";
import Kpis from "./Kpis.jsx";
import MapCard from "./MapCard.jsx";
import DetailCard from "./DetailCard.jsx";
import { KotaChart, RankChart } from "./Charts.jsx";
import DataTable from "./DataTable.jsx";
import Notes from "./Notes.jsx";
import Kesimpulan from "./Kesimpulan.jsx";

const SECTIONS = ["ringkasan", "peta", "grafik", "tabel", "kesimpulan", "catatan"];
import { loadData, loadLater, ringkas, TOTAL_HALTE } from "./data.js";

export default function App() {
  const [data, setData] = useState(null);
  const [err, setErr] = useState(false);
  const [halte, setHalte] = useState(null);
  const [jsa, setJsa] = useState(null);
  const [kota, setKota] = useState("Semua");
  const [metode, setMetode] = useState("buffer");
  const [mapVar, setMapVar] = useState("kategori");
  const [sel, setSel] = useState(null);
  const [active, setActive] = useState("ringkasan");
  const [theme, setTheme] = useState(() => (document.documentElement.classList.contains("dark") ? "dark" : "light"));

  useEffect(() => {
    loadData().then(setData).catch(() => setErr(true));
    loadLater("halte").then(setHalte);
    loadLater("jangkauan_sa").then(setJsa);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try { localStorage.setItem("tema", theme); } catch (e) {}
  }, [theme]);

  // tandai menu sesuai bagian yang sedang dilihat
  const lockUntil = useRef(0);
  useEffect(() => {
    if (!data) return;
    const onScroll = () => {
      if (Date.now() < lockUntil.current) return;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) return setActive(SECTIONS[SECTIONS.length - 1]);
      let cur = SECTIONS[0];
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) cur = id;
      }
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [data]);
  const goTo = (id) => {
    setActive(id);
    lockUntil.current = Date.now() + 1200; // jangan timpa pilihan selama halaman bergulir
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const rows = useMemo(() => (data ? data.rows.filter((p) => kota === "Semua" || p.kota === kota) : []), [data, kota]);
  const sum = useMemo(() => (rows.length ? ringkas(rows) : null), [rows]);
  const nHalte = kota === "Semua" ? TOTAL_HALTE : halte ? halte.features.filter((f) => f.properties.kota === kota).length : null;
  const nSta = data ? (kota === "Semua" ? data.sta.features.length : data.sta.features.filter((f) => f.properties.kota === kota).length) : 0;
  const pilihKota = (k) => { setKota(k); setSel(null); };
  const onSelect = (k) => setSel((s) => (s === k ? null : k));

  return (
    <div className="min-h-screen pb-28 lg:pb-10 lg:pl-[92px]">
      <Sidebar active={active} theme={theme} onNav={goTo} onTheme={() => setTheme(theme === "dark" ? "light" : "dark")} />
      <main className="mx-auto max-w-[1500px] px-4 pt-5 sm:px-6 lg:px-8 lg:pt-8">
        {err && <div className="card p-6">Data tidak termuat. Pastikan file .geojson ada di folder utama repo.</div>}
        {!data && !err && <div className="card p-6 font-mono text-sm">memuat data…</div>}
        {data && sum && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <Header kota={kota} setKota={pilihKota} metode={metode} setMetode={setMetode} sum={sum} />
            <FunFact />
            <Kpis metode={metode} sum={sum} rows={rows} nHalte={nHalte} nSta={nSta} kota={kota} />
            <MapCard data={data} kota={kota} metode={metode} mapVar={mapVar} setMapVar={setMapVar} sel={sel} onSelect={onSelect} theme={theme} halte={halte} jsa={jsa} />
            <DetailCard rows={rows} all={data.rows} kota={kota} sel={sel} onSelect={onSelect} sum={sum} theme={theme} metode={metode} />
            <RankChart rows={rows} metode={metode} kota={kota} sel={sel} onSelect={onSelect} />
            <KotaChart rows={data.rows} kota={kota} setKota={pilihKota} />
            <DataTable rows={rows} sel={sel} onSelect={onSelect} theme={theme} metode={metode} />
            <Kesimpulan />
            <Notes />
          </div>
        )}
        <footer className="mt-10 text-center font-mono text-[11px] text-ink-3">
          GIS - Group 3 · 2026 · GADM v4.1 · © kontributor OpenStreetMap · penduduk BPS 2020–2021 · analisis QGIS (EPSG:32748) · peta dasar © Esri
        </footer>
      </main>
    </div>
  );
}
