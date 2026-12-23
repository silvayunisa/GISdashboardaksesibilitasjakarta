import { Icon } from "./ui.jsx";

const NAV = [
  { id: "ringkasan", label: "Ringkasan", icon: "home" },
  { id: "peta", label: "Peta", icon: "map" },
  { id: "grafik", label: "Grafik", icon: "chart" },
  { id: "tabel", label: "Tabel", icon: "table" },
  { id: "kesimpulan", label: "Simpulan", icon: "flag" },
  { id: "catatan", label: "Catatan", icon: "note" },
];

export default function Sidebar({ active, theme, onTheme, onNav }) {
  const go = (id) => (onNav ? onNav(id) : document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }));
  return (
    <>
      {/* desktop: kolom kiri */}
      <nav aria-label="Navigasi" className="fixed inset-y-0 left-0 z-40 hidden w-[92px] flex-col items-center gap-2 border-r-[1.5px] border-line bg-card py-5 lg:flex">
        <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border-[1.5px] border-line bg-peri text-white shadow-[var(--shadow-pop-sm)]">
          <Icon name="bus" className="h-6 w-6" />
        </div>
        {NAV.map((n) => (
          <button key={n.id} type="button" onClick={() => go(n.id)} aria-current={active === n.id ? "true" : undefined}
            className={`flex w-[72px] flex-col items-center gap-1 rounded-xl py-2 text-ink-2 transition-[background-color,color,box-shadow,border-color] duration-200 hover:bg-soft ${active === n.id ? "border-[1.5px] border-line bg-sky !text-ink shadow-[var(--shadow-pop-sm)]" : "border-[1.5px] border-transparent"}`}>
            <Icon name={n.icon} />
            <span className="font-mono text-[9.5px] font-bold uppercase">{n.label}</span>
          </button>
        ))}
        <button type="button" onClick={onTheme} aria-label="Ganti mode terang/gelap"
          className="mt-auto grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-line bg-sun text-[#1e1e1e] shadow-[var(--shadow-pop-sm)]">
          <Icon name={theme === "dark" ? "sun" : "moon"} />
        </button>
      </nav>

      {/* HP: bar bawah */}
      <nav aria-label="Navigasi" className="fixed inset-x-3 bottom-3 z-40 flex items-center justify-between rounded-2xl border-[1.5px] border-line bg-card px-2 py-1.5 shadow-[var(--shadow-pop)] lg:hidden">
        {NAV.map((n) => (
          <button key={n.id} type="button" onClick={() => go(n.id)}
            className={`flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 transition-colors duration-200 ${active === n.id ? "bg-sky text-ink" : "text-ink-2"}`}>
            <Icon name={n.icon} className="h-[18px] w-[18px]" />
            <span className="font-mono text-[8.5px] font-bold uppercase">{n.label}</span>
          </button>
        ))}
        <button type="button" onClick={onTheme} aria-label="Ganti mode terang/gelap"
          className="ml-1 grid h-10 w-10 flex-none place-items-center rounded-full border-[1.5px] border-line bg-sun text-[#1e1e1e]">
          <Icon name={theme === "dark" ? "sun" : "moon"} className="h-[18px] w-[18px]" />
        </button>
      </nav>
    </>
  );
}
