"use client";

// The "order and show/hide" editor: a fixed list of a page's sections that can be dragged,
// moved with the arrows, and switched on or off. Nothing can be added or removed.
import { useState } from "react";
import { ArrowDown, ArrowUp, GripVertical, Layers } from "lucide-react";
import Img from "@/components/Img";
import CardHead from "./CardHead";
import { arrange } from "@/lib/content/layout";
import { sectionInfo } from "@/lib/content/sectionInfo";

const moveBtn =
  "grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-slate-200 bg-white text-navy-950 transition hover:border-gold-500 hover:bg-gold-300/30 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-slate-200 disabled:hover:bg-white";

export default function SectionsField({ field, value, onChange }) {
  const items = arrange(value, field.options.map((o) => o.id));
  const [dragged, setDragged] = useState(null);
  const [over, setOver] = useState(null);
  const name = (id) => field.options.find((o) => o.id === id)?.label || id;

  const move = (from, to) => {
    if (from === to || to < 0 || to >= items.length) return;
    const next = [...items];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    onChange(next);
  };

  const drop = (id) => {
    const from = items.findIndex((x) => x.id === dragged);
    const to = items.findIndex((x) => x.id === id);
    setDragged(null);
    setOver(null);
    if (from >= 0 && to >= 0) move(from, to);
  };

  return (
    <div className="@container">
      <CardHead icon={Layers} title="Sections (Top to Bottom)" pill="Drag to reorder sections" />

      <ol aria-label={field.label} className="space-y-2">
        {items.map((item, i) => {
          const [image, note] = sectionInfo[field.name]?.[item.id] || [];
          return (
            <li
              key={item.id}
              draggable
              onDragStart={(e) => {
                setDragged(item.id);
                e.dataTransfer.effectAllowed = "move";
                // Firefox only starts a drag when some data is set.
                e.dataTransfer.setData("text/plain", item.id);
              }}
              onDragOver={(e) => {
                if (!dragged) return;
                e.preventDefault();
                setOver(item.id);
              }}
              onDrop={(e) => {
                e.preventDefault();
                drop(item.id);
              }}
              onDragEnd={() => {
                setDragged(null);
                setOver(null);
              }}
              className={`flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border px-2.5 py-2 transition ${
                over === item.id && dragged !== item.id ? "border-gold-500 bg-gold-300/20" : "border-slate-200 bg-slate-50/70"
              } ${dragged === item.id ? "opacity-50" : ""}`}
            >
              <GripVertical size={20} aria-hidden="true" className="shrink-0 cursor-grab text-navy-900 active:cursor-grabbing" />
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-navy-950 text-sm font-bold text-white">{i + 1}</span>
              {image && (
                <span className={`relative hidden h-12 w-24 shrink-0 overflow-hidden rounded-lg bg-white @2xl:block ${item.visible ? "" : "opacity-40 grayscale"}`}>
                  <Img src={`/images/${image}.webp`} alt="" fill sizes="6rem" className={image.startsWith("brand-") ? "object-contain p-1" : "object-cover"} />
                </span>
              )}
              <span className="min-w-36 flex-1">
                <span className={`block text-lg font-bold ${item.visible ? "text-navy-950" : "text-slate-400"}`}>{name(item.id)}</span>
                {note && <span className="block text-sm text-slate-500">{note}</span>}
              </span>

              <button
                type="button"
                role="switch"
                aria-checked={item.visible}
                aria-label={`Show ${name(item.id)}`}
                onClick={() => onChange(items.map((x, j) => (j === i ? { ...x, visible: !x.visible } : x)))}
                className="ml-auto flex w-28 shrink-0 items-center gap-2.5 py-1"
              >
                <span className={`relative h-6 w-12 rounded-full transition ${item.visible ? "bg-gold-500" : "bg-slate-300"}`}>
                  <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${item.visible ? "left-[1.625rem]" : "left-0.5"}`} />
                </span>
                <span className="text-sm font-semibold text-navy-950">{item.visible ? "Shown" : "Hidden"}</span>
              </button>

              <span className="flex shrink-0 gap-1.5">
                <button type="button" aria-label={`Move ${name(item.id)} up`} className={moveBtn} disabled={i === 0} onClick={() => move(i, i - 1)}>
                  <ArrowUp size={16} aria-hidden="true" />
                </button>
                <button type="button" aria-label={`Move ${name(item.id)} down`} className={moveBtn} disabled={i === items.length - 1} onClick={() => move(i, i + 1)}>
                  <ArrowDown size={16} aria-hidden="true" />
                </button>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
