// Soft blue wave texture on both sides plus gold arcs in two corners.
const lines = Array.from({ length: 14 }, (_, i) => i);

function BlueWaves({ className }) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="none" className={className}>
      {lines.map((i) => (
        <path
          key={i}
          d={`M0,${60 + i * 14} C90,${10 + i * 18} 220,${190 + i * 6} 400,${130 + i * 12}`}
          fill="none"
          stroke="#3b82f6"
          strokeWidth="1.4"
          strokeDasharray="2 5"
          opacity={0.5 - i * 0.022}
        />
      ))}
    </svg>
  );
}

function GoldArc({ className, d }) {
  return (
    <svg viewBox="0 0 300 120" className={className}>
      <path d={d} fill="none" strokeWidth="9" opacity="0.28" style={{ stroke: "var(--color-gold-500)", filter: "blur(5px)" }} />
      <path d={d} fill="none" strokeWidth="2.2" strokeLinecap="round" style={{ stroke: "var(--color-gold-300)" }} />
    </svg>
  );
}

export default function SectionDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <BlueWaves className="absolute bottom-0 left-0 h-4/5 w-1/3" />
      <BlueWaves className="absolute bottom-0 right-0 h-4/5 w-1/3 -scale-x-100" />
      <GoldArc className="absolute right-0 top-0 w-32 sm:w-56 lg:w-80" d="M60,0 C130,70 210,95 300,100" />
      <GoldArc className="absolute bottom-0 left-0 w-32 sm:w-56 lg:w-80" d="M0,20 C90,30 180,60 240,120" />
    </div>
  );
}
