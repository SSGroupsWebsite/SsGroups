"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";

/** Desktop dropdown for the links that do not fit in the navbar. */
export default function MoreMenu({ links, isActive }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const button = useRef(null);
  const listId = useId();
  const current = links.some((l) => isActive(l.href));

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const outside = (e) => !root.current.contains(e.target) && setOpen(false);
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    // Tabbing out of the list closes it.
    <div ref={root} className="relative" onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-1 whitespace-nowrap px-2.5 py-2 text-base font-medium transition-colors 2xl:px-3.5 ${
          current || open ? "text-gold-400" : "text-white/85 hover:text-white"
        }`}
      >
        More
        <ChevronDown size={16} aria-hidden="true" className={`transition ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <ul
          id={listId}
          className="absolute right-0 top-full mt-3 max-h-[70vh] w-64 space-y-0.5 overflow-y-auto rounded-2xl border border-gold-500/40 bg-navy-950 p-2 shadow-2xl shadow-black/60"
        >
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`block rounded-xl px-3.5 py-2.5 text-base font-medium leading-snug transition ${
                  isActive(l.href) ? "bg-gold-gradient text-navy-950" : "text-white/85 hover:bg-white/10 hover:text-gold-300"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
