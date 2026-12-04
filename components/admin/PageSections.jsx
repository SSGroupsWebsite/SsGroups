"use client";

import { Fragment, useState } from "react";
import { Building2, Image as ImageIcon, Layers, Menu, Palette, PanelBottom, SearchX, Type } from "lucide-react";
import Editor from "./Editor";

/** Site Settings parts show an icon; page sections show their number. */
const PART_ICONS = {
  settings: Building2,
  theme: Palette,
  navigation: Menu,
  labels: Type,
  artwork: ImageIcon,
  footer: PanelBottom,
  notFoundPage: SearchX,
};

/** "Products page: top banner" is listed as "Top banner" under the heading "Products page". */
function splitTitle(title) {
  const [, group, rest] = title.match(/^(.*page): (.+)$/i) || [];
  return group ? { group, name: rest.charAt(0).toUpperCase() + rest.slice(1) } : { group: "", name: title };
}

/**
 * The sections of one website page on a single screen: a section list on the left and the
 * chosen section's form on the right. Opened editors stay mounted, so typing is not lost.
 */
export default function PageSections({ parts, viewHref, defaultOpen }) {
  const [active, setActive] = useState(defaultOpen || parts[0]?.id);
  const [visited, setVisited] = useState(() => new Set([defaultOpen || parts[0]?.id]));
  const [unsaved, setUnsaved] = useState({});

  const show = (id) => {
    setActive(id);
    setVisited((v) => new Set(v).add(id));
  };

  const markUnsaved = (id, value) => setUnsaved((u) => (Boolean(u[id]) === value ? u : { ...u, [id]: value }));

  return (
    <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[15rem_minmax(0,1fr)]">
      <nav
        aria-label="Sections"
        className="thin-scroll flex min-w-0 gap-1.5 overflow-x-auto rounded-2xl border border-slate-200/70 bg-white p-2.5 shadow-[0_6px_20px_rgba(15,40,90,0.08)] xl:sticky xl:top-4 xl:max-h-[calc(100vh-2rem)] xl:flex-col xl:gap-1 xl:overflow-y-auto"
      >
        <div className="hidden items-center justify-between gap-2 border-b border-slate-100 px-2 pb-3 pt-1.5 xl:flex">
          <p className="flex items-center gap-2.5 text-base font-bold uppercase text-navy-950">
            <Layers size={20} aria-hidden="true" />
            Sections
          </p>
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-sm font-semibold text-navy-900">{parts.length}</span>
        </div>
        {parts.map((part, i) => {
          const on = part.id === active;
          const { group, name } = splitTitle(part.title);
          const Icon = PART_ICONS[part.id];
          const heading = group && group !== splitTitle(parts[i - 1]?.title || "").group;
          return (
            <Fragment key={part.id}>
              {heading && <p className="hidden px-2 pb-0.5 pt-3 text-xs font-bold uppercase tracking-wider text-slate-400 xl:block">{group}</p>}
              <button
                type="button"
                title={part.title}
                aria-current={on ? "true" : undefined}
                onClick={() => show(part.id)}
                className={`flex shrink-0 items-center gap-2.5 rounded-xl border px-2.5 py-2 text-left text-base font-medium transition xl:w-full ${
                  on ? "border-navy-950 bg-navy-950 text-white shadow-md" : "border-transparent text-navy-950 hover:border-gold-500 hover:bg-gold-300/20"
                }`}
              >
                <span
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-md text-xs font-bold ${on ? "bg-gold-gradient text-navy-950" : "bg-slate-100 text-navy-900"}`}
                >
                  {Icon ? <Icon size={14} aria-hidden="true" /> : i + 1}
                </span>
                {/* On small screens the headings are hidden, so each button shows the full title. */}
                <span className="whitespace-nowrap leading-snug xl:hidden">{part.title}</span>
                <span className="hidden min-w-0 flex-1 leading-snug xl:block">{name}</span>
                {unsaved[part.id] && <span title="Unsaved changes" className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-500" />}
              </button>
            </Fragment>
          );
        })}
      </nav>

      <div className="min-w-0">
        {parts.map((part) =>
          visited.has(part.id) ? (
            <section key={part.id} className={part.id === active ? "" : "hidden"}>
              <div className="mb-3 border-l-4 border-gold-500 pl-4">
                <h2 className="text-2xl font-bold text-navy-950">{part.title}</h2>
                <p className="text-base text-slate-500">{part.help || "Change the text and pictures here, then press Save Changes."}</p>
              </div>
              <Editor
                fields={part.fields}
                initial={part.initial}
                action={part.action}
                viewHref={viewHref}
                onDirtyChange={(value) => markUnsaved(part.id, value)}
              />
            </section>
          ) : null
        )}
      </div>
    </div>
  );
}
