import { BannerArt } from "./Waves";

/** Dark banner at the top of an admin screen. "gold" is the part of the title shown in gold. */
export default function PageBanner({ icon: Icon, title, gold, text, children }) {
  return (
    <header className="relative isolate mb-4 flex min-h-28 flex-wrap items-center justify-between gap-4 overflow-hidden rounded-2xl bg-navy-950 px-4 py-5 text-white shadow-lg sm:px-7">
      <BannerArt />
      <div className="relative flex min-w-0 items-center gap-3 sm:gap-4">
        {Icon && (
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gold-gradient sm:h-14 sm:w-14 text-navy-950 shadow-[0_0_22px_rgba(217,169,60,0.45)]">
            <Icon size={28} strokeWidth={1.9} aria-hidden="true" />
          </span>
        )}
        <div className="min-w-0 break-words">
          <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
            {title} {gold && <span className="text-gold-400">{gold}</span>}
          </h1>
          {text && <p className="text-base text-white/85">{text}</p>}
        </div>
      </div>
      {children && <div className="relative flex flex-wrap gap-3">{children}</div>}
    </header>
  );
}
