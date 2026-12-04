// Sections of a single product's page. c is the shared "productDetailPage" content.
import Link from "next/link";
import { Boxes, Check, ChevronRight, ClipboardList, FileCheck2, Send, Truck } from "lucide-react";
import GoldWave from "./GoldWave";
import { GoldHeading } from "./GoldHeading";
import Img from "./Img";
import { Card } from "./ProductSections";
import WhatsAppIcon from "./WhatsAppIcon";
import { Icon, icons } from "@/lib/icons";
import { waHref } from "@/lib/format";
import { getCategories, getContent } from "@/lib/server/content";

export async function DetailHero({ product, content: c, whatsapp, nextColor = "#f8fafc" }) {
  const [l, categories] = await Promise.all([getContent("labels"), getCategories()]);
  // The product is pre-selected on the enquiry form when the button opens the contact page.
  const quote = l.quoteHref || "/contact";
  const { slug, name, icon, tagline, group, image, specs = [] } = product;
  const gallery = product.gallery?.length ? product.gallery : [image];
  const category = categories.find((item) => item.key === group);
  const GroupIcon = icons[category?.icon] || Boxes;
  // The last word of the name is gold.
  const words = name.trim().split(" ");
  const gold = words.pop();

  return (
    <section className="relative isolate overflow-hidden bg-navy-950">
      {/* A soft, blurred copy of the product photo tints the background */}
      <div aria-hidden="true" className="absolute inset-0 -z-20 opacity-25">
        <Img src={image} alt="" fill sizes="30vw" className="scale-125 object-cover blur-3xl" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/40" />

      <div className="container-x grid items-center gap-10 pb-24 pt-24 sm:pt-28 lg:grid-cols-2 lg:gap-16 lg:pb-36 lg:pt-40">
        <div className="hero-in">
          <nav aria-label="Breadcrumb" className="text-base text-white/80 sm:text-lg">
            <ol className="flex flex-wrap items-center gap-2.5">
              <li>
                <Link href="/" className="hover:text-gold-400">
                  {l.home}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={16} />
              </li>
              <li>
                <Link href="/products" className="hover:text-gold-400">
                  {l.products}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={16} />
              </li>
              <li aria-current="page" className="font-semibold text-gold-400">
                {name}
              </li>
            </ol>
          </nav>

          {category && (
          <p className="mt-6 inline-flex items-center gap-2.5 rounded-xl border border-gold-500 bg-navy-950/60 px-4 py-1.5 text-sm font-semibold uppercase tracking-[0.18em] text-gold-300 shadow-[0_0_20px_color-mix(in_srgb,var(--color-gold-500)_30%,transparent)] sm:text-base">
            <GroupIcon size={18} aria-hidden="true" />
            {category.name}
          </p>
          )}

          <h1 className="mt-4 text-[clamp(2.25rem,4.6vw,4.5rem)] font-bold leading-[1.12]">
            {words.length > 0 && <>{words.join(" ")} </>}
            <span className="text-gold-gradient">{gold}</span>
          </h1>
          <svg aria-hidden="true" viewBox="0 0 400 24" preserveAspectRatio="none" className="mt-2 h-3.5 w-52 text-gold-500 sm:w-72">
            <path d="M2 20C90 6 240 2 398 14C250 9 110 12 2 20Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </svg>

          {tagline && <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">{tagline}</p>}

          {/* The first few specifications at a glance */}
          {specs.length > 0 && (
            <dl className="mt-7 grid max-w-xl gap-3 sm:grid-cols-2">
              {specs.slice(0, 2).map(({ label, value }, i) => (
                <div key={`${label}-${i}`} className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 backdrop-blur-sm">
                  <dt className="text-sm font-semibold uppercase tracking-wider text-gold-400">{label}</dt>
                  <dd className="mt-1 text-base leading-snug text-white/90">{value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            {c.quoteLabel && (
              <Link
                href={quote === "/contact" ? `/contact?product=${encodeURIComponent(slug)}` : quote}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gold-gradient px-8 py-3.5 text-lg font-semibold text-navy-950 shadow-xl shadow-gold-600/30 transition hover:-translate-y-0.5 hover:brightness-110"
              >
                <Send size={20} aria-hidden="true" />
                {c.quoteLabel}
              </Link>
            )}
            {c.whatsappLabel && whatsapp && (
              <a
                href={waHref(whatsapp, String(c.whatsappMessage || "").replaceAll("{name}", name))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-white/60 bg-white/5 px-8 py-3 text-lg font-semibold transition hover:-translate-y-0.5 hover:border-gold-400 hover:text-gold-400"
              >
                <WhatsAppIcon />
                {c.whatsappLabel}
              </a>
            )}
          </div>
        </div>

        <div className="mx-auto w-full max-w-xl lg:max-w-[38rem]">
          <div className="relative">
            <div aria-hidden="true" className="absolute inset-6 rounded-full bg-gold-500/25 blur-3xl" />
            {/* The 1px padding over a gradient draws the gold border. */}
            <div className="relative rounded-[2rem] bg-gradient-to-br from-gold-300 via-white/10 to-sky-400/50 p-px shadow-2xl shadow-black/60">
              <div className="relative aspect-square overflow-hidden rounded-[calc(2rem-1px)] bg-navy-900">
                <Img src={gallery[0]} alt={name} fill priority sizes="(min-width:1024px) 40rem, 100vw" className="animate-kenburns object-contain" />
              </div>
            </div>
            <span className="animate-float-slow absolute -right-2 -top-5 grid h-16 w-16 place-items-center rounded-2xl bg-gold-gradient text-navy-950 shadow-[0_0_34px_color-mix(in_srgb,var(--color-gold-500)_55%,transparent)] sm:-right-4 sm:h-20 sm:w-20">
              <Icon name={icon} size={36} strokeWidth={1.6} />
            </span>
          </div>

          {gallery.length > 1 && (
            <ul className="mt-4 grid grid-cols-3 gap-3 sm:gap-4">
              {gallery.slice(1).map((photo, i) => (
                <li key={`${photo}-${i}`} className="relative aspect-square overflow-hidden rounded-2xl border border-white/20 bg-navy-900">
                  <Img src={photo} alt={`${name} photo ${i + 2}`} fill sizes="13rem" className="object-contain" />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <GoldWave variant="hero" fill={nextColor} height="h-14 lg:h-24" className="-bottom-px" />
    </section>
  );
}

export async function DetailOverview({ product, content: c }) {
  const l = await getContent("labels");
  const { name, overview = [], features = [] } = product;
  if (!overview.length && !features.length) return null;

  return (
    <section className="relative isolate overflow-hidden bg-slate-50 py-20 text-navy-900 lg:py-28">
      <div aria-hidden="true" className="absolute -left-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-gold-400/20 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-32 top-10 -z-10 h-96 w-96 rounded-full bg-sky-400/20 blur-3xl" />

      <div className="container-x grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div data-reveal="left">
          <h2 className="text-[clamp(1.9rem,3.2vw,3rem)] font-bold leading-tight">
            {l.productAbout} <span className="text-gold-600">{name}</span>
          </h2>
          <span aria-hidden="true" className="mt-3 block h-1 w-20 rounded-full bg-gold-gradient" />
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-slate-600">
            {overview.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        {features.length > 0 && (
          <div>
            <h3 className="text-2xl font-bold">{c.featuresTitle}</h3>
            <ul data-reveal-stagger="zoom" className="mt-5 grid gap-4 sm:grid-cols-2">
              {features.map((feature, i) => (
                <li
                  key={`${feature}-${i}`}
                  className="rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-300/40 transition duration-300 hover:-translate-y-1 hover:border-gold-500/70"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-gradient text-navy-950 shadow-md shadow-gold-600/30">
                    <Check size={24} strokeWidth={3} aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-lg font-semibold leading-snug">{feature}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

export function DetailSpecs({ product, content: c, nextColor = "#f8fafc" }) {
  const { specs = [], documents = [], handling } = product;
  if (!specs.length && !documents.length && !handling) return null;

  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pb-28 pt-16 lg:pb-40 lg:pt-20">
      <div aria-hidden="true" className="absolute -right-24 top-24 -z-10 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />

      <div className="container-x">
        <GoldHeading badge={c.specsBadge} title={c.specsTitle} subtitle={c.specsSubtitle} icon={ClipboardList} />

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-5 lg:gap-8">
          {specs.length > 0 && (
            <dl data-reveal className="overflow-hidden rounded-3xl border border-gold-500/60 bg-navy-900/70 shadow-2xl shadow-black/40 lg:col-span-3">
              {specs.map(({ label, value }, i) => (
                <div
                  key={`${label}-${i}`}
                  className={`grid gap-1.5 px-5 py-5 transition hover:bg-white/5 sm:grid-cols-[15rem_1fr] sm:items-center sm:gap-6 sm:px-7 ${
                    i > 0 ? "border-t border-white/10" : ""
                  }`}
                >
                  <dt className="flex items-center gap-3 text-lg font-semibold text-gold-400">
                    <span aria-hidden="true" className="h-2 w-2 shrink-0 rotate-45 bg-gold-400" />
                    {label}
                  </dt>
                  <dd className="text-lg leading-snug text-white/90">{value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div data-reveal-stagger className="space-y-6 lg:col-span-2">
            {handling && (
              <article className="overflow-hidden rounded-3xl border border-white/15 bg-navy-900/70 shadow-2xl shadow-black/40">
                <div className="relative aspect-[5/2]">
                  {c.handlingImage && <Img src={c.handlingImage} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover object-[68%_center]" />}
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent" />
                </div>
                <div className="px-6 pb-6">
                  <h3 className="relative -mt-4 flex items-center gap-3 text-2xl font-bold">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gold-gradient text-navy-950">
                      <Truck size={24} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    {c.handlingTitle}
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-white/80">{handling}</p>
                </div>
              </article>
            )}

            {documents.length > 0 && (
              <article className="rounded-3xl border border-white/15 bg-navy-900/70 p-6 shadow-2xl shadow-black/40">
                <h3 className="flex items-center gap-3 text-2xl font-bold">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gold-gradient text-navy-950">
                    <FileCheck2 size={24} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  {c.documentsTitle}
                </h3>
                <ul className="mt-5 space-y-2.5">
                  {documents.map((doc, i) => (
                    <li key={`${doc}-${i}`} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-base text-white/90">
                      <Check size={18} strokeWidth={3} aria-hidden="true" className="shrink-0 text-gold-400" />
                      {doc}
                    </li>
                  ))}
                </ul>
              </article>
            )}
          </div>
        </div>
      </div>

      <GoldWave variant="hero" fill={nextColor} height="h-14 lg:h-24" className="-bottom-px" />
    </section>
  );
}

export function DetailRelated({ products, content: c }) {
  if (!products.length) return null;

  return (
    <section className="relative isolate overflow-hidden bg-slate-50 py-20 text-navy-900 lg:py-28">
      <div className="container-x">
        <GoldHeading light badge={c.relatedBadge} title={c.relatedTitle} />
        <ul data-reveal-stagger className="mx-auto mt-12 flex max-w-md flex-wrap justify-center gap-6 sm:max-w-none">
          {products.map((p) => (
            <li key={p.slug} className="w-full sm:w-[calc(50%-0.75rem)] xl:w-[calc(33.333%-1rem)]">
              <Card product={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
