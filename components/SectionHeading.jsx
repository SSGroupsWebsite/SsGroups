export default function SectionHeading({
  badge,
  title,
  subtitle,
  align = "center",
  dark = true,
  badgeStyle = "solid",
}) {
  const center = align === "center";

  return (
    <div data-reveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      {badge && (
        <span
          className={`inline-block rounded-full px-5 py-1.5 text-sm sm:px-6 sm:text-base font-semibold uppercase tracking-[0.18em] shadow-lg ${
            !dark
              ? "border border-gold-500/70 text-gold-600 shadow-transparent"
              : badgeStyle === "outline"
                ? "border border-gold-500 bg-navy-950/70 text-gold-300 shadow-gold-600/20"
                : "bg-gold-gradient text-navy-950 shadow-gold-600/30"
          }`}
        >
          {badge}
        </span>
      )}
      <h2
        className={`mt-5 text-4xl font-bold leading-tight lg:text-5xl ${
          dark ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-lg leading-relaxed sm:mt-4 sm:text-xl ${dark ? "text-white/80" : "text-slate-600"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
