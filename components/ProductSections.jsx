// Sections of the Products page. c is the whole "productsPage" content.
import Link from "next/link";
import { Boxes, Check, PackageSearch, Send } from "lucide-react";
import GoldWave from "./GoldWave";
import { DotMap, GoldHeading, Horizon } from "./GoldHeading";
import Img from "./Img";
import WhatsAppIcon from "./WhatsAppIcon";
import { Icon, icons } from "@/lib/icons";
import { waHref } from "@/lib/format";
import { getContent } from "@/lib/server/content";

export async function Card({ product }) {
  const l = await getContent("labels");
  const { slug, name, image, icon, tagline, features = [] } = product;
  const href = `/products/${slug}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-300/40 transition duration-300 hover:-translate-y-2 hover:border-gold-500/70 hover:shadow-2xl hover:shadow-gold-600/20">
      {/* Photos are shown whole, never cropped */}
      <Link href={href} tabIndex={-1} aria-hidden="true" className="relative block aspect-square overflow-hidden bg-navy-900">
        <Img src={image} alt="" fill sizes="(min-width:1280px) 33vw, (min-width:640px) 50vw, 100vw" className="object-contain" />
      </Link>
      <span aria-hidden="true" className="block h-1 bg-gold-gradient" />

      <div className="relative flex flex-1 flex-col px-5 pb-6 pt-11 sm:px-6">
        <span className="absolute -top-8 left-5 grid h-16 w-16 place-items-center rounded-2xl border-4 border-white bg-navy-900 text-gold-400 shadow-lg transition duration-300 group-hover:bg-gold-500 group-hover:text-navy-950 sm:left-6">
          <Icon name={icon} size={28} strokeWidth={1.6} />
        </span>
        <h3 className="text-2xl font-bold">
          <Link href={href} className="hover:text-gold-600">
            {name}
          </Link>
        </h3>
        <p className="mt-2 text-base leading-relaxed text-slate-600">{tagline}</p>

        {features.length > 0 && (
          <ul className="mt-4 space-y-2.5 border-t border-slate-200 pt-4">
            {features.slice(0, 3).map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-base leading-snug text-navy-800">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-gradient text-navy-950">
                  <Check size={12} strokeWidth={3.5} aria-hidden="true" />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
          <Link
            href={href}
            className="rounded-full border-2 border-navy-900 py-2 text-center text-base font-semibold transition hover:bg-navy-900 hover:text-white"
          >
            {l.viewDetails}<span className="sr-only">: {name}</span>
          </Link>
          <Link
            href={l.quoteHref || "/contact"}
            className="rounded-full bg-gold-gradient py-2.5 text-center text-base font-semibold text-navy-950 shadow-md shadow-gold-600/25 transition hover:brightness-110"
          >
            {l.enquire}<span className="sr-only">: {name}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

/**
 * One product group on a light background.
 * topColor - when set, a gold curve joins this section to a dark one above it.
 */
export function ProductGroup({ id, icon, badge, title, subtitle, items, topColor }) {
  if (!items.length) return null;

  return (
    <section id={id} className={`relative isolate overflow-hidden bg-slate-50 pb-20 text-navy-900 lg:pb-28 ${topColor ? "pt-24 lg:pt-36" : "pt-20 lg:pt-28"}`}>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(color-mix(in_srgb,var(--color-navy-800)_12%,transparent)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      <div aria-hidden="true" className="absolute -left-32 bottom-24 -z-10 h-96 w-96 rounded-full bg-gold-400/15 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-32 top-40 -z-10 h-96 w-96 rounded-full bg-sky-400/15 blur-3xl" />
      {topColor && <GoldWave variant="b" fill={topColor} fillSide="above" height="h-14 lg:h-24" className="-top-px" />}

      <div className="container-x">
        <GoldHeading light badge={badge} title={title} subtitle={subtitle} icon={icons[icon] || Boxes} />

        {/* Wrapping keeps a short last row in the middle */}
        <ul data-reveal-stagger className="mx-auto mt-12 flex max-w-md flex-wrap justify-center gap-6 sm:max-w-none">
          {items.map((product) => (
            <li key={product.slug} className="w-full sm:w-[calc(50%-0.75rem)] xl:w-[calc(33.333%-1rem)]">
              <Card product={product} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** "Don't see what you need?" panel. */
export async function RequestProduct({ content: c, whatsapp, nextColor = "#f8fafc" }) {
  const l = await getContent("labels");

  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pb-32 pt-20 lg:pb-44 lg:pt-28">
      <DotMap />
      <Horizon className="absolute inset-x-0 bottom-0 -z-10 h-56 opacity-60" />

      <div className="container-x">
        {/* The 1px padding over a gradient draws the gold border. */}
        <div data-reveal className="mx-auto max-w-4xl rounded-[2rem] bg-gradient-to-b from-gold-300 via-white/15 to-sky-400/50 p-px shadow-2xl shadow-black/60">
          <div className="rounded-[calc(2rem-1px)] bg-navy-950/85 px-5 py-10 text-center backdrop-blur-md sm:px-12 sm:py-14">
            <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gold-gradient text-navy-950 shadow-[0_0_34px_color-mix(in_srgb,var(--color-gold-500)_55%,transparent)]">
              <PackageSearch size={38} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-5xl">{c.requestTitle}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">{c.requestText}</p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                href={l.quoteHref || "/contact"}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gold-gradient px-9 py-3.5 text-lg font-semibold text-navy-950 shadow-xl shadow-gold-600/30 transition hover:-translate-y-0.5 hover:brightness-110"
              >
                <Send size={20} aria-hidden="true" />
                {c.requestButton}
              </Link>
              {whatsapp && (
                <a
                  href={waHref(whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-white/60 bg-white/5 px-9 py-3 text-lg font-semibold transition hover:-translate-y-0.5 hover:border-gold-400 hover:text-gold-400"
                >
                  <WhatsAppIcon />
                  {l.whatsapp}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <GoldWave variant="hero" fill={nextColor} height="h-14 lg:h-24" className="-bottom-px" />
    </section>
  );
}
