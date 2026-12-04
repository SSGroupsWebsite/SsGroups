// The two website colours an admin can choose. Every shade is mixed from them.

/** Only a six-digit hex colour. The value ends up inside a <style> tag, so nothing else passes. */
export const safeColor = (v) => (typeof v === "string" && /^#[0-9a-fA-F]{6}$/.test(v) ? v.toLowerCase() : "");

const mix = (color, percent, other) => `color-mix(in srgb, ${color} ${percent}%, ${other})`;

/** CSS that replaces the built-in colours. Empty when the admin has not chosen any. */
export function themeCss(theme) {
  const dark = safeColor(theme?.darkColor);
  const accent = safeColor(theme?.accentColor);
  const vars = [];

  if (dark) {
    vars.push(
      `--color-navy-950:${dark}`,
      `--color-navy-925:${mix(dark, 96, "white")}`,
      `--color-navy-900:${mix(dark, 93, "white")}`,
      `--color-navy-800:${mix(dark, 87, "white")}`,
      `--color-navy-700:${mix(dark, 76, "white")}`
    );
  }
  if (accent) {
    vars.push(
      `--color-gold-300:${mix(accent, 55, "white")}`,
      `--color-gold-400:${mix(accent, 78, "white")}`,
      `--color-gold-500:${accent}`,
      `--color-gold-600:${mix(accent, 82, "black")}`
    );
  }

  return vars.length ? `:root{${vars.join(";")}}` : "";
}
