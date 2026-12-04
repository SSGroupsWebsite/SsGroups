"use client";

// Website colours: ready-made combinations, two pickers and a small preview. Editor.jsx saves.
import { useState } from "react";
import { Check, Eye, Palette, RotateCcw, SwatchBook, TriangleAlert } from "lucide-react";
import CardHead from "./CardHead";
import { card, input, smallBtn } from "./ui";
import { safeColor } from "@/lib/content/theme";

// The colours the website is designed with. Saved as empty, meaning "original".
const ORIGINAL = { darkColor: "#040c1f", accentColor: "#d9a93c" };

const presets = [
  { name: "Navy and Gold (original)", darkColor: "", accentColor: "" },
  { name: "Emerald and Gold", darkColor: "#04201a", accentColor: "#d4af37" },
  { name: "Maroon and Sand", darkColor: "#240a10", accentColor: "#d8a657" },
  { name: "Charcoal and Orange", darkColor: "#111317", accentColor: "#f08c2e" },
  { name: "Ocean and Teal", darkColor: "#061826", accentColor: "#2fb8ac" },
  { name: "Black and Silver", darkColor: "#0a0a0c", accentColor: "#b9c0cc" },
];

/** 0 is black, 1 is white. */
function brightness(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const mix = (color, percent, other) => `color-mix(in srgb, ${color} ${percent}%, ${other})`;

function Picker({ field, value, onChange }) {
  const shown = value || ORIGINAL[field.name];
  // What is being typed, until it is a complete colour code.
  const [draft, setDraft] = useState(null);

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
      <p className="mb-2 text-base font-semibold text-navy-950">{field.label}</p>
      <div className="flex flex-wrap items-center gap-3">
        <label className="relative block h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 border-white shadow-md ring-1 ring-slate-300 focus-within:ring-4 focus-within:ring-gold-400/40" style={{ background: shown }}>
          <span className="sr-only">Pick {field.label}</span>
          <input type="color" value={shown} onChange={(e) => onChange(e.target.value)} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
        </label>
        <div className="min-w-0 flex-1">
          <input
            aria-label={`${field.label}: colour code`}
            value={draft ?? shown}
            maxLength={7}
            spellCheck={false}
            onChange={(e) => {
              setDraft(e.target.value);
              if (safeColor(e.target.value)) onChange(safeColor(e.target.value));
            }}
            onBlur={() => setDraft(null)}
            className={`${input} !w-32 font-mono uppercase`}
          />
          <p className="mt-1 text-sm text-slate-500">{value ? "Your colour" : "Original colour"}</p>
        </div>
        {value && (
          <button type="button" className={smallBtn} onClick={() => onChange("")}>
            <RotateCcw size={14} aria-hidden="true" /> Original
          </button>
        )}
      </div>
    </div>
  );
}

function Preview({ dark, accent }) {
  const button = `linear-gradient(135deg, ${mix(accent, 55, "white")}, ${accent} 55%, ${mix(accent, 82, "black")})`;
  const light = mix(accent, 78, "white");

  return (
    <div aria-hidden="true" className="overflow-hidden rounded-xl border border-slate-200 text-white shadow-md">
      <div className="flex items-center gap-4 px-4 py-3" style={{ background: dark, borderBottom: `1px solid ${accent}` }}>
        <span className="text-base font-bold">S &amp; S</span>
        <span className="text-sm font-medium" style={{ color: light, borderBottom: `2px solid ${accent}` }}>
          Home
        </span>
        <span className="hidden text-sm text-white/80 sm:inline">Products</span>
        <span className="hidden text-sm text-white/80 sm:inline">Contact</span>
        <span className="ml-auto rounded-full px-4 py-1.5 text-sm font-semibold" style={{ background: button, color: dark }}>
          Get a Quote
        </span>
      </div>
      <div className="px-4 py-6 text-center" style={{ background: mix(dark, 87, "white") }}>
        <p className="text-sm font-semibold uppercase tracking-[0.25em]" style={{ color: light }}>
          Our Products
        </p>
        <p className="mt-1 text-3xl font-bold">
          Frozen <span style={{ color: accent }}>Food Products</span>
        </p>
        <span className="mx-auto mt-2 block h-1 w-16 rounded-full" style={{ background: button }} />
        <p className="mt-2 text-base text-white/80">This is how headings and text will look.</p>
      </div>
    </div>
  );
}

export default function ThemeColors({ fields, data, change }) {
  const dark = data.darkColor || ORIGINAL.darkColor;
  const accent = data.accentColor || ORIGINAL.accentColor;
  const warnings = [
    brightness(dark) > 0.12 && "The background is light. The website's white text will be hard to read; pick a darker colour.",
    (brightness(accent) + 0.05) / (brightness(dark) + 0.05) < 3.5 && "The highlight colour is too close to the background. Buttons and headings will not stand out.",
  ].filter(Boolean);

  return (
    <>
      <section className={card}>
        <CardHead icon={SwatchBook} title="Ready-made colours" pill="Click one, then press Save Changes" />
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {presets.map((p) => {
            const on = (data.darkColor || "") === p.darkColor && (data.accentColor || "") === p.accentColor;
            return (
              <li key={p.name}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => change({ ...data, darkColor: p.darkColor, accentColor: p.accentColor })}
                  className={`w-full overflow-hidden rounded-xl border text-left transition hover:-translate-y-0.5 hover:shadow-md ${on ? "border-gold-500 ring-2 ring-gold-400/50" : "border-slate-200"}`}
                >
                  <span className="flex h-12 items-center justify-between px-3" style={{ background: p.darkColor || ORIGINAL.darkColor }}>
                    <span className="h-5 w-16 rounded-full" style={{ background: p.accentColor || ORIGINAL.accentColor }} />
                    {on && (
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-navy-950">
                        <Check size={14} strokeWidth={3} aria-hidden="true" />
                      </span>
                    )}
                  </span>
                  <span className="block bg-white px-3 py-2 text-sm font-semibold text-navy-950">{p.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="grid grid-cols-1 items-start gap-4 2xl:grid-cols-2">
        <section className={card}>
          <CardHead icon={Palette} title="Your own colours" />
          <div className="space-y-3">
            {fields.map((f) => (
              <Picker key={f.name} field={f} value={data[f.name]} onChange={(v) => change({ ...data, [f.name]: v })} />
            ))}
          </div>
        </section>

        <section className={card}>
          <CardHead icon={Eye} title="Preview" />
          <Preview dark={dark} accent={accent} />
          {warnings.map((w) => (
            <p key={w} role="alert" className="mt-3 flex gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-800">
              <TriangleAlert size={18} aria-hidden="true" className="shrink-0" />
              {w}
            </p>
          ))}
        </section>
      </div>
    </>
  );
}
