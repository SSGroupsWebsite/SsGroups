import Img from "./Img";

/** layout "row" (navbar) or "stacked" (footer, logo above the name). */
export default function Logo({ settings, className = "", layout = "row" }) {
  const stacked = layout === "stacked";
  const { logo, companyName, nameStart, nameEnd, tagline } = settings;

  return (
    <span
      className={`inline-flex ${
        stacked ? "flex-col items-center gap-3 text-center" : "items-center gap-3"
      } ${className}`}
    >
      <Img
        src={logo}
        alt={`${companyName} logo`}
        width={247}
        height={480}
        priority={!stacked}
        className={`${stacked ? "h-24" : "h-12 lg:h-14"} w-auto shrink-0`}
      />
      <span className="flex flex-col leading-tight">
        <span className={`${stacked ? "text-2xl" : "text-lg"} font-bold tracking-wide text-white`}>
          <span className={stacked ? "text-gold-400" : ""}>{nameStart}</span> {nameEnd}
        </span>
        <span
          className={`mt-0.5 whitespace-nowrap font-medium text-white/70 ${
            stacked
              ? "text-sm tracking-[0.2em]"
              : "text-[0.65rem] tracking-[0.14em] sm:text-sm sm:tracking-[0.2em] xl:tracking-[0.1em] 2xl:tracking-[0.2em]"
          }`}
        >
          {tagline}
        </span>
      </span>
    </span>
  );
}
