import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import SocialIcon from "./SocialIcon";
import GoldWave from "./GoldWave";
import { getCategories, getContent, getNavLinks, getProducts, getSocial } from "@/lib/server/content";
import { groupProducts } from "@/lib/content/categories";
import { telHref } from "@/lib/format";

const col = "lg:border-l lg:border-gold-500/20 lg:px-7";
const iconBox =
  "grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-gold-500/35 bg-white/5 text-gold-400";

function ColumnTitle({ children }) {
  return (
    <>
      <h3 className="text-lg font-bold uppercase tracking-[0.14em] text-white">{children}</h3>
      {/* Gold underline with a small diamond */}
      <span aria-hidden="true" className="mt-2.5 flex items-center gap-2">
        <span className="h-0.5 w-10 rounded-full bg-gold-gradient" />
        <span className="h-1.5 w-1.5 rotate-45 bg-gold-400" />
      </span>
    </>
  );
}

function LinkColumn({ title, links }) {
  return (
    <div className={col}>
      <ColumnTitle>{title}</ColumnTitle>
      <ul className="mt-4 space-y-2">
        {links.map((l) => (
          <li key={`${l.href}-${l.label}`} className="leading-snug">
            <Link
              href={l.href}
              className="group inline-flex items-center text-base text-white/75 transition hover:text-gold-300"
            >
              {/* Dash that grows in on hover */}
              <span
                aria-hidden="true"
                className="h-px w-0 shrink-0 bg-gold-400 transition-all duration-300 group-hover:mr-2 group-hover:w-3"
              />
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function Footer() {
  const [settings, c, navLinks, social, products, l, categories] = await Promise.all([
    getContent("settings"),
    getContent("footer"),
    getNavLinks(),
    getSocial(),
    getProducts(),
    getContent("labels"),
    getCategories(),
  ]);

  const quickLinks = navLinks.map((item) => (item.href === "/about" && l.footerAbout ? { ...item, label: l.footerAbout } : item));
  const count = Math.max(0, Math.min(30, Number(l.footerProductCount) || 0));
  const productLinks = [
    ...(groupProducts(categories, products)[0]?.items || [])
      .slice(0, count)
      .map((p) => ({ label: p.name, href: `/products/${p.slug}` })),
    ...(c.extraProductLabel && c.extraProductHref
      ? [{ label: c.extraProductLabel, href: c.extraProductHref }]
      : []),
  ];
  const emails = settings.emails || [];

  return (
    <footer id="contact" className="relative bg-gradient-to-b from-navy-950 to-navy-900 pt-12">
      <GoldWave fill="var(--color-navy-950)" height="h-16 lg:h-24" className="bottom-full -mb-px" />

      {/* Faint dot texture and gold glows. Clipped here so the wave above the footer is not cut. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,transparent,black)]" />
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-navy-700/50 blur-3xl" />
      </div>

      <div
        data-reveal-stagger
        className="container-x relative grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.9fr_1.25fr_1.6fr_0.85fr] lg:gap-0"
      >
        <div className="flex lg:pr-7">
          <div className="flex w-full items-center justify-center rounded-3xl border border-gold-500/30 bg-gradient-to-b from-white/10 to-white/[0.02] px-4 py-7 shadow-xl shadow-navy-950/60">
            <Logo settings={settings} layout="stacked" />
          </div>
        </div>

        <LinkColumn title={c.quickLinksTitle} links={quickLinks} />
        <LinkColumn title={c.productsTitle} links={productLinks} />

        <div className={col}>
          <ColumnTitle>{c.contactTitle}</ColumnTitle>
          <ul className="mt-4 space-y-3.5 text-base leading-snug text-white/80">
            <li className="flex items-center gap-3">
              <span className={iconBox}>
                <Phone size={17} />
              </span>
              <a href={telHref(settings.phone)} className="transition hover:text-gold-300">
                {settings.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className={iconBox}>
                <Mail size={17} />
              </span>
              <span className="min-w-0 break-all">
                {emails.map((e) => (
                  <a key={e} href={`mailto:${e}`} className="block transition hover:text-gold-300">
                    {e}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className={iconBox}>
                <MapPin size={17} />
              </span>
              <address className="not-italic">{settings.address}</address>
            </li>
          </ul>
        </div>

        <div className={`${col} lg:pr-0`}>
          <ColumnTitle>{c.followTitle}</ColumnTitle>
          <ul className="mt-4 flex flex-wrap gap-3">
            {social.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  aria-label={s.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-11 w-11 place-items-center rounded-full border border-gold-500/50 bg-white/5 text-gold-300 transition duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-gold-400 hover:text-navy-950 hover:shadow-lg hover:shadow-gold-600/40"
                >
                  <SocialIcon name={s.name} size={21} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative bg-navy-950/70 py-4 text-center text-base text-white/60">
        {/* Gold hairline that fades at both ends */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/70 to-transparent"
        />
        <p className="container-x">
          © {new Date().getFullYear()} {c.copyright}
        </p>
      </div>
    </footer>
  );
}
