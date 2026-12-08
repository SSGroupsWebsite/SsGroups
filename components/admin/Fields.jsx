"use client";

// Form controls generated from lib/content/schema.js.
import { useEffect, useId, useState } from "react";
import { ArrowDown, ArrowUp, GripVertical, ImagePlus, ImageUp, Pencil, Plus, Star, Trash2, X } from "lucide-react";
import ConfirmButton from "./ConfirmButton";
import MediaBrowser from "./MediaBrowser";
import SectionsField from "./SectionsField";
import Select from "./Select";
import { Icon, iconGroups } from "@/lib/icons";
import { iconBtn, input, labelCls, secondaryBtn, sizeText, smallBtn, thumb } from "./ui";

/** Field types that need the full width of the form. */
const WIDE = ["textarea", "image", "images", "strings", "list", "group", "sections"];

let counter = 0;
const uid = () => `k${(counter += 1)}`;

function move(array, from, to) {
  const next = [...array];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

/** Stable React keys for rows that can be reordered and removed. */
function useRows(items, onChange) {
  const [keys, setKeys] = useState(() => items.map(uid));
  if (keys.length !== items.length) setKeys(items.map(uid));

  return {
    keys,
    add(item, first) {
      const key = uid();
      setKeys(first ? [key, ...keys] : [...keys, key]);
      onChange(first ? [item, ...items] : [...items, item]);
      return key;
    },
    set(i, item) {
      onChange(items.map((x, j) => (j === i ? item : x)));
    },
    remove(i) {
      setKeys(keys.filter((_, j) => j !== i));
      onChange(items.filter((_, j) => j !== i));
    },
    move(i, to) {
      if (to < 0 || to >= items.length) return;
      setKeys(move(keys, i, to));
      onChange(move(items, i, to));
    },
  };
}

/** Drag-and-drop for rows. Only the handle starts a drag, so text inside inputs can still be selected. */
function useDrag(rows) {
  const [from, setFrom] = useState(null);
  const [over, setOver] = useState(null);
  const end = () => {
    setFrom(null);
    setOver(null);
  };

  return {
    handle: (key) => ({
      draggable: true,
      onDragStart(e) {
        e.stopPropagation();
        setFrom(key);
        e.dataTransfer.effectAllowed = "move";
        // Firefox only starts a drag when some data is set. A private type cannot be dropped into a text box.
        e.dataTransfer.setData("application/x-row", key);
        const row = e.currentTarget.closest("li");
        if (row) e.dataTransfer.setDragImage(row, 20, 20);
      },
      onDragEnd: end,
    }),
    // "from" is only set for drags of this list, so a list inside a row does not move its parent.
    target: (key) => ({
      onDragOver(e) {
        if (!from) return;
        e.preventDefault();
        e.stopPropagation();
        setOver(key);
      },
      onDrop(e) {
        if (!from) return;
        e.preventDefault();
        e.stopPropagation();
        const a = rows.keys.indexOf(from);
        const b = rows.keys.indexOf(key);
        end();
        if (a >= 0 && b >= 0 && a !== b) rows.move(a, b);
      },
    }),
    look(key, base) {
      if (from === key) return `${base} opacity-50`;
      return from && over === key ? "border-gold-500 bg-gold-300/20" : base;
    },
  };
}

function Handle(props) {
  return (
    <span {...props} aria-hidden="true" title="Drag to move" className="shrink-0 cursor-grab py-2 text-navy-900 active:cursor-grabbing">
      <GripVertical size={20} />
    </span>
  );
}

const Count = ({ n }) => <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy-950 text-base font-bold text-white">{n}</span>;

/** Up, down and a two-step delete for one row. */
function RowButtons({ i, total, name, rows }) {
  return (
    <>
      <button type="button" aria-label={`Move ${name} up`} className={iconBtn} disabled={i === 0} onClick={() => rows.move(i, i - 1)}>
        <ArrowUp size={19} aria-hidden="true" />
      </button>
      <button type="button" aria-label={`Move ${name} down`} className={iconBtn} disabled={i === total - 1} onClick={() => rows.move(i, i + 1)}>
        <ArrowDown size={19} aria-hidden="true" />
      </button>
      <ConfirmButton
        ariaLabel={`Remove ${name}`}
        label={<Trash2 size={18} aria-hidden="true" />}
        confirmLabel="Remove?"
        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-red-200 bg-white text-red-600 shadow-sm transition hover:bg-red-50"
        armedClassName="h-11 shrink-0 rounded-xl bg-red-600 px-3 text-sm font-semibold text-white"
        onConfirm={() => rows.remove(i)}
      />
    </>
  );
}

function AddButton({ onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mx-auto flex w-fit items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 px-8 py-2 text-base font-semibold text-navy-950 transition hover:border-gold-500 hover:bg-gold-300/20"
    >
      <Plus size={19} aria-hidden="true" /> {children}
    </button>
  );
}

function Modal({ title, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/70 p-4 backdrop-blur-sm">
      <div role="dialog" aria-modal="true" aria-label={title} className="flex max-h-[88vh] w-full max-w-4xl flex-col rounded-2xl bg-slate-50 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 sm:px-6 sm:py-4">
          <h3 className="text-xl font-bold text-navy-900">{title}</h3>
          <button type="button" aria-label="Close" onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-200">
            <X size={22} />
          </button>
        </div>
        <div className="overflow-y-auto p-3 sm:p-6">{children}</div>
      </div>
    </div>
  );
}

/** The picture in its own shape: the box is the picture, so there are no empty bands. */
function Preview({ url, className, width }) {
  return url ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={thumb(url, width)} alt="" draggable={false} className={`${className} bg-slate-200`} />
  ) : (
    <span className="grid h-24 w-40 shrink-0 place-items-center rounded-lg bg-slate-200 text-slate-400">
      <ImagePlus size={28} strokeWidth={1.5} />
    </span>
  );
}

/** Real size of the original file (the preview is a smaller copy). */
function ImageSize({ url, className = "" }) {
  const [size, setSize] = useState(null);

  useEffect(() => {
    if (!url) return;
    const probe = new window.Image();
    probe.onload = () => setSize({ url, text: sizeText(probe.naturalWidth, probe.naturalHeight) });
    probe.src = url;
    return () => {
      probe.onload = null;
    };
  }, [url]);

  // A size measured for the previous picture is not shown for the new one.
  return size && size.url === url ? <p className={className}>{size.text}</p> : null;
}

function ImageField({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState("");
  return (
    <div className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
      <Preview url={value} width={720} className="h-auto max-h-44 w-auto max-w-full rounded-lg sm:max-w-sm" />
      <div className="min-w-0 space-y-2">
        <div className="flex flex-wrap gap-2 whitespace-nowrap">
          <button type="button" className={secondaryBtn} onClick={() => setOpen(true)}>
            <ImageUp size={18} aria-hidden="true" />
            {value ? "Change image" : "Choose image"}
          </button>
          {value && <ConfirmButton label="Remove" confirmLabel="Confirm" onConfirm={() => onChange("")} />}
        </div>
        <ImageSize url={value} className="text-sm font-semibold text-navy-900" />
        {value && saved && <p role="status" className="text-sm font-medium text-emerald-700">{saved}</p>}
        {value && <p className="text-sm text-slate-500">A new picture in the same shape will fit best.</p>}
      </div>
      {open && (
        <Modal title="Choose an image" onClose={() => setOpen(false)}>
          <MediaBrowser
            onSelect={(url, note) => {
              onChange(url);
              setSaved(note || "");
              setOpen(false);
            }}
          />
        </Modal>
      )}
    </div>
  );
}

function ImagesField({ value, onChange }) {
  const items = value || [];
  const rows = useRows(items, onChange);
  const drag = useDrag(rows);
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState("");

  return (
    <div>
      <ul className="mb-3 flex flex-wrap items-start gap-3 empty:hidden">
        {items.map((url, i) => {
          const key = rows.keys[i];
          return (
            <li key={key} {...drag.handle(key)} {...drag.target(key)} className={`w-44 w-full cursor-grab rounded-xl border p-2 sm:w-56 ${drag.look(key, "border-slate-200 bg-slate-50")}`}>
              <span className="relative block">
                <Preview url={url} width={480} className="h-auto w-full rounded-lg" />
                <span className="absolute left-1.5 top-1.5">
                  <Count n={i + 1} />
                </span>
              </span>
              <ImageSize url={url} className="mt-1.5 text-xs font-semibold text-navy-900" />
              <div className="mt-2 flex items-center justify-between gap-1">
                <button type="button" className={smallBtn} disabled={i === 0} onClick={() => rows.move(i, 0)}>
                  <Star size={14} aria-hidden="true" /> Make first
                </button>
                <ConfirmButton ariaLabel={`Remove image ${i + 1}`} label={<Trash2 size={16} aria-hidden="true" />} confirmLabel="Sure?" onConfirm={() => rows.remove(i)} />
              </div>
            </li>
          );
        })}
      </ul>
      <AddButton onClick={() => setOpen(true)}>Add image</AddButton>
      {saved && <p role="status" className="text-center text-sm font-medium text-emerald-700">{saved}</p>}
      {open && (
        <Modal title="Add an image" onClose={() => setOpen(false)}>
          <MediaBrowser
            onSelect={(url, note) => {
              rows.add(url);
              setSaved(note || "");
              setOpen(false);
            }}
          />
        </Modal>
      )}
    </div>
  );
}

/** All icons under their headings, with a search over icon and heading names. */
function IconPicker({ value, onSelect }) {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const found = iconGroups
    .map(([label, names]) => [label, label.toLowerCase().includes(needle) ? names : names.filter((n) => n.toLowerCase().includes(needle))])
    .filter(([, names]) => names.length);

  return (
    <>
      <input
        type="search"
        autoFocus
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search icons"
        placeholder="Search icons, for example fish, ship, metal"
        className={`${input} mb-4`}
      />
      {!found.length && <p className="py-6 text-center text-slate-500">No icon matches this search.</p>}
      {found.map(([label, names]) => (
        <section key={label} className="mb-4 last:mb-0">
          <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-slate-500">{label}</h4>
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-7">
            {names.map((name) => (
              <li key={name}>
                <button
                  type="button"
                  onClick={() => onSelect(name)}
                  title={name}
                  className={`flex w-full flex-col items-center gap-2 rounded-xl border px-1 py-3 text-xs transition hover:border-gold-500 ${
                    name === value ? "border-gold-500 bg-gold-300/30" : "border-slate-200 bg-white"
                  }`}
                >
                  <Icon name={name} size={26} />
                  <span className="max-w-full truncate">{name}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

function IconField({ value, onChange }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button type="button" className={`${secondaryBtn} w-full justify-start`} onClick={() => setOpen(true)}>
        <Icon name={value} size={22} className="text-gold-600" />
        {value || "Choose icon"}
      </button>
      {open && (
        <Modal title="Choose an icon" onClose={() => setOpen(false)}>
          <IconPicker
            value={value}
            onSelect={(name) => {
              onChange(name);
              setOpen(false);
            }}
          />
        </Modal>
      )}
    </div>
  );
}

function StringsField({ field, value, onChange }) {
  const items = value || [];
  const rows = useRows(items, onChange);
  const drag = useDrag(rows);

  return (
    <div className="space-y-2">
      <ol className="space-y-2 empty:hidden">
        {items.map((text, i) => {
          const key = rows.keys[i];
          const props = {
            "aria-label": `${field.label} ${i + 1}`,
            value: text,
            onChange: (e) => rows.set(i, e.target.value),
            className: `${input} min-w-52 flex-1`,
          };
          return (
            <li key={key} {...drag.target(key)} className={`flex flex-wrap items-center gap-3 rounded-xl border p-2.5 ${drag.look(key, "border-slate-200 bg-slate-50/70")}`}>
              <Handle {...drag.handle(key)} />
              <Count n={i + 1} />
              {field.long ? <textarea rows={3} {...props} /> : <input {...props} />}
              <span className="ml-auto flex gap-2">
                <RowButtons i={i} total={items.length} name={`line ${i + 1}`} rows={rows} />
              </span>
            </li>
          );
        })}
      </ol>
      <AddButton onClick={() => rows.add("")}>Add line</AddButton>
    </div>
  );
}

function ListField({ field, value, onChange }) {
  const items = value || [];
  const rows = useRows(items, onChange);
  const drag = useDrag(rows);
  const [openKey, setOpenKey] = useState(null);
  const image = field.fields.find((f) => f.type === "image");
  const icon = field.fields.find((f) => f.type === "icon");
  // The grey line under each title comes from the row's first other piece of text.
  const texts = field.fields.filter((f) => f.name !== field.titleKey && (!f.type || f.type === "text" || f.type === "textarea"));

  const addButton = <AddButton onClick={() => setOpenKey(rows.add({}, field.addFirst))}>Add new</AddButton>;

  return (
    <div className="@container space-y-2">
      {field.addFirst && addButton}
      <ol className="space-y-2 empty:hidden">
        {items.map((item, i) => {
          const key = rows.keys[i];
          const open = openKey === key;
          const title = item[field.titleKey] || `Item ${i + 1}`;
          const note = texts.map((f) => item[f.name]).find((v) => typeof v === "string" && v.trim());
          const picture = image && item[image.name];
          const toggle = () => setOpenKey(open ? null : key);
          return (
            <li key={key} {...drag.target(key)} className={`rounded-xl border transition ${drag.look(key, open ? "border-gold-500 bg-white shadow-md" : "border-slate-200 bg-slate-50/70")}`}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 p-2.5">
                <Handle {...drag.handle(key)} />
                <Count n={i + 1} />
                {picture ? (
                  <span className="hidden shrink-0 @md:block">
                    <Preview url={picture} className="h-auto max-h-14 w-auto max-w-28 rounded-lg" />
                  </span>
                ) : icon ? (
                  <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white @md:grid">
                    <Icon name={item[icon.name]} size={24} className="text-gold-600" />
                  </span>
                ) : null}
                <button type="button" aria-expanded={open} onClick={toggle} className="min-w-36 flex-1 text-left">
                  <span className="line-clamp-1 text-lg font-bold text-navy-950">{title}</span>
                  {note && <span className="line-clamp-1 text-sm text-slate-500">{note}</span>}
                </button>
                <span className="ml-auto flex flex-wrap justify-end gap-2">
                  <button type="button" onClick={toggle} className={open ? "inline-flex h-11 items-center gap-2 rounded-xl bg-navy-950 px-4 text-base font-semibold text-white" : `${secondaryBtn} h-11`}>
                    {open ? <X size={17} aria-hidden="true" /> : <Pencil size={16} aria-hidden="true" />}
                    {open ? "Close" : "Edit"}
                  </button>
                  <RowButtons i={i} total={items.length} name={title} rows={rows} />
                </span>
              </div>
              {open && (
                <div className="border-t border-slate-200 p-4">
                  <FieldSet fields={field.fields} value={item} onChange={(next) => rows.set(i, next)} />
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {!field.addFirst && addButton}
    </div>
  );
}

/** A colour picker. Empty means the website's own colour. */
function ColorField({ id, value, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <input
        id={id}
        type="color"
        value={value || "#000000"}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-16 cursor-pointer rounded-lg border border-slate-300 bg-white p-1"
      />
      <span className="font-medium text-slate-600">{value || "Default (original design)"}</span>
      {value && (
        <button type="button" className={smallBtn} onClick={() => onChange("")}>
          Use default
        </button>
      )}
    </div>
  );
}

export function Control({ field, value, onChange, id }) {
  switch (field.type) {
    case "textarea":
      return <textarea id={id} rows={4} value={value || ""} onChange={(e) => onChange(e.target.value)} className={input} />;
    case "number":
      return <input id={id} type="number" value={value ?? 0} onChange={(e) => onChange(e.target.value)} className={input} />;
    case "link": {
      const bad = value && !/^(\/(?!\/)|#|https:\/\/|mailto:|tel:)/i.test(value);
      return (
        <>
          <input id={id} value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder="/contact or https://..." className={input} />
          {bad && <p className="mt-1 text-sm font-medium text-red-600">Start with / or https:// (otherwise it will not be saved).</p>}
        </>
      );
    }
    case "select":
      return (
        <Select
          id={id}
          value={value || field.options[0]}
          onChange={onChange}
          options={field.options.map((o) => ({ value: o, label: field.labels?.[o] || o }))}
        />
      );
    case "boolean":
      return (
        <button
          id={id}
          type="button"
          role="switch"
          aria-checked={value === true}
          onClick={() => onChange(value !== true)}
          className="flex items-center gap-3 py-2"
        >
          <span className={`relative h-7 w-12 rounded-full transition ${value ? "bg-gold-500" : "bg-slate-300"}`}>
            <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${value ? "left-6" : "left-1"}`} />
          </span>
          <span className="font-medium text-slate-600">{value ? "Yes" : "No"}</span>
        </button>
      );
    case "color":
      return <ColorField id={id} value={value} onChange={onChange} />;
    case "image":
      return <ImageField value={value} onChange={onChange} />;
    case "images":
      return <ImagesField value={value} onChange={onChange} />;
    case "icon":
      return <IconField value={value} onChange={onChange} />;
    case "strings":
      return <StringsField field={field} value={value} onChange={onChange} />;
    case "list":
      return <ListField field={field} value={value} onChange={onChange} />;
    case "sections":
      return <SectionsField field={field} value={value} onChange={onChange} />;
    case "group":
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <FieldSet fields={field.fields} value={value || {}} onChange={onChange} />
        </div>
      );
    default:
      return <input id={id} value={value || ""} onChange={(e) => onChange(e.target.value)} className={input} />;
  }
}

export function Field({ field, value, onChange }) {
  const id = useId();
  // Internal id of a list row: kept in the data, never shown.
  if (field.type === "key") return null;
  // This list draws its own heading.
  if (field.type === "sections") {
    return (
      <div className="col-span-full">
        <SectionsField field={field} value={value} onChange={onChange} />
      </div>
    );
  }
  return (
    <div className={WIDE.includes(field.type) ? "col-span-full" : "min-w-0"}>
      <label htmlFor={id} className={labelCls}>
        {field.label}
      </label>
      <Control id={id} field={field} value={value} onChange={onChange} />
      {field.hint && <p className="mt-1 text-sm text-slate-500">{field.hint}</p>}
    </div>
  );
}

export function FieldSet({ fields, value, onChange }) {
  return (
    <div className="@container">
      <div className="grid grid-cols-1 gap-4 @lg:grid-cols-2 @4xl:grid-cols-3">
        {fields.map((f) => (
          <Field key={f.name} field={f} value={value?.[f.name]} onChange={(next) => onChange({ ...value, [f.name]: next })} />
        ))}
      </div>
    </div>
  );
}
