"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Briefcase, FileText, Globe, House, Info, Mail, Package, Phone, X } from "lucide-react";
import Logo from "./Logo";
import SocialIcon from "./SocialIcon";

// Pages added from the admin panel get the plain page icon.
const icons = {
  "/": House,
  "/about": Info,
  "/products": Package,
  "/services": Briefcase,
  "/global-trade": Globe,
  "/contact": Mail,
};

/** Slide-in sidebar for small screens. Must sit outside the header, whose blur would trap it. */
export default function MobileMenu({ open, onClose, settings, links, social, quoteHref, isActive }) {
  const panel = useRef(null);
  const closeButton = useRef(null);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const opener = document.activeElement;
    // Desktop layout has no sidebar, so close it if the window grows that wide.
    const wide = window.matchMedia("(min-width: 80rem)");
    const onWide = () => wide.matches && onClose();
    const onKey = (e) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;
      // Keep keyboard focus inside the sidebar.
      const items = panel.current.querySelectorAll("a[href], button");
      const first = items[0];
      const last = items[items.length - 1];
      const inside = panel.current.contains(document.activeElement);
      if (e.shiftKey && (!inside || document.activeElement === first)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (!inside || document.activeElement === last)) {
        e.preventDefault();
        first.focus();
      }
    };

    root.style.overflow = "hidden";
    closeButton.current?.focus({ preventScroll: true });
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      opener?.focus?.({ preventScroll: true });
    };
  }, [open, onClose]);

  return (
    <div className="xl:hidden">
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={`fixed right-0 top-0 z-[70] flex h-dvh w-[min(20rem,86vw)] flex-col overflow-y-auto overscroll-contain rounded-l-3xl border-l border-gold-500/40 bg-gradient-to-b from-navy-800 via-navy-900 to-navy-950 duration-300 ease-out ${
          open
            ? "visible translate-x-0 shadow-2xl shadow-black/60 transition-[translate]"
            : "invisible translate-x-full transition-[translate,visibility]"
        }`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold-500/20 blur-3xl" />

        <div className="relative flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
          <Link href="/" onClick={onClose} aria-label={`${settings.companyName} home`} className="min-w-0 origin-left scale-90">
            <Logo settings={settings} />
          </Link>
          <button
            ref={closeButton}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 text-white transition hover:rotate-90 hover:border-gold-400 hover:text-gold-400"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="relative flex flex-1 flex-col gap-1.5 px-4 py-5">
          {links.map((l, i) => {
            const Icon = icons[l.href] || FileText;
            const active = isActive(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                // Items slide in one after another.
                style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
                className={`flex shrink-0 items-center gap-3 rounded-2xl border p-2 text-lg font-medium transition-[translate,opacity,background-color] duration-300 ${
                  open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
                } ${
                  active
                    ? "border-gold-500/50 bg-gradient-to-r from-gold-500/20 to-transparent text-gold-400"
                    : "border-transparent text-white/90 hover:bg-white/5"
                }`}
              >
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${
                    active ? "bg-gold-gradient text-navy-950 shadow-md shadow-gold-600/30" : "bg-white/5 text-gold-400"
                  }`}
                >
                  <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="min-w-0 truncate">{l.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="relative shrink-0 border-t border-white/10 px-5 pb-6 pt-5">
          <Link
            href={quoteHref}
            onClick={onClose}
            className="block rounded-full bg-gold-gradient px-6 py-3 text-center text-lg font-semibold text-navy-950 shadow-lg shadow-gold-600/30"
          >
            {settings.quoteLabel}
          </Link>
          {settings.phone && (
            <a
              href={`tel:${settings.phone.replace(/[^\d+]/g, "")}`}
              className="mt-3 flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-2.5 text-base font-medium text-white/90 transition hover:border-gold-400 hover:text-gold-400"
            >
              <Phone size={16} aria-hidden="true" />
              {settings.phone}
            </a>
          )}
          {social.length > 0 && (
            <ul className="mt-4 flex justify-center gap-3">
              {social.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    aria-label={s.name}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-gold-400 hover:text-navy-950"
                  >
                    <SocialIcon name={s.name} size={18} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
