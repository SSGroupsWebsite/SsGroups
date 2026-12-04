// Server-side validation of admin input, driven by the schema.
import { iconNames } from "@/lib/icons";
import { arrange } from "./layout";
import { safeColor } from "./theme";

const LIMITS = { text: 300, textarea: 5000, list: 60 };

const str = (v, max) => (typeof v === "string" ? v.replace(/\u0000/g, "").slice(0, max).trim() : "");

/** Only site paths, anchors, https, mail and phone links. Blocks javascript: and data: URLs. */
export function safeLink(v) {
  const s = str(v, 600);
  return /^(\/(?!\/)|#|https:\/\/|mailto:|tel:)/i.test(s) ? s : "";
}

/** Only bundled images or files from our own ImageKit account. */
export function safeImage(v) {
  const s = str(v, 600);
  if (!s) return "";
  if (/^\/images\/[\w.\- ]+$/.test(s)) return s;
  const endpoint = (process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT || "").replace(/\/$/, "");
  if (endpoint && s.startsWith(`${endpoint}/`) && !s.includes("..")) return s;
  return "";
}

function field(f, v) {
  switch (f.type) {
    case "text":
      return str(v, LIMITS.text);
    case "textarea":
      return str(v, LIMITS.textarea);
    case "link":
      return safeLink(v);
    case "image":
      return safeImage(v);
    case "icon":
      return iconNames.includes(v) ? v : iconNames[0];
    case "number": {
      const n = Number(v);
      return Number.isFinite(n) ? Math.max(-1e9, Math.min(1e9, Math.round(n))) : 0;
    }
    case "boolean":
      return v === true;
    case "key":
      return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(str(v, 80)) ? v : "";
    case "select":
      return f.options.includes(v) ? v : f.options[0];
    case "images":
      return (Array.isArray(v) ? v : []).slice(0, LIMITS.list).map(safeImage).filter(Boolean);
    case "strings":
      return (Array.isArray(v) ? v : [])
        .slice(0, LIMITS.list)
        .map((s) => str(s, f.long ? LIMITS.textarea : LIMITS.text))
        .filter(Boolean);
    case "list":
      return (Array.isArray(v) ? v : []).slice(0, LIMITS.list).map((item) => sanitize(f.fields, item));
    case "group":
      return sanitize(f.fields, v);
    case "color":
      return safeColor(v);
    case "sections":
      return arrange(v, f.options.map((o) => o.id));
    default:
      return "";
  }
}

export function sanitize(fields, value) {
  const source = value && typeof value === "object" && !Array.isArray(value) ? value : {};
  return Object.fromEntries(fields.map((f) => [f.name, field(f, source[f.name])]));
}

export function slugify(v) {
  return str(v, 120)
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
