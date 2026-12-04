// Gold curve on a section edge. The area on one side of the curve is painted with
// the neighbouring section's colour, so the photo itself looks cut to the curve.
const paths = {
  a: "M0,100 C320,20 760,150 1440,30",
  b: "M0,40 C460,150 980,10 1440,90",
  // One smooth sweep that stays below the hero buttons, dips behind the feature card and
  // rises on the right. Control points mirror at each joint, so there are no kinks.
  hero: "M0,72 C110,48 230,48 380,85 C530,122 940,125 1100,92 C1230,65 1340,55 1440,35",
};

/**
 * fill     - colour of the neighbouring section
 * fillSide - "above" for a section's top edge, "below" for its bottom edge
 */
export default function GoldWave({
  className = "",
  variant = "a",
  fill,
  fillSide = "below",
  height = "h-16 lg:h-24",
}) {
  const d = paths[variant];
  const closed = fillSide === "above" ? `${d} L1440,0 L0,0 Z` : `${d} L1440,140 L0,140 Z`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 140"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 z-10 block w-full ${height} ${className}`}
    >
      <defs>
        <linearGradient id="gold-wave" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopOpacity="0.35" style={{ stopColor: "var(--color-gold-300)" }} />
          <stop offset="0.3" style={{ stopColor: "var(--color-gold-400)" }} />
          <stop offset="0.65" style={{ stopColor: "color-mix(in srgb, var(--color-gold-300) 55%, white)" }} />
          <stop offset="1" stopOpacity="0.35" style={{ stopColor: "var(--color-gold-500)" }} />
        </linearGradient>
      </defs>
      {fill && <path d={closed} style={{ fill }} />}
      <path
        d={d}
        fill="none"
        stroke="url(#gold-wave)"
        strokeWidth="14"
        opacity="0.3"
        style={{ filter: "blur(6px)" }}
      />
      <path d={d} fill="none" stroke="url(#gold-wave)" strokeWidth="3" />
      {/* Light travelling along the curve */}
      <path
        d={d}
        pathLength="1000"
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        className="wave-shine" style={{ stroke: "color-mix(in srgb, var(--color-gold-300) 40%, white)" }} />
    </svg>
  );
}
