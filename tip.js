// Tooltip ringan yang dipakai peta dan grafik
let el = null;
function ensure() {
  if (el) return el;
  el = document.createElement("div");
  el.setAttribute("role", "tooltip");
  el.className =
    "pointer-events-none fixed z-[2000] max-w-[260px] rounded-xl border-[1.5px] border-[#1e1e1e] bg-[#fffdf6] px-3 py-2 text-[12.5px] leading-snug text-[#1e1e1e] opacity-0 shadow-[2px_2px_0_0_#1e1e1e] transition-opacity duration-100";
  document.body.appendChild(el);
  // di HP tidak ada "mouse keluar", jadi sembunyikan saat layar digulir
  window.addEventListener("scroll", hideTip, { passive: true });
  return el;
}
let timer = null;
const layarSentuh = () => window.matchMedia && window.matchMedia("(hover: none)").matches;
export function showTip(html, e) {
  const t = ensure();
  t.innerHTML = html;
  t.style.opacity = "1";
  const w = t.offsetWidth, h = t.offsetHeight;
  t.style.left = Math.min(e.clientX + 14, window.innerWidth - w - 8) + "px";
  t.style.top = (e.clientY + 14 + h > window.innerHeight - 8 ? e.clientY - h - 10 : e.clientY + 14) + "px";
  clearTimeout(timer);
  if (layarSentuh()) timer = setTimeout(hideTip, 2500);
}
export function hideTip() {
  if (el) el.style.opacity = "0";
}
