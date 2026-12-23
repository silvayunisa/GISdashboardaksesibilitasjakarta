import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import { Card, CardTitle, Sticker } from "./ui.jsx";
import { PAL, BREAKS, KAT, BENTUK, kelas, persenOf, pct, fmt } from "./data.js";
import { showTip, hideTip } from "./tip.js";
import { LABEL_KOTA, LABEL_KEC } from "./labels.js";

// urutan prioritas label kota bila berdekatan (Jakarta Pusat paling kecil, didahulukan)
const URUT_KOTA = ["Jakarta Pusat", "Jakarta Utara", "Jakarta Barat", "Jakarta Selatan", "Jakarta Timur"];
const labelIcon = (cls, text) => L.divIcon({ className: "map-label", html: `<span class="${cls}">${text}</span>`, iconSize: null });
const tabrakan = (a, b, pad = 6) => !(a.right + pad < b.left || b.right + pad < a.left || a.bottom + pad < b.top || b.bottom + pad < a.top);

const VARS = [
  ["kategori", "Prioritas"],
  ["persen", "% Terlayani"],
  ["kepadatan", "Kepadatan"],
  ["selisih", "Selisih metode"],
];

function shapeSvg(shape, fill, stroke, size = 14) {
  const s = size, h = s / 2;
  const body = {
    circle: `<circle cx="${h}" cy="${h}" r="${h - 1.5}"/>`,
    square: `<rect x="1.5" y="1.5" width="${s - 3}" height="${s - 3}" rx="2"/>`,
    triangle: `<path d="M${h} 1.2 ${s - 1.2} ${s - 1.5} 1.2 ${s - 1.5}z"/>`,
    star: `<path d="M${h} .8l1.9 4.3 4.6.4-3.5 3 1.1 4.6L${h} 10.7l-4.1 2.4 1.1-4.6-3.5-3 4.6-.4z"/>`,
  }[shape];
  return `<svg width="${s}" height="${s}" viewBox="0 0 ${s} ${s}"><g fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round">${body}</g></svg>`;
}
export const Shape = ({ shape, color, stroke }) => <span dangerouslySetInnerHTML={{ __html: shapeSvg(shape, color, stroke, 13) }} />;

export default function MapCard({ data, kota, metode, mapVar, setMapVar, sel, onSelect, theme, halte, jsa }) {
  const box = useRef(null);
  const R = useRef({});
  const [lyr, setLyr] = useState({ stasiun: false, halte: false, jangkauan: false });
  const pal = PAL[theme];

  // buat peta sekali
  useEffect(() => {
    // di HP peta digeser dengan dua jari (cubit), supaya satu jari tetap bisa menggulir halaman
    const map = L.map(box.current, { scrollWheelZoom: false, zoomSnap: 0.25, zoomDelta: 0.5, dragging: !L.Browser.mobile });
    map.createPane("jangkauan").style.zIndex = 410;
    map.createPane("garis").style.zIndex = 420;
    map.createPane("titik").style.zIndex = 430;
    const paneLabel = map.createPane("label");
    paneLabel.style.zIndex = 640;
    paneLabel.style.pointerEvents = "none";
    const kec = L.geoJSON(data.kec, {
      onEachFeature: (f, l) => {
        l.on("mousemove", (e) => {
          const p = f.properties;
          showTip(`<div style="font-size:14px;font-weight:800;line-height:1.2">${p.nama_wil}</div><div style="opacity:.7;margin-bottom:4px">${p.kota}</div>Buffer <b>${pct(p.persen_terlayani)}</b> · Service area <b>${pct(p.persen_sa)}</b><br>${fmt.n0(p.kepadatan)} jiwa/km² · ${p.kategori}`, e.originalEvent);
        });
        l.on("mouseover", () => { if (R.current.sel !== f.properties.kode_wil) l.setStyle({ weight: 2.5, opacity: 1 }); });
        l.on("mouseout", () => { hideTip(); R.current.restyle && R.current.restyle(l); });
        l.on("click", () => R.current.onSelect(f.properties.kode_wil));
      },
    }).addTo(map);
    const kotaL = L.geoJSON(data.kota, { pane: "garis", interactive: false }).addTo(map);
    const jb = L.geoJSON(data.jb, { pane: "jangkauan", interactive: false });
    const sta = L.geoJSON(data.sta, {
      pane: "titik",
      pointToLayer: (f, ll) => L.marker(ll, { icon: L.divIcon({ className: "st-icon", html: "", iconSize: [14, 14] }) }),
      onEachFeature: (f, l) => {
        l.on("mousemove", (e) => showTip(`<b>Stasiun ${f.properties.nama || "-"}</b><br>${f.properties.moda}`, e.originalEvent));
        l.on("mouseout", hideTip);
      },
    });
    // 5 label kota administrasi: selalu tampil
    const kotaLabels = URUT_KOTA.map((nama) => ({ nama, m: L.marker(LABEL_KOTA[nama], { pane: "label", interactive: false, keyboard: false, icon: labelIcon("lbl-kota", nama.split(" ").map((w) => `<span class="w">${w}</span>`).join(" ")) }).addTo(map) }));
    // sembunyikan label kota yang bertabrakan (dengan label kecamatan terpilih atau label kota lain)
    const rapikan = () => {
      const { selLabel, selKota } = R.current;
      const terpakai = [];
      const selEl = selLabel && selLabel.getElement();
      if (selEl) terpakai.push(selEl.firstChild.getBoundingClientRect());
      kotaLabels.forEach(({ nama, m }) => {
        const el = m.getElement();
        if (!el) return;
        const r = el.firstChild.getBoundingClientRect();
        const sembunyi = nama === selKota || terpakai.some((t) => tabrakan(t, r));
        el.firstChild.classList.toggle("lbl-hidden", sembunyi);
        if (!sembunyi) terpakai.push(r);
      });
    };
    map.on("zoomend moveend resize", rapikan);
    R.current = { ...R.current, map, kec, kotaL, jb, sta, kotaLabels, rapikan, selLabel: null, selKota: null };
    map.fitBounds(kec.getBounds(), { padding: [12, 12] });
    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(box.current);
    return () => { ro.disconnect(); map.remove(); };
  }, [data]);

  R.current.onSelect = onSelect;

  // lapisan yang dimuat belakangan
  useEffect(() => {
    if (!R.current.map) return;
    if (halte && !R.current.halte) {
      const rd = L.canvas({ padding: 0.5, pane: "titik" });
      R.current.halte = L.geoJSON(halte, { pane: "titik", pointToLayer: (f, ll) => L.circleMarker(ll, { renderer: rd, radius: 2, weight: 0, fillOpacity: 0.9, interactive: false }) });
    }
    if (jsa && !R.current.jsa) R.current.jsa = L.geoJSON(jsa, { pane: "jangkauan", interactive: false });
  }, [halte, jsa]);

  // peta dasar per tema
  useEffect(() => {
    const { map } = R.current;
    if (!map) return;
    if (R.current.tiles) map.removeLayer(R.current.tiles);
    R.current.tiles = L.tileLayer(`https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/${pal.tiles}/MapServer/tile/{z}/{y}/{x}`, {
      attribution: "Peta dasar &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors",
      maxNativeZoom: 13, maxZoom: 16,
    }).addTo(map);
    R.current.tiles.bringToBack();
  }, [theme]);

  // warna kecamatan & lapisan
  useEffect(() => {
    const { map, kec, kotaL, jb, sta, halte: hL, jsa: sL } = R.current;
    if (!map) return;
    const fill = (p) => {
      if (mapVar === "kategori") return pal.kategori[p.kategori];
      if (mapVar === "persen") return kelas(pal.persen, BREAKS.persen, persenOf(p, metode));
      if (mapVar === "kepadatan") return kelas(pal.kepadatan, BREAKS.kepadatan, p.kepadatan);
      return kelas(pal.selisih, BREAKS.selisih, p.selisih_metode);
    };
    const gaya = (l) => {
      const p = l.feature.properties, on = kota === "Semua" || p.kota === kota, s = sel === p.kode_wil;
      l.setStyle({ fillColor: fill(p), fillOpacity: on ? 0.92 : 0.12, color: pal.edge, weight: s ? 3.5 : 1, opacity: on ? (s ? 1 : 0.7) : 0.25 });
      return s;
    };
    R.current.restyle = gaya;
    R.current.sel = sel;
    kec.eachLayer((l) => { if (gaya(l)) l.bringToFront(); });

    // label kecamatan: hanya untuk kecamatan yang sedang dipilih
    if (R.current.selLabel) { map.removeLayer(R.current.selLabel); R.current.selLabel = null; R.current.selKota = null; }
    const pSel = sel && data.rows.find((x) => x.kode_wil === sel);
    if (pSel && LABEL_KEC[sel]) {
      R.current.selLabel = L.marker(LABEL_KEC[sel], { pane: "label", interactive: false, keyboard: false, icon: labelIcon("lbl-kec", pSel.nama_wil) }).addTo(map);
      R.current.selKota = pSel.kota;
    }
    R.current.kotaLabels.forEach(({ nama, m }) => { const el = m.getElement(); el && el.firstChild.classList.toggle("lbl-dim", kota !== "Semua" && kota !== nama); });
    requestAnimationFrame(R.current.rapikan);
    kotaL.setStyle({ color: pal.kota, weight: 2.2, opacity: 0.95 });
    jb.setStyle({ color: pal.jb, weight: 0.8, fillColor: pal.jb, fillOpacity: 0.22 });
    sL && sL.setStyle({ color: pal.jsa, weight: 0.5, fillColor: pal.jsa, fillOpacity: 0.3 });
    hL && hL.eachLayer((l) => l.setStyle({ fillColor: pal.halte }));
    sta.eachLayer((l) => {
      const m = l.feature.properties.moda;
      l.setIcon(L.divIcon({ className: "st-icon", html: shapeSvg(BENTUK[m] || "circle", pal.moda[m] || "#888", theme === "dark" ? "#161616" : "#ffffff", m.startsWith("Kereta") ? 17 : 14), iconSize: m.startsWith("Kereta") ? [17, 17] : [14, 14] }));
    });
    const set = (x, v) => x && (v ? x.addTo(map) : map.removeLayer(x));
    set(sta, lyr.stasiun);
    set(hL, lyr.halte);
    set(jb, lyr.jangkauan && metode === "buffer");
    set(sL, lyr.jangkauan && metode === "sa");
  }, [mapVar, metode, kota, sel, theme, lyr, halte, jsa]);

  // zoom ke kota / kecamatan terpilih
  useEffect(() => {
    const { map, kec } = R.current;
    if (!map) return;
    const ls = kec.getLayers().filter((l) => (sel ? l.feature.properties.kode_wil === sel : kota === "Semua" || l.feature.properties.kota === kota));
    if (ls.length) map.fitBounds(L.featureGroup(ls).getBounds(), { padding: sel ? [60, 60] : [14, 14], maxZoom: 13 });
  }, [kota, sel]);

  const legend = (() => {
    const lab = (br, f, u) => [`< ${f(br[0])}${u}`, ...br.slice(1).map((v, i) => `${f(br[i])}–${f(v)}${u}`), `≥ ${f(br[br.length - 1])}${u}`];
    if (mapVar === "kategori") return { t: "Kategori prioritas", items: KAT.map((k) => [pal.kategori[k], k.replace("Prioritas ", "")]) };
    if (mapVar === "persen") return { t: `% terlayani · ${metode === "buffer" ? "buffer" : "serv. area"}`, items: pal.persen.map((c, i) => [c, lab(BREAKS.persen, fmt.n1, "%")[i]]) };
    if (mapVar === "kepadatan") return { t: "Kepadatan (jiwa/km²)", items: pal.kepadatan.map((c, i) => [c, lab(BREAKS.kepadatan, fmt.n0, "")[i]]) };
    return { t: "Selisih metode (poin)", items: pal.selisih.map((c, i) => [c, lab(BREAKS.selisih, fmt.n0, "")[i]]) };
  })();

  return (
    <Card id="peta" className="flex scroll-mt-6 flex-col p-5 lg:col-span-8">
      <CardTitle no="M" right={
        <div className="seg max-w-full overflow-x-auto" role="radiogroup" aria-label="Variabel peta">
          {VARS.map(([v, l]) => <button key={v} type="button" role="radio" aria-checked={mapVar === v} onClick={() => setMapVar(v)}>{l}</button>)}
        </div>
      }>Peta per kecamatan</CardTitle>

      <div className="relative min-h-[460px] flex-1 overflow-hidden rounded-xl border-[1.5px] border-line lg:min-h-[600px]">
        <div ref={box} className="absolute inset-0" role="region" aria-label="Peta interaktif kecamatan" />

        <div className="absolute right-3 top-3 z-[500] flex flex-col gap-2 rounded-xl border-[1.5px] border-line bg-card/95 p-3 shadow-[var(--shadow-pop-sm)]">
          {[["stasiun", "Stasiun"], ["halte", "Halte"], ["jangkauan", "Area jangkauan"]].map(([k, l]) => (
            <label key={k} className="flex cursor-pointer select-none items-center gap-2.5 text-[13px] font-bold">
              <input type="checkbox" className="peer sr-only" checked={lyr[k]} onChange={(e) => setLyr({ ...lyr, [k]: e.target.checked })} />
              <span className="relative h-5 w-9 flex-none rounded-full border-[1.5px] border-line bg-soft transition-colors after:absolute after:left-[2px] after:top-[2px] after:h-3 after:w-3 after:rounded-full after:bg-ink-3 after:transition-transform peer-checked:bg-mint peer-checked:after:translate-x-4 peer-checked:after:bg-white peer-focus-visible:outline-2 peer-focus-visible:outline-peri" />
              {l}
            </label>
          ))}
        </div>

        <div className="absolute bottom-6 left-3 z-[500] rounded-xl border-[1.5px] border-line bg-card/95 p-3 text-[12px] shadow-[var(--shadow-pop-sm)]">
          <div className="mb-1.5 font-mono text-[10.5px] font-bold uppercase text-ink-2">{legend.t}</div>
          {legend.items.map(([c, l]) => (
            <div key={l} className="my-1 flex items-center gap-2">
              <i className="h-3 w-5 rounded-[4px] border border-line" style={{ background: c }} />{l}
            </div>
          ))}
          {lyr.stasiun && (
            <div className="mt-2 border-t border-line/20 pt-2">
              {Object.entries(pal.moda).map(([m, c]) => (
                <div key={m} className="my-1 flex items-center gap-2"><Shape shape={BENTUK[m]} color={c} stroke={theme === "dark" ? "#161616" : "#fff"} />{m}</div>
              ))}
            </div>
          )}
        </div>
        {mapVar === "kategori" && (
          <div className="absolute bottom-6 right-3 z-[500] hidden sm:block">
            <Sticker tone="coral" rotate={-3}>Koja = prioritas tinggi</Sticker>
          </div>
        )}
      </div>
    </Card>
  );
}
