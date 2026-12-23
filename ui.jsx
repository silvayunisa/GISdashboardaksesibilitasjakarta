// Komponen kecil yang dipakai berulang: kartu, stiker, selotip, ikon retro

export function Card({ className = "", sky = false, children, ...rest }) {
  return (
    <section className={`card ${sky ? "card-sky" : ""} ${className}`} {...rest}>
      {children}
    </section>
  );
}

export function CardTitle({ no, children, right }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <h2 className="flex items-center gap-2.5 text-[17px] font-extrabold tracking-tight">
        {no && (
          <span className="grid h-7 w-7 place-items-center rounded-full border-[1.5px] border-line bg-sun font-mono text-xs font-bold text-[#1e1e1e]">
            {no}
          </span>
        )}
        {children}
      </h2>
      {right}
    </div>
  );
}

const STICKER = {
  peri: "bg-peri text-white",
  mint: "bg-mint text-white",
  sun: "bg-sun",
  pink: "bg-pink text-white",
  coral: "bg-coral text-white",
  card: "bg-card !text-ink",
};
export function Sticker({ tone = "mint", rotate = 0, className = "", children }) {
  return (
    <span className={`pill shadow-[var(--shadow-pop-sm)] ${STICKER[tone]} ${className}`} style={{ transform: `rotate(${rotate}deg)` }}>
      {children}
    </span>
  );
}

export function Tape({ className = "", rotate = -6 }) {
  return <span aria-hidden="true" className={`tape ${className}`} style={{ transform: `rotate(${rotate}deg)` }} />;
}

const PATHS = {
  home: <path d="M3 11 12 4l9 7v9H3z M9 20v-6h6v6" />,
  map: <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14" />,
  chart: <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" />,
  table: <path d="M3 5h18v14H3zM3 10h18M3 15h18M9 5v14" />,
  note: <path d="M5 3h10l4 4v14H5zM15 3v4h4M8 12h8M8 16h6" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  moon: <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />,
  walk: <><circle cx="13" cy="4" r="2" /><path d="m9 21 2-6 3 2v4M7 12l3-4 4 1 2 4M10 8l-1 6" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6" /></>,
  route: <><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="6" r="2.5" /><path d="M8.5 18H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.5" /></>,
  bus: <><rect x="5" y="3" width="14" height="14" rx="3" /><path d="M5 11h14M8.5 17l-2 4M15.5 17l2 4" /></>,
  search: <><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5" /></>,
  flag: <path d="M5 21V4M5 4h11l-2 4 2 4H5" />,
};
export function Icon({ name, className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}

export function Sparkle({ className = "", color = "#f7d147" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 1c.8 5.6 2.4 7.6 9 9-6.6 1.4-8.2 3.4-9 11-.8-7.6-2.4-9.6-9-11 6.6-1.4 8.2-3.4 9-9z" fill={color} stroke="#1e1e1e" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}

// Monitor CRT retro buatan sendiri, layarnya menampilkan angka utama
export function RetroMonitor({ value, className = "" }) {
  return (
    <svg viewBox="0 0 200 170" className={className} role="img" aria-label={`Monitor retro: ${value} terlayani`}>
      <ellipse cx="100" cy="160" rx="70" ry="8" fill="#1e1e1e" opacity=".12" />
      <path d="M62 132h76l10 22H52z" fill="#e9e1cf" stroke="#1e1e1e" strokeWidth="2" strokeLinejoin="round" />
      <rect x="18" y="8" width="164" height="128" rx="14" fill="#efe7d4" stroke="#1e1e1e" strokeWidth="2" />
      <rect x="32" y="20" width="136" height="92" rx="8" fill="#f9c8e2" stroke="#1e1e1e" strokeWidth="2" />
      <rect x="32" y="20" width="136" height="14" rx="6" fill="#6693f5" stroke="#1e1e1e" strokeWidth="2" />
      <circle cx="42" cy="27" r="2.5" fill="#fff" /><circle cx="50" cy="27" r="2.5" fill="#fff" />
      <text x="100" y="66" textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="11" fontWeight="700" fill="#1e1e1e">terlayani.exe</text>
      <text x="100" y="94" textAnchor="middle" fontFamily="Archivo Black, sans-serif" fontSize="24" fill="#1e1e1e">{value}</text>
      <rect x="140" y="118" width="26" height="8" rx="3" fill="#1e1e1e" opacity=".2" />
      <circle cx="44" cy="122" r="4" fill="#21a656" stroke="#1e1e1e" strokeWidth="1.5" />
    </svg>
  );
}
