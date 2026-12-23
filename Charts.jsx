import { useEffect, useRef, useState } from "react";
import { Card, CardTitle, Sticker } from "./ui.jsx";
import { KOTA, DKI, pct, fmt, persenOf } from "./data.js";
import { showTip, hideTip } from "./tip.js";

function useWidth() {
  const ref = useRef(null);
  const [w, setW] = useState(360);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(Math.max(280, e.contentRect.width)));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, w];
}

// ukuran (lebar & tinggi) sebuah elemen, untuk grafik yang mengisi tinggi kartu
function useSize() {
  const ref = useRef(null);
  const [sz, setSz] = useState({ w: 360, h: 300 });
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setSz({ w: Math.max(280, e.contentRect.width), h: Math.max(240, e.contentRect.height) }));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, sz];
}

export function KotaChart({ rows, kota, setKota }) {
  const [ref, { w: W, h: H }] = useSize();
  const D = KOTA.map((k) => {
    const r = rows.filter((p) => p.kota === k), pend = r.reduce((s, p) => s + p.penduduk, 0);
    return { k, pend, b: (r.reduce((s, p) => s + p.pop_terlayani, 0) / pend) * 100, s: (r.reduce((t, p) => t + p.pop_sa, 0) / pend) * 100 };
  }).sort((a, z) => z.b - a.b);
  const L0 = 118, R0 = 52, T = 24;
  const G = (H - T - 4) / D.length;            // tinggi tiap kota menyesuaikan tinggi kartu
  const bh = Math.max(10, Math.min(18, G * 0.26)); // tebal batang
  const x = (v) => L0 + (v / 100) * (W - L0 - R0);
  return (
    <Card id="grafik" className="flex scroll-mt-6 flex-col p-5 lg:col-span-6">
      <CardTitle no="1">Per kota</CardTitle>
      <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] font-semibold text-ink-2">
        <span className="flex items-center gap-1.5"><i className="h-2 w-3.5 rounded-r-[4px] bg-s1" />Buffer</span>
        <span className="flex items-center gap-1.5"><i className="h-2 w-3.5 rounded-r-[4px] bg-s2" />Service area</span>
        <span>┆ dibobot jumlah penduduk</span>
      </div>
      <div ref={ref} className="relative min-h-[260px] flex-1">
        <svg className="absolute inset-0" width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Persen terlayani per kota">
          {[0, 25, 50, 75, 100].map((t) => (
            <g key={t}>
              <line x1={x(t)} x2={x(t)} y1={T - 4} y2={H} stroke="var(--color-grid)" strokeWidth="1.5" />
              <text x={x(t)} y={T - 10} textAnchor="middle" fontSize="10.5" fill="var(--color-ink-3)" fontFamily="Space Mono">{t}%</text>
            </g>
          ))}
          {D.map((d, i) => {
            const y = T + i * G, c = y + G / 2, dim = kota !== "Semua" && kota !== d.k;
            return (
              <g key={d.k} opacity={dim ? 0.35 : 1} className="cursor-pointer"
                onMouseMove={(e) => showTip(`<b>${d.k}</b><br>${fmt.n0(d.pend)} penduduk<br>Buffer <b>${pct(d.b, 2)}</b> · Service area <b>${pct(d.s, 2)}</b>`, e)}
                onMouseLeave={hideTip} onClick={() => setKota(kota === d.k ? "Semua" : d.k)}>
                <rect x="0" y={y + 2} width={W} height={G - 4} rx="7" fill={kota === d.k ? "var(--color-sky)" : "transparent"} />
                <text x={L0 - 10} y={c + 4} textAnchor="end" fontSize="12.5" fontWeight="700" fill="var(--color-ink)">{d.k}</text>
                <rect x={x(0)} y={c - bh - 1.5} width={x(d.b) - x(0)} height={bh} fill="var(--color-s1)" style={{ clipPath: "inset(0 round 0 4px 4px 0)" }} />
                <rect x={x(0)} y={c + 1.5} width={x(d.s) - x(0)} height={bh} fill="var(--color-s2)" style={{ clipPath: "inset(0 round 0 4px 4px 0)" }} />
                <text x={x(d.b) + 6} y={c - 1.5 - bh / 2 + 4} fontSize="11" fill="var(--color-ink-2)" fontFamily="Space Mono">{pct(d.b)}</text>
                <text x={x(d.s) + 6} y={c + 1.5 + bh / 2 + 4} fontSize="11" fill="var(--color-ink-2)" fontFamily="Space Mono">{pct(d.s)}</text>
              </g>
            );
          })}
        </svg>
      </div>
    </Card>
  );
}

export function RankChart({ rows, metode, kota, sel, onSelect }) {
  const [ref, W] = useWidth();
  const [all, setAll] = useState(false);
  const sorted = [...rows].sort((a, b) => persenOf(a, metode) - persenOf(b, metode));
  const R = all ? sorted : sorted.slice(0, 15);
  const main = metode === "buffer" ? "persen_terlayani" : "persen_sa";
  const alt = metode === "buffer" ? "persen_sa" : "persen_terlayani";
  const L0 = 118, R0 = 16, T = 24, RH = 26, H = T + R.length * RH + 4;
  const x = (v) => L0 + (v / 100) * (W - L0 - R0);
  const avg = kota === "Semua" ? DKI[metode] : null;
  return (
    <Card className="p-5 lg:col-span-6">
      <CardTitle no="2" right={sorted.length > 15 && (
        <button type="button" onClick={() => setAll(!all)} className="pill bg-card !text-ink shadow-[var(--shadow-pop-sm)]">{all ? "15 teratas" : `Semua ${sorted.length}`}</button>
      )}>Paling kurang terlayani</CardTitle>
      <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] font-semibold text-ink-2">
        <span className="flex items-center gap-1.5"><i className={`h-2 w-3.5 rounded-r-[4px] ${metode === "buffer" ? "bg-s1" : "bg-s2"}`} />{metode === "buffer" ? "Buffer" : "Service area"}</span>
        <span className="flex items-center gap-1.5"><i className={`h-2.5 w-2.5 rounded-full ${metode === "buffer" ? "bg-s2" : "bg-s1"}`} />{metode === "buffer" ? "Service area" : "Buffer"}</span>
        {avg && <span>┆ rata-rata DKI {pct(avg)}</span>}
      </div>
      <div ref={ref} className={all ? "scroll-thin max-h-[520px] overflow-y-auto pr-1" : ""}>
        <svg width="100%" viewBox={`0 0 ${W} ${H}`} height={H} role="img" aria-label="Kecamatan diurutkan dari yang paling kurang terlayani">
          {[0, 25, 50, 75, 100].map((t) => (
            <g key={t}>
              <line x1={x(t)} x2={x(t)} y1={T - 4} y2={H} stroke="var(--color-grid)" strokeWidth="1.5" />
              <text x={x(t)} y={T - 10} textAnchor="middle" fontSize="10.5" fill="var(--color-ink-3)" fontFamily="Space Mono">{t}%</text>
            </g>
          ))}
          {R.map((p, i) => {
            const y = T + i * RH, s = sel === p.kode_wil;
            return (
              <g key={p.kode_wil} className="cursor-pointer" onClick={() => onSelect(p.kode_wil)}
                onMouseMove={(e) => showTip(`<b>${p.nama_wil}</b> · ${p.kota}<br>Buffer <b>${pct(p.persen_terlayani)}</b> · Service area <b>${pct(p.persen_sa)}</b>`, e)}
                onMouseLeave={hideTip}>
                <rect x="0" y={y} width={W} height={RH} rx="7" fill={s ? "var(--color-sky)" : "transparent"} className="hover:fill-[var(--color-soft)]" />
                <text x={L0 - 10} y={y + 17} textAnchor="end" fontSize="12" fontWeight={s ? 800 : 600} fill="var(--color-ink)">{p.nama_wil}</text>
                <rect x={x(0)} y={y + 8} width={Math.max(x(p[main]) - x(0), 1)} height="10" fill={metode === "buffer" ? "var(--color-s1)" : "var(--color-s2)"} style={{ clipPath: "inset(0 round 0 4px 4px 0)" }} />
                <circle cx={x(p[alt])} cy={y + 13} r="4.5" fill={metode === "buffer" ? "var(--color-s2)" : "var(--color-s1)"} stroke="var(--color-card)" strokeWidth="2" />
              </g>
            );
          })}
          {avg && <line x1={x(avg)} x2={x(avg)} y1={T - 4} y2={H} stroke="var(--color-ink-3)" strokeDasharray="3 3" />}
        </svg>
      </div>
    </Card>
  );
}
