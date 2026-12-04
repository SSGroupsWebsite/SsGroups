// Shared class names for the admin panel.
export const card = "rounded-2xl border border-slate-200/70 bg-white p-4 shadow-[0_6px_20px_rgba(15,40,90,0.08)] sm:p-5";

export const input =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base text-slate-900 max-sm:text-[16px] placeholder:text-slate-400 transition focus:border-gold-500 focus:outline-none focus:ring-4 focus:ring-gold-400/25";

export const labelCls = "mb-1.5 block text-base font-semibold text-slate-700";

const button = "inline-flex items-center justify-center gap-2 rounded-xl text-base font-semibold transition disabled:cursor-not-allowed disabled:opacity-50";

export const primaryBtn = `${button} bg-gold-gradient px-6 py-2.5 text-navy-950 shadow-md shadow-gold-600/25 hover:brightness-110`;
export const secondaryBtn = `${button} border border-slate-300 bg-white px-4 py-2.5 text-slate-700 hover:border-gold-500 hover:text-navy-900`;
export const smallBtn = `${button} rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-600 hover:border-gold-500 hover:text-navy-900`;
export const dangerBtn = `${button} rounded-lg border border-red-200 bg-white px-3 py-1.5 text-sm text-red-600 hover:bg-red-50`;
export const dangerBtnSolid = `${button} rounded-lg border border-red-600 bg-red-600 px-3 py-1.5 text-sm text-white hover:bg-red-700`;

/** Square button holding one icon, used on reorderable rows. */
export const iconBtn =
  "grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-navy-950 shadow-sm transition hover:border-gold-500 hover:bg-gold-300/30 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-slate-200 disabled:hover:bg-white";

/** Outline button that sits on a dark page banner. */
export const bannerBtn =
  "inline-flex items-center gap-2 rounded-xl border border-gold-400 bg-navy-950/60 px-5 py-3 text-base font-semibold text-white transition hover:bg-gold-400/15";

/** "1920 × 640 px · Ratio 3:1". The ratio is rounded to simple numbers, with "≈" when not exact. */
export function sizeText(width, height) {
  if (!width || !height) return "";
  const value = width / height;
  let ratio = `${value.toFixed(1)}:1`;
  for (let d = 1; d <= 10; d += 1) {
    const n = Math.round(value * d);
    if (n && Math.abs(n / d - value) / value < 0.015) {
      ratio = `${n}:${d}`;
      if (Math.abs(n / d - value) > 0.001) ratio = `≈ ${ratio}`;
      break;
    }
  }
  return `${width} × ${height} px · Ratio ${ratio}`;
}

/** Small preview from ImageKit; local files are used as they are. */
export const thumb = (url, width = 320) => (url?.startsWith("http") ? `${url}?tr=w-${width}` : url);
