"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight, Gauge, Globe, House, Inbox, Info, Layers, Mail, Menu, Package, Power, Settings, Ship, Truck, X,
} from "lucide-react";
import { GoldRibbon } from "./Waves";

const menu = [
  {
    items: [
      { href: "/admin", label: "Dashboard", icon: Gauge },
      { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
    ],
  },
  {
    title: "Website pages",
    items: [
      { href: "/admin/site/home", label: "Home", icon: House },
      { href: "/admin/site/about", label: "About", icon: Info },
      { href: "/admin/products", label: "Products", icon: Package },
      { href: "/admin/site/services", label: "Services", icon: Truck },
      { href: "/admin/site/global-trade", label: "Global Trade", icon: Ship },
      { href: "/admin/site/contact", label: "Contact", icon: Mail },
      { href: "/admin/pages", label: "Custom Pages", icon: Layers },
    ],
  },
  {
    title: "Setup",
    items: [
      { href: "/admin/site/settings", label: "Site Settings", icon: Settings },
    ],
  },
];

function NavItem({ href, label, icon: Icon, pathname, badge }) {
  const active = href === "/admin" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`flex items-center gap-3.5 rounded-xl px-4 py-[clamp(0.25rem,calc(3.2vh_-_1rem),0.75rem)] text-lg leading-6 font-medium transition [@media(max-height:660px)]:py-1 [@media(max-height:660px)]:text-base [@media(max-height:660px)]:leading-5 ${
        active ? "bg-gold-gradient font-semibold text-navy-950 shadow-[0_0_20px_rgba(217,169,60,0.35)]" : "text-white/90 hover:bg-white/10 hover:text-white"
      }`}
    >
      <Icon size={20} strokeWidth={1.8} className="shrink-0" />
      {label}
      {badge !== undefined && (
        <span className={`ml-auto grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-xs font-bold ${active ? "bg-navy-950 text-white" : "bg-gold-400 text-navy-950"}`}>
          {badge}
        </span>
      )}
    </Link>
  );
}

export default function AdminShell({ brand, email, unread, logoutAction, children }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // The page behind the open menu should not scroll with it.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 flex items-center justify-between bg-navy-950 px-4 py-3 text-white lg:hidden">
        <span className="font-bold">{brand}</span>
        <button type="button" aria-label="Open menu" onClick={() => setOpen(true)} className="rounded-lg border border-white/25 p-2">
          <Menu size={22} />
        </button>
      </div>

      {open && <button type="button" aria-label="Close menu" className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setOpen(false)} />}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[17rem] max-w-[85vw] flex-col border-r border-gold-500/20 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 text-white transition-transform lg:translate-x-0 lg:rounded-r-2xl ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex shrink-0 items-center justify-between px-5 pt-[clamp(0.5rem,2vh,1.25rem)]">
          <Link href="/admin" className="flex items-center gap-3">
            <span className="grid h-13 w-13 shrink-0 [@media(max-height:760px)]:h-11 [@media(max-height:760px)]:w-11 place-items-center rounded-2xl bg-gold-gradient text-xl font-bold text-navy-950 shadow-lg shadow-gold-600/30">S&amp;S</span>
            <span className="leading-tight">
              <span className="block text-lg font-bold">{brand}</span>
              <span className="block text-base text-white/80">Admin Panel</span>
            </span>
          </Link>
          <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="rounded-lg p-1.5 lg:hidden">
            <X size={22} />
          </button>
        </div>
        <GoldRibbon className="h-[clamp(0.75rem,2.8vh,1.75rem)] shrink-0" />

        <nav aria-label="Admin" onClick={(e) => e.target.closest("a") && setOpen(false)} className="min-h-0 flex-1 overflow-y-auto px-4 pb-1 pt-1">
          {menu.map((group, i) => (
            <div key={group.title || "top"} className={i ? "mt-[clamp(0.25rem,2.2vh,1.5rem)]" : ""}>
              {group.title && (
                <p className="mx-4 mb-[clamp(0.125rem,1vh,0.625rem)] border-b border-white/15 pb-[clamp(0.125rem,1vh,0.625rem)] text-xs font-semibold uppercase tracking-[0.24em] text-white/55">{group.title}</p>
              )}
              <div className="space-y-[clamp(0px,0.5vh,0.375rem)]">
                {group.items.map((m) => (
                  <NavItem key={m.href} {...m} pathname={pathname} badge={m.href === "/admin/enquiries" ? unread : undefined} />
                ))}
              </div>
            </div>
          ))}
        </nav>

        <GoldRibbon className="h-[clamp(0.75rem,2.8vh,2rem)] shrink-0 -scale-x-100 [@media(max-height:700px)]:hidden" />
        <div className="shrink-0 px-4 pb-[clamp(0.5rem,1.6vh,1rem)] pt-1">
          <p className="flex items-center gap-3 pb-[clamp(0.375rem,1.2vh,0.75rem)]" title={email}>
            <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold-300 text-base font-bold uppercase text-navy-950">
              {email?.charAt(0)}
            </span>
            <span className="min-w-0 truncate text-sm text-white/85">{email}</span>
          </p>
          <div className="flex gap-2.5">
            <Link href="/" target="_blank" className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-gold-400 py-2 text-sm font-semibold transition hover:bg-gold-400/15">
              <Globe size={16} aria-hidden="true" /> Website
              <ArrowUpRight size={15} aria-hidden="true" className="text-gold-400" />
            </Link>
            <form action={logoutAction} className="flex-1">
              <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 py-2 text-sm font-semibold transition hover:border-red-400 hover:text-red-300">
                <Power size={16} /> Sign out
              </button>
            </form>
          </div>
        </div>
      </aside>

      <div className="min-w-0 lg:pl-[17rem]">
        <main className="w-full px-3 py-3 sm:px-5 sm:py-4">{children}</main>
      </div>
    </div>
  );
}
