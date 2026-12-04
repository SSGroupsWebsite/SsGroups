"use client";

// Dropdown in the website theme. The browser's own list cannot be styled.
import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

/** options: [{ value, label, count? }] */
export default function Select({ id, value, onChange, options, label, className = "" }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef(null);
  const list = useRef(null);
  const listId = useId();
  const selected = Math.max(0, options.findIndex((o) => o.value === value));

  useEffect(() => {
    if (!open) return;
    const outside = (e) => !root.current.contains(e.target) && setOpen(false);
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  // Keeps the highlighted row in view in a long list.
  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const show = () => {
    setActive(selected);
    setOpen(true);
  };
  const pick = (i) => {
    onChange(options[i].value);
    setOpen(false);
  };

  const onKeyDown = (e) => {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        show();
      }
      return;
    }
    const moves = { ArrowDown: active + 1, ArrowUp: active - 1, Home: 0, End: options.length - 1 };
    if (e.key in moves) {
      e.preventDefault();
      setActive(Math.min(Math.max(moves[e.key], 0), options.length - 1));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pick(active);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  const row = (o) => (
    <>
      <span className="min-w-0 flex-1 truncate">{o?.label}</span>
      {o?.count !== undefined && (
        <span className="grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-gold-400 px-1.5 text-xs font-bold text-navy-950">{o.count}</span>
      )}
    </>
  );

  return (
    <div ref={root} className={`relative ${className}`}>
      <button
        id={id}
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        // Space would otherwise click the button again after picking.
        onKeyUp={(e) => e.key === " " && e.preventDefault()}
        className={`flex w-full items-center gap-2 rounded-xl border bg-white px-4 py-2.5 text-left text-base font-medium text-navy-900 transition hover:border-gold-500 focus:outline-none focus-visible:ring-4 focus-visible:ring-gold-400/25 ${
          open ? "border-gold-500 ring-4 ring-gold-400/25" : "border-slate-300"
        }`}
      >
        {row(options[selected])}
        <ChevronDown size={18} aria-hidden="true" className={`shrink-0 text-gold-600 transition ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <ul
          ref={list}
          id={listId}
          role="listbox"
          aria-label={label}
          className="absolute left-0 right-0 top-full z-40 mt-2 max-h-72 min-w-56 space-y-0.5 overflow-y-auto rounded-xl border border-gold-500/50 bg-navy-950 p-1.5 shadow-2xl shadow-navy-950/40"
        >
          {options.map((o, i) => (
            <li
              key={o.value}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === selected}
              onPointerMove={() => setActive(i)}
              // Keeps the focus on the button while choosing.
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => {
                // Inside a form label, the click must not reopen the list.
                e.preventDefault();
                pick(i);
              }}
              className={`flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-base font-medium ${
                i === selected ? "bg-gold-gradient text-navy-950" : i === active ? "bg-white/10 text-white" : "text-white/85"
              } ${i === selected && i === active ? "brightness-110" : ""}`}
            >
              {row(o)}
              {i === selected && <Check size={16} aria-hidden="true" className="shrink-0" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
