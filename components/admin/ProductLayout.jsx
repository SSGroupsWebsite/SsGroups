// Two-column arrangement of the product form. Editor.jsx owns the data and saving.
import { CircleCheck, CircleDashed, Eye, Image as ImageIcon, Images, ListChecks, ListOrdered, PenLine, TextQuote, Truck } from "lucide-react";
import { Control, FieldSet } from "./Fields";
import CardHead from "./CardHead";
import { card } from "./ui";

const main = [
  { id: "basic", title: "Basic details", icon: PenLine, names: ["name", "slug", "tagline", "icon"] },
  { id: "gallery", title: "Gallery images", icon: Images, names: ["gallery"], hint: "The first picture is shown first" },
  { id: "overview", title: "Overview", icon: TextQuote, names: ["overview"], hint: "Drag to reorder" },
  { id: "features", title: "Key features", icon: ListChecks, names: ["features"], hint: "Drag to reorder" },
  { id: "specs", title: "Specifications", icon: ListOrdered, names: ["specs"], hint: "Drag to reorder" },
  { id: "shipping", title: "Shipping and documents", icon: Truck, names: ["handling", "documents"] },
];

const side = [
  { id: "website", title: "Website", icon: Eye, names: ["published", "show_home", "group_key", "sort_order"] },
  { id: "photo", title: "Main image", icon: ImageIcon, names: ["image"] },
];

/** What a visitor would find empty on the product page, with the card that fills it. */
const checks = [
  ["image", "Main image", "photo"],
  ["tagline", "Short line", "basic"],
  ["overview", "Overview", "overview"],
  ["features", "Key features", "features"],
  ["specs", "Specifications", "specs"],
  ["handling", "Handling and shipping", "shipping"],
];

const filled = (value) =>
  Array.isArray(value) ? value.some((v) => (typeof v === "string" ? v.trim() : v && Object.values(v).some(Boolean))) : Boolean(String(value || "").trim());

export default function ProductLayout({ fields, data, change }) {
  const panel = ({ id, title, icon, names, hint }) => {
    const group = names.map((name) => fields.find((f) => f.name === name)).filter(Boolean);
    if (!group.length) return null;
    // A card holding one list or picture needs no second label under its heading.
    const [field] = group;
    return (
      <section key={id} id={id} className={card}>
        <CardHead icon={icon} title={title} pill={hint} />
        {group.length === 1 ? (
          <Control field={field} value={data[field.name]} onChange={(v) => change({ ...data, [field.name]: v })} />
        ) : (
          <FieldSet fields={group} value={data} onChange={change} />
        )}
      </section>
    );
  };

  const done = checks.filter(([name]) => filled(data[name])).length;

  return (
    <>
      <nav aria-label="Jump to" className="flex flex-wrap gap-2">
        {[...main, ...side].map(({ id, title }) => (
          <a key={id} href={`#${id}`} className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-600 transition hover:border-gold-500 hover:text-navy-950">
            {title}
          </a>
        ))}
      </nav>

      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="min-w-0 space-y-4">{main.map(panel)}</div>

        <div className="min-w-0 space-y-4">
          {side.map(panel)}

          <section className={card}>
            <CardHead icon={ListChecks} title="Page checklist" />
            <div className="mb-3 h-2 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-gold-gradient transition-all" style={{ width: `${(done / checks.length) * 100}%` }} />
            </div>
            <p className="mb-2 text-sm text-slate-500">
              {done} of {checks.length} filled
            </p>
            <ul className="space-y-1">
              {checks.map(([name, label, target]) => {
                const ok = filled(data[name]);
                const Icon = ok ? CircleCheck : CircleDashed;
                return (
                  <li key={name}>
                    <a href={`#${target}`} className="flex items-center gap-2 rounded-lg px-1.5 py-1 text-base hover:bg-slate-50">
                      <Icon size={18} aria-hidden="true" className={`shrink-0 ${ok ? "text-emerald-600" : "text-amber-500"}`} />
                      <span className={ok ? "text-slate-600" : "font-semibold text-navy-950"}>{label}</span>
                      <span className="sr-only">{ok ? "filled" : "empty"}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
