"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import MoreMenu from "./MoreMenu";
import SocialIcon from "./SocialIcon";

// The most links the desktop navbar has room for.
const MAX_LINKS = 6;

export default function Navbar({ settings, links = [], social = [], quoteHref = "/contact" }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const close = useCallback(() => setOpen(false), []);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  // Pages made in the admin panel, and anything past the limit, go under "More" on desktop.
  const primary = links.filter((l) => !l.href.startsWith("/p/")).slice(0, MAX_LINKS);
  const extra = links.filter((l) => !primary.includes(l));

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
          scrolled
            ? "bg-navy-950/95 shadow-xl shadow-black/40 backdrop-blur-md"
            : "bg-gradient-to-b from-navy-950/90 to-navy-950/55 backdrop-blur-sm"
        }`}
      >
        {/* Thin gold line under the header, faded at both ends. */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent transition-opacity duration-300 ${
            scrolled ? "opacity-80" : "opacity-40"
          }`}
        />

        <div
          className={`container-wide flex items-center justify-between gap-3 transition-[height] duration-300 2xl:gap-6 ${
            scrolled ? "h-[4.5rem] lg:h-20" : "h-20 lg:h-24"
          }`}
        >
          <Link href="/" aria-label={`${settings.companyName} home`} className="shrink-0">
            <Logo settings={settings} />
          </Link>

          <nav aria-label="Main" className="hidden items-center xl:flex 2xl:gap-2">
            {primary.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`relative whitespace-nowrap px-2.5 py-2 text-base font-medium transition-colors after:absolute after:inset-x-2.5 after:bottom-0 after:h-0.5 after:rounded-full after:bg-gold-gradient after:transition-[scale] after:duration-300 2xl:px-3.5 2xl:after:inset-x-3.5 ${
                  isActive(l.href)
                    ? "text-gold-400 after:scale-x-100"
                    : "text-white/85 after:scale-x-0 hover:text-white hover:after:scale-x-100"
                }`}
              >
                {l.label}
              </Link>
            ))}
            {extra.length > 0 && <MoreMenu links={extra} isActive={isActive} />}
          </nav>

          <div className="flex shrink-0 items-center gap-3 2xl:gap-4">
            {social.length > 0 && (
              <ul className={`hidden items-center gap-1.5 border-r border-white/15 pr-3 2xl:gap-2 2xl:pr-4 ${extra.length ? "2xl:flex" : "xl:flex"}`}>
                {social.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      aria-label={s.name}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white/90 transition hover:-translate-y-0.5 hover:bg-gold-400 hover:text-navy-950"
                    >
                      <SocialIcon name={s.name} size={16} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <Link
              href={quoteHref}
              className="hidden whitespace-nowrap rounded-full bg-gold-gradient px-5 py-2.5 text-base font-semibold text-navy-950 shadow-lg shadow-gold-600/25 ring-1 ring-gold-300/50 transition hover:-translate-y-0.5 hover:shadow-gold-500/45 hover:brightness-110 sm:inline-block 2xl:px-6"
            >
              {settings.quoteLabel}
            </Link>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white transition hover:border-gold-400 hover:text-gold-400 xl:hidden"
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu
        open={open}
        onClose={close}
        settings={settings}
        links={links}
        social={social}
        quoteHref={quoteHref}
        isActive={isActive}
      />
    </>
  );
}
