// Sections of the Global Trade page. c is the whole "globalTradePage" content.
import Link from "next/link";
import { ArrowRight, Award, Badge, Check, CirclePlay, ClipboardPenLine, Globe, House, MapPin, MessageCircleQuestion, Minus, Package, Plus, Shield, ShieldCheck, Utensils } from "lucide-react";
import CountUp from "./CountUp";
import GoldWave from "./GoldWave";
import { DotMap, GoldHeading, Horizon } from "./GoldHeading";
import { hubLooks } from "./hubLooks";
import Img from "./Img";
import SectionHeading from "./SectionHeading";
import WhatsAppIcon from "./WhatsAppIcon";
import { Icon } from "@/lib/icons";
import { bannerSrc, waHref } from "@/lib/format";
import { getContent } from "@/lib/server/content";

const pad = "py-20 lg:py-28";
// 1px of padding over a gradient draws the gold border.
const goldEdge = "rounded-3xl bg-gradient-to-b from-gold-400/80 via-white/10 to-sky-400/40 p-px shadow-xl shadow-black/30";

export async function TradeHero({ content: c, nextColor = "var(--color-navy-950)", showJourney = true }) {
  const l = await getContent("labels");
  const secondary = c.heroSecondaryHref || "#shipment-journey";
  const { hero, heroTitleGold: gold, heroHighlights = [] } = c;
  // "A Truly Global Trading Network": the gold words go on their own line.
  const split = gold && hero.title.endsWith(gold);
  const white = split ? hero.title.slice(0, -gold.length).trim() : hero.title;

  return (
    <section className="relative isolate overflow-hidden bg-navy-950">
      {/* Phones: text, photo, then cards. From lg the photo sits on the right and fades into navy. */}
      <div className="relative flex flex-col pb-20 lg:pb-32">
        <div className="relative order-2 mt-8 aspect-[16/10] sm:aspect-[2/1] lg:absolute lg:right-0 lg:top-0 lg:-z-10 lg:mt-0 lg:aspect-auto lg:h-[calc(100%-5rem)] lg:w-[68%]">
          <Img
            src={bannerSrc(c.heroImage)}
            unoptimized
            alt=""
            fill
            priority
            // Several stops give a gradual fade with no visible edge.
            className="object-cover lg:[mask-image:linear-gradient(to_right,transparent,rgb(0_0_0/0.35)_8%,rgb(0_0_0/0.8)_18%,black_30%)]"
          />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1/5 bg-gradient-to-b from-navy-950 to-transparent lg:h-20 lg:from-navy-950/70" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-navy-950 to-transparent" />
          {/* A light mist where the photo meets the navy */}
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-10 left-0 h-1/4 w-1/2 rounded-full bg-sky-200/10 blur-[70px]" />
        </div>

        <div className="hero-in container-x order-1 pt-28 lg:pt-36">
          <nav aria-label="Breadcrumb" className="text-lg text-white/80">
            <ol className="flex items-center gap-3">
              <li>
                <Link href="/" className="flex items-center gap-2 hover:text-gold-400">
                  <House size={17} className="text-gold-400" />
                  {l.home}
                </Link>
              </li>
              <li aria-hidden="true" className="text-white/40">
                /
              </li>
              <li aria-current="page" className="font-semibold text-gold-400">
                {l.globalTrade}
              </li>
            </ol>
          </nav>

          {hero.eyebrow && (
            <p className="mt-6 inline-flex items-center gap-2.5 rounded-xl border border-gold-500 bg-navy-950/60 px-5 py-1.5 text-base font-semibold uppercase tracking-[0.18em] text-gold-300 shadow-[0_0_20px_color-mix(in_srgb,var(--color-gold-500)_30%,transparent)]">
              <Globe size={18} aria-hidden="true" />
              {hero.eyebrow}
            </p>
          )}

          <h1 className="mt-5 text-[clamp(2.25rem,4.4vw,4.5rem)] font-bold leading-[1.12]">
            <span className="block">{white}</span>
            {split && <span className="block text-gold-gradient">{gold}</span>}
          </h1>
          {/* Gold brush stroke under the title */}
          <svg aria-hidden="true" viewBox="0 0 400 24" preserveAspectRatio="none" className="mt-2 h-4 w-60 text-gold-500 sm:w-96">
            <path d="M2 20C90 6 240 2 398 14C250 9 110 12 2 20Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </svg>

          {hero.subtitle && <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">{hero.subtitle}</p>}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-5">
            <Link
              href={c.heroPrimaryHref || l.quoteHref || "/contact"}
              className="inline-flex items-center justify-center gap-3 rounded-full bg-gold-gradient px-9 py-3.5 text-lg font-semibold text-navy-950 shadow-lg shadow-gold-600/30 transition hover:brightness-110"
            >
              {c.heroPrimaryLabel}
              <ArrowRight size={19} aria-hidden="true" />
            </Link>
            {(showJourney || secondary !== "#shipment-journey") && (
            <a
              href={secondary}
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/60 bg-navy-950/50 px-9 py-3.5 text-lg font-semibold transition hover:border-gold-400 hover:text-gold-400"
            >
              <CirclePlay size={22} aria-hidden="true" />
              {c.heroSecondaryLabel}
            </a>
            )}
          </div>
        </div>

        {heroHighlights.length > 0 && (
          <ul className="container-x order-3 mt-6 grid grid-cols-2 gap-3 lg:mt-20 lg:grid-cols-4 lg:gap-6">
            {heroHighlights.map(({ icon, title, text }, i) => (
              <li
                key={`${title}-${i}`}
                className="flex flex-col gap-3 rounded-2xl border border-white/20 bg-navy-950/60 p-4 shadow-xl shadow-black/30 backdrop-blur-md transition duration-300 hover:border-gold-400/70 sm:flex-row sm:items-center sm:gap-4 xl:p-5"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold-gradient text-navy-950 xl:h-16 xl:w-16">
                  <Icon name={icon} strokeWidth={1.7} className="h-6 w-6 xl:h-8 xl:w-8" />
                </span>
                <span>
                  <span className="block text-lg font-bold leading-snug xl:text-xl">{title}</span>
                  <span className="mt-0.5 block text-base leading-snug text-white/75">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <GoldWave variant="hero" fill={nextColor} height="h-14 lg:h-24" className="-bottom-px" />
    </section>
  );
}

/** Company numbers beside the globe. reach is the shared "globalReach" content. */
export function TradeReach({ content: c, reach, nextColor = "#f8fafc" }) {
  const countries = (c.hubs || []).map((h) => h.country).filter(Boolean);

  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pb-28 pt-14 lg:pb-40 lg:pt-20">
      <div aria-hidden="true" className="absolute -left-24 top-10 -z-10 h-96 w-96 rounded-full bg-sky-500/15 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-24 bottom-20 -z-10 h-96 w-96 rounded-full bg-gold-500/15 blur-3xl" />

      <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading align="left" badge={reach.eyebrow} title={c.reachTitle} subtitle={c.reachText} />

          <dl data-reveal-stagger className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
            {(reach.stats || []).map(({ icon, value, suffix, label }, i) => (
              <div
                key={`${label}-${i}`}
                className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition duration-300 hover:border-gold-400/60 hover:bg-white/10 sm:flex-row sm:items-center sm:gap-4 sm:p-5"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold-gradient text-navy-950">
                  <Icon name={icon} size={24} strokeWidth={1.7} />
                </span>
                <div className="flex flex-col">
                  <dt className="order-last text-base leading-snug text-white/70">{label}</dt>
                  <dd className="text-4xl font-bold leading-tight">
                    <CountUp value={value} suffix={suffix} />
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div data-reveal className={goldEdge}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[calc(1.5rem-1px)] bg-navy-900">
            {/* Framed on Europe and Asia, where the offices are */}
            <Img src={c.reachImage} alt="" fill sizes="(min-width:1024px) 120vw, 240vw" className="object-cover object-[70%_center]" />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-950 to-transparent" />
            {countries.length > 0 && (
              <ul className="absolute inset-x-0 bottom-0 flex flex-wrap justify-center gap-2 p-4 sm:gap-3 sm:p-5">
                {countries.map((country) => (
                  <li
                    key={country}
                    className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/60 bg-navy-950/80 px-3.5 py-1.5 text-base font-semibold backdrop-blur-sm sm:px-5"
                  >
                    <MapPin size={15} aria-hidden="true" className="text-gold-400" />
                    {country}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <GoldWave fill={nextColor} height="h-16 lg:h-24" className="-bottom-px" />
    </section>
  );
}

export function TradeCategories({ content: c }) {
  if (!c.tradeItems?.length) return null;

  return (
    <section className={`relative isolate overflow-hidden bg-slate-50 text-navy-900 ${pad}`}>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(color-mix(in_srgb,var(--color-navy-800)_12%,transparent)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      <div className="container-x">
        <SectionHeading dark={false} badge={c.tradeBadge} title={c.tradeTitle} subtitle={c.tradeSubtitle} />
        <ul data-reveal-stagger className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {c.tradeItems.map(({ icon, title, text, tags = [], image, href }, i) => (
            <li key={`${title}-${i}`}>
              <Link
                href={href || "/products"}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-300/40 transition duration-300 hover:-translate-y-2 hover:border-gold-500/70 hover:shadow-2xl hover:shadow-gold-600/20"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-navy-900">
                  <Img
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width:1280px) 25vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>
                {/* Gold line between the photo and the text */}
                <span aria-hidden="true" className="block h-1 bg-gold-gradient" />

                <div className="relative flex flex-1 flex-col px-6 pb-6 pt-10">
                  <span className="absolute -top-8 left-6 grid h-16 w-16 place-items-center rounded-2xl border-4 border-white bg-navy-900 text-gold-400 shadow-lg transition duration-300 group-hover:bg-gold-500 group-hover:text-navy-950">
                    <Icon name={icon} size={28} strokeWidth={1.6} />
                  </span>
                  <h3 className="text-2xl font-bold">{title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-600">{text}</p>
                  {tags.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <li key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-navy-800">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-auto pt-6">
                    <span className="block rounded-full border-2 border-navy-900 py-2 text-center text-base font-semibold transition duration-300 group-hover:border-navy-900 group-hover:bg-navy-900 group-hover:text-white">
                      {c.tradeButton}
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Used when a freight mode has no photo of its own, matched by its icon.
const freightPhotos = {
  Ship: "/images/freight-sea.webp",
  Plane: "/images/freight-air.webp",
  Truck: "/images/freight-road.webp",
};

export async function FreightModes({ content: c, nextColor = "var(--color-navy-950)" }) {
  const [l, art] = await Promise.all([getContent("labels"), getContent("artwork")]);

  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pb-28 pt-16 lg:pb-40 lg:pt-20">
      {/* Dotted world map on the left, globe on the right */}
      <DotMap />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-0 -z-10 h-80 w-[38rem] opacity-70 [mask-image:radial-gradient(ellipse_at_70%_35%,black_25%,transparent_70%)] max-md:opacity-30"
      >
        {art.globeImage && <Img src={art.globeImage} alt="" fill sizes="70rem" className="object-cover object-[85%_top]" />}
      </div>

      <div className="container-x">
        <GoldHeading badge={c.freightBadge} title={c.freightTitle} subtitle={c.freightSubtitle} />

        <ul data-reveal-stagger className="mx-auto mt-10 grid max-w-xl gap-6 lg:mt-14 lg:max-w-none lg:grid-cols-3">
          {(c.freight || []).map(({ icon, title, text, image }, i) => (
            <li key={`${title}-${i}`}>
              <Link
                href={l.quoteHref || "/contact"}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gold-500/70 bg-navy-900 shadow-2xl shadow-black/40 transition duration-300 hover:-translate-y-2 hover:border-gold-400 hover:shadow-gold-600/25"
              >
                <div className="relative aspect-[2/1]">
                  <div className="absolute inset-0 overflow-hidden">
                    <Img
                      src={image || freightPhotos[icon] || freightPhotos.Ship}
                      alt=""
                      fill
                      sizes="(min-width:1024px) 33vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <GoldWave variant="hero" fill="var(--color-navy-900)" height="h-12" className="-bottom-px" />
                </div>

                <div className="flex flex-1 flex-col px-5 pb-6 pt-3 sm:px-7">
                  <div className="flex items-center gap-4">
                    <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gold-gradient text-navy-950 shadow-lg shadow-gold-600/30">
                      <Icon name={icon} size={30} strokeWidth={1.7} />
                    </span>
                    <h3 className="text-3xl font-bold">{title}</h3>
                  </div>
                  <div className="mt-4 flex flex-1 items-center gap-4">
                    <p className="flex-1 text-lg leading-relaxed text-white/85">{text}</p>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-gold-500 text-gold-400 transition duration-300 group-hover:bg-gold-500 group-hover:text-navy-950">
                      <ArrowRight size={20} aria-hidden="true" />
                      <span className="sr-only">{l.enquire} {title}</span>
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <GoldWave variant="hero" fill={nextColor} height="h-14 lg:h-24" className="-bottom-px" />
    </section>
  );
}

// Photo for each step, matched by its icon, with the part of the photo to keep in view.
const stepPhotos = {
  Mail: ["/images/step-enquiry.webp", "65% center"],
  Handshake: ["/images/step-order.webp", "60% center"],
  ShieldCheck: ["/images/step-inspection.webp", "88% center"],
  Package: ["/images/step-packing.webp", "center"],
  Ship: ["/images/step-shipping.webp", "68% center"],
  Warehouse: ["/images/step-arrival.webp", "25% center"],
};
const slant = "sm:[clip-path:polygon(30%_0,100%_0,100%_100%,0_100%)]";

export async function ShipmentJourney({ content: c, nextColor = "var(--color-navy-950)" }) {
  if (!c.journey?.length) return null;
  const art = await getContent("artwork");

  return (
    <section id="shipment-journey" className="relative isolate overflow-hidden bg-navy-950 pb-28 pt-16 lg:pb-40 lg:pt-20">
      <DotMap />
      {/* Port photo fading in from the top right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 -z-10 h-80 w-[40rem] opacity-60 [mask-image:radial-gradient(ellipse_at_80%_30%,black_30%,transparent_72%)] max-md:hidden"
      >
        {art.portImage && <Img src={art.portImage} alt="" fill sizes="45rem" className="object-cover object-right" />}
      </div>

      <div className="container-x">
        <GoldHeading badge={c.journeyBadge} title={c.journeyTitle} subtitle={c.journeySubtitle} />

        <ol data-reveal-stagger className="mx-auto mt-10 grid max-w-xl gap-6 lg:mt-14 lg:max-w-none lg:grid-cols-2 xl:grid-cols-3 xl:gap-x-12">
          {c.journey.map(({ icon, title, text, image }, i) => {
            const [photo, focus] = stepPhotos[icon] || stepPhotos.Package;
            // On wide screens an arrow joins each step to the next one in its row.
            const joined = i % 3 !== 2 && i < c.journey.length - 1;

            return (
              <li key={`${title}-${i}`} className="relative">
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gold-500/70 bg-gradient-to-br from-navy-800 to-navy-950 shadow-2xl shadow-black/40 transition duration-300 hover:border-gold-400 hover:shadow-gold-600/25 sm:min-h-60 sm:flex-row">
                  <span className="absolute left-0 top-0 z-10 rounded-br-3xl rounded-tl-3xl bg-gold-gradient px-5 py-1.5 text-2xl font-bold text-navy-950">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="order-2 flex flex-1 flex-col justify-center px-5 pb-6 pt-5 sm:order-1 sm:pt-14">
                    <span className="grid h-14 w-14 place-items-center rounded-full border border-gold-500 bg-navy-950 text-gold-400 sm:ml-8 sm:-mt-9">
                      <Icon name={icon} size={26} strokeWidth={1.6} />
                    </span>
                    <h3 className="mt-3 text-2xl font-bold leading-snug">{title}</h3>
                    <p className="mt-2 text-base leading-relaxed text-white/85">{text}</p>
                  </div>

                  {/* The 3px offset between the two clipped layers draws the slanted gold edge. */}
                  <div className={`relative order-1 aspect-[16/9] shrink-0 border-b-2 border-gold-500 sm:order-2 sm:aspect-auto sm:w-[42%] sm:border-b-0 sm:bg-gold-gradient ${slant}`}>
                    <div className={`absolute inset-0 overflow-hidden sm:left-[3px] ${slant}`}>
                      <Img
                        src={image || photo}
                        alt=""
                        fill
                        sizes="(min-width:1280px) 25vw, (min-width:640px) 40vw, 100vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                        style={{ objectPosition: image ? "center" : focus }}
                      />
                    </div>
                  </div>
                </article>

                {joined && (
                  <span aria-hidden="true" className="absolute left-full top-1/2 hidden w-12 -translate-y-1/2 items-center justify-center xl:flex">
                    <span className="absolute inset-x-0 border-t-2 border-dotted border-gold-500/60" />
                    <span className="relative grid h-9 w-9 place-items-center rounded-full border-2 border-gold-500 bg-navy-950 text-gold-400">
                      <ArrowRight size={16} />
                    </span>
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      <GoldWave variant="hero" fill={nextColor} height="h-14 lg:h-24" className="-bottom-px" />
    </section>
  );
}

// The terms the duties table has a column for.
const DUTY_TERMS = ["EXW", "FOB", "CFR", "CIF"];
const termIcons = { EXW: "Package", FOB: "Ship", CFR: "Truck", CIF: "ShieldCheck" };
const code = (term) => String(term).trim().toUpperCase();

function DutiesTable({ terms, content }) {
  const { duties = [], dutiesTitle: title, dutiesNote: note } = content;
  const codes = terms.map((t) => code(t.term)).filter((t) => DUTY_TERMS.includes(t));
  if (!codes.length || !duties.length) return null;

  return (
    <div data-reveal className="mt-14 lg:mt-16">
      <span className="mx-auto block w-fit text-gold-400">
        <Icon name="Container" size={36} strokeWidth={1.5} />
      </span>
      <h3 className="mt-1 flex items-center justify-center gap-5 text-center text-3xl font-bold lg:text-4xl">
        <span aria-hidden="true" className="hidden h-0.5 w-28 bg-gradient-to-r from-transparent to-gold-500 sm:block" />
        {title}
        <span aria-hidden="true" className="hidden h-0.5 w-28 bg-gradient-to-l from-transparent to-gold-500 sm:block" />
      </h3>

      <div className="mx-auto mt-7 max-w-5xl overflow-x-auto rounded-3xl border border-white/25 bg-navy-950/80 shadow-2xl shadow-black/50 backdrop-blur-sm">
        <table className="w-full border-collapse text-center text-sm sm:text-lg">
          <thead>
            <tr>
              <th scope="col" className="bg-gold-gradient px-3 py-4 text-left text-lg font-bold text-navy-950 sm:px-7 sm:text-xl">
                {content.dutiesTask}
              </th>
              {codes.map((c) => (
                <th key={c} scope="col" className="border-l border-white/10 bg-navy-900 px-1 py-4 font-bold text-gold-400 sm:px-4 sm:text-xl">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {duties.map(({ label, icon, ...by }, row) => (
              <tr key={`${label}-${row}`} className="border-t border-white/10 transition hover:bg-white/5">
                <th scope="row" className="px-3 py-3 text-left font-medium text-white/90 sm:px-7">
                  <span className="flex items-center gap-4">
                    <Icon name={icon} size={24} strokeWidth={1.6} className="hidden shrink-0 text-gold-400 sm:block" />
                    {label}
                  </span>
                </th>
                {codes.map((c) => (
                  <td key={c} className="border-l border-white/10 px-1 py-3 sm:px-4">
                    {by[c.toLowerCase()] ? (
                      <>
                        <Check size={22} strokeWidth={3} aria-hidden="true" className="mx-auto text-gold-400" />
                        <span className="sr-only">{content.dutiesYes}</span>
                      </>
                    ) : (
                      <>
                        <Minus size={22} aria-hidden="true" className="mx-auto text-white/45" />
                        <span className="sr-only">{content.dutiesNo}</span>
                      </>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mx-auto mt-4 max-w-4xl text-center text-base text-white/70">{note}</p>
    </div>
  );
}

// Slanted left side of the photo frame
const frame = "rounded-r-[2rem] [clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]";

export async function TradeTerms({ content: c }) {
  const art = await getContent("artwork");
  const terms = c.terms || [];
  // The last word of the title is shown in gold.
  const words = String(c.termsTitle || "").trim().split(" ");
  const gold = words.pop();

  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pb-24 pt-14 lg:pb-32 lg:pt-20">
      {/* Dotted map at the top right, port skyline along the bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-0 -z-10 hidden aspect-[20/11] w-[34rem] opacity-40 mix-blend-lighten [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)] md:block"
      >
        {art.dotMapImage && <Img src={art.dotMapImage} alt="" fill sizes="40rem" className="object-cover" />}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/5 opacity-30 [mask-image:linear-gradient(to_bottom,transparent,black_75%)]"
      >
        {art.skylineImage && <Img src={art.skylineImage} alt="" fill sizes="100vw" className="object-cover object-bottom" />}
      </div>

      <div className="container-x">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div data-reveal className="relative">
            <span aria-hidden="true" className={`absolute inset-y-3 -left-4 right-10 border border-white/10 bg-white/5 ${frame}`} />
            {/* The 3px between the two clipped layers draws the gold edge. */}
            <div className={`relative aspect-[4/3] bg-gradient-to-br from-gold-300 via-gold-600/60 to-gold-300 lg:aspect-[7/5] ${frame}`}>
              <div className={`absolute inset-[3px] overflow-hidden ${frame}`}>
                <Img src={c.termsImage} alt={c.termsTitle} fill sizes="(min-width:1024px) 55vw, 110vw" className="object-cover" />
              </div>
            </div>
          </div>

          <div>
            <div data-reveal>
              {c.termsBadge && (
                <p className="inline-flex items-center gap-3 rounded-full bg-gold-gradient py-1 pl-1 pr-6 text-base font-bold uppercase tracking-[0.16em] text-navy-950 shadow-lg shadow-gold-600/30">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-navy-950 text-gold-400">
                    <Icon name="Handshake" size={22} strokeWidth={1.7} />
                  </span>
                  {c.termsBadge}
                </p>
              )}
              <h2 className="mt-4 text-[clamp(1.9rem,3.2vw,3.25rem)] font-bold leading-tight">
                {words.join(" ")}{" "}
                <span className="relative inline-block">
                  <span className="pr-2 italic text-gold-gradient">{gold}</span>
                  <svg aria-hidden="true" viewBox="0 0 200 16" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-2.5 w-full text-gold-500">
                    <path d="M2 13C50 4 130 1 198 9C130 6 60 8 2 13Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                  </svg>
                </span>
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">{c.termsText}</p>
            </div>

            <dl data-reveal-stagger className="mt-7 grid gap-4 sm:grid-cols-2">
              {terms.map(({ term, text }, i) => (
                <div
                  key={`${term}-${i}`}
                  className="flex items-center gap-4 rounded-2xl border border-white/15 border-b-gold-500/70 bg-gradient-to-br from-white/10 to-white/[0.03] p-4 shadow-xl shadow-black/30 transition duration-300 hover:-translate-y-1 hover:border-gold-400 sm:p-5"
                >
                  <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-gold-500 bg-navy-950 text-gold-400">
                    <Icon name={termIcons[code(term)] || "Package"} size={30} strokeWidth={1.5} />
                  </span>
                  <div>
                    <dt className="text-2xl font-bold text-gold-400">{term}</dt>
                    <dd className="mt-1 text-base leading-relaxed text-white/85">{text}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <DutiesTable terms={terms} content={c} />
      </div>
    </section>
  );
}

export async function TradeDocuments({ content: c }) {
  if (!c.documents?.length) return null;
  const l = await getContent("labels");

  return (
    <section className={`relative isolate overflow-hidden bg-slate-50 text-navy-900 ${pad}`}>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(color-mix(in_srgb,var(--color-navy-800)_12%,transparent)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div aria-hidden="true" className="absolute -left-32 top-24 -z-10 h-96 w-96 rounded-full bg-gold-400/20 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-32 bottom-10 -z-10 h-96 w-96 rounded-full bg-sky-400/20 blur-3xl" />

      <div className="container-x">
        <GoldHeading light badge={c.docsBadge} title={c.docsTitle} subtitle={c.docsSubtitle} />

        <ul data-reveal-stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-14 xl:grid-cols-3">
          {c.documents.map(({ icon, title, text, tag }, i) => (
            <li key={`${title}-${i}`}>
              {/* Drawn like a sheet of paper with a folded corner */}
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl rounded-tr-none border border-slate-200 bg-white p-7 shadow-xl shadow-slate-300/40 transition duration-300 hover:-translate-y-2 hover:border-gold-500 hover:shadow-2xl hover:shadow-gold-600/20">
                <span
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-12 w-12 rounded-bl-xl shadow-md transition-all duration-300 [background:linear-gradient(225deg,#f8fafc_50%,var(--color-gold-400)_50%,var(--color-gold-300))] group-hover:h-16 group-hover:w-16"
                />
                <Icon
                  name={icon}
                  size={150}
                  strokeWidth={0.8}
                  className="pointer-events-none absolute -bottom-8 -right-6 text-navy-900/[0.05] transition duration-500 group-hover:text-gold-500/15"
                />

                <div className="flex items-center gap-4">
                  <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-navy-700 to-navy-950 text-gold-400 shadow-lg shadow-navy-900/30 transition duration-300 group-hover:-rotate-6">
                    <Icon name={icon} size={30} strokeWidth={1.5} />
                  </span>
                  <span aria-hidden="true" className="text-5xl font-bold text-gold-gradient">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="relative mt-5 text-2xl font-bold leading-snug">{title}</h3>
                <span aria-hidden="true" className="mt-3 block h-1 w-12 rounded-full bg-gold-gradient transition-all duration-500 group-hover:w-24" />
                <p className="relative mt-3 text-lg leading-relaxed text-slate-600">{text}</p>

                {tag && (
                  <div className="relative mt-auto pt-5">
                    <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/50 bg-gold-300/20 px-4 py-1 text-sm font-semibold text-navy-800">
                      <Check size={14} strokeWidth={3} aria-hidden="true" className="text-gold-600" />
                      {tag}
                    </span>
                  </div>
                )}
              </article>
            </li>
          ))}
        </ul>

        {c.docsNote && (
          <div
            data-reveal
            className="mt-10 flex flex-col items-center gap-5 rounded-3xl border border-gold-500/50 bg-gradient-to-r from-navy-950 via-navy-800 to-navy-950 px-6 py-7 text-center text-white shadow-2xl shadow-navy-900/30 md:flex-row md:justify-between md:px-9 md:text-left"
          >
            <div className="flex flex-col items-center gap-4 md:flex-row">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gold-gradient text-navy-950">
                <Icon name="FileCheckCorner" size={28} strokeWidth={1.6} />
              </span>
              <p className="text-xl font-semibold">{c.docsNote}</p>
            </div>
            {c.docsButton && (
              <Link
                href={l.quoteHref || "/contact"}
                className="shrink-0 rounded-full bg-gold-gradient px-8 py-3 text-lg font-semibold text-navy-950 shadow-lg shadow-gold-600/30 transition hover:brightness-110"
              >
                {c.docsButton}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

const columns = ["16.67%", "50%", "83.33%"]; // centres of the three cards

export async function TradeHubs({ content: c }) {
  const art = await getContent("artwork");
  const hubs = c.hubs || [];
  // The dotted routes are drawn for exactly three cards.
  const routes = hubs.length === 3;

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 pt-16 lg:pt-20">
      <DotMap />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-2 -z-10 hidden aspect-[20/11] w-[34rem] opacity-50 mix-blend-lighten [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_70%)] md:block"
      >
        {art.dotMapImage && <Img src={art.dotMapImage} alt="" fill sizes="40rem" className="object-cover" />}
      </div>

      <div className="container-x">
        <GoldHeading badge={c.hubsBadge} title={c.hubsTitle} subtitle={c.hubsSubtitle} icon={MapPin} goldWords={2} italic flank />

        <div className="mx-auto mt-10 max-w-6xl md:mt-6">
          {routes && (
            <div aria-hidden="true" className="relative hidden h-16 md:block">
              <svg viewBox="0 0 1200 64" preserveAspectRatio="none" className="absolute inset-0 h-full w-full text-gold-400">
                <path
                  d="M200 56C320 -6 480 -6 600 52C720 -6 880 -6 1000 56"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="3 7"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              {columns.map((left) => (
                <span
                  key={left}
                  style={{ left }}
                  className="absolute bottom-1 h-3 w-3 -translate-x-1/2 rounded-full bg-gold-300 shadow-[0_0_14px_4px_color-mix(in_srgb,var(--color-gold-400)_70%,transparent)]"
                />
              ))}
            </div>
          )}

          <ul data-reveal-stagger className="mx-auto grid max-w-md gap-6 md:max-w-none md:grid-cols-3">
            {hubs.map((h, i) => {
              const look = hubLooks[String(h.country).trim().toLowerCase()];
              return (
                <li key={`${h.country}-${i}`} className={`${goldEdge} transition duration-300 hover:-translate-y-2 hover:shadow-gold-600/30`}>
                  <article className="flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1px)] bg-navy-950">
                    <div className="relative aspect-[16/10] bg-navy-800">
                      <Img
                        src={h.image || look?.photo}
                        alt=""
                        fill
                        sizes="(min-width:768px) 33vw, 100vw"
                        className="object-cover"
                      />
                    </div>

                    <div className="relative -mt-6 flex flex-1 flex-col rounded-t-3xl border-t border-gold-500/50 bg-gradient-to-b from-navy-800 to-navy-950 px-4 pb-5 pt-10 text-center lg:px-5">
                      <span className="absolute -top-8 left-1/2 grid h-16 w-16 -translate-x-1/2 place-items-center overflow-hidden rounded-full border-[3px] border-gold-400 bg-navy-900 text-gold-400 shadow-lg shadow-black/50">
                        {h.flag ? (
                          <Img src={h.flag} alt="" fill sizes="4rem" className="rounded-full object-cover" />
                        ) : look ? (
                          <svg viewBox="0 0 60 60" aria-hidden="true" className="h-full w-full">
                            {look.flag}
                          </svg>
                        ) : (
                          <MapPin size={26} aria-hidden="true" />
                        )}
                      </span>

                      <h3 className="text-3xl font-bold uppercase tracking-[0.1em] text-gold-gradient">{h.country}</h3>
                      <p className="mt-1 flex items-center justify-center gap-2 text-lg font-semibold">
                        <MapPin size={17} aria-hidden="true" className="shrink-0 text-gold-400" />
                        {h.city}
                      </p>
                      <span aria-hidden="true" className="mx-auto mt-4 block h-px w-4/5 bg-white/20" />

                      <div className="my-4 flex items-center justify-center gap-4 text-left">
                        <Icon name={look?.icon || "Globe"} size={38} strokeWidth={1.4} className="shrink-0 text-gold-400" />
                        <p className="max-w-52 text-base leading-snug text-white/90">{h.role}</p>
                      </div>

                      <p className="mt-auto rounded-xl border border-gold-500/40 bg-gold-500/10 px-3 py-2.5 text-base font-semibold">
                        {h.company}
                      </p>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Glowing globe horizon with a pin below each card */}
      <div className="relative mt-2 h-28 md:h-52">
        <Horizon className="!absolute inset-0" />
        {routes && (
          <div className="container-x relative h-full max-md:hidden">
            <div aria-hidden="true" className="relative mx-auto h-full max-w-6xl">
              {columns.map((left) => (
                <span key={left} style={{ left }} className="absolute top-0 flex -translate-x-1/2 flex-col items-center">
                  <span className="h-16 border-l-2 border-dotted border-gold-400/80" />
                  <MapPin size={44} strokeWidth={1.5} className="fill-gold-400 text-navy-950 drop-shadow-[0_0_12px_color-mix(in_srgb,var(--color-gold-400)_90%,transparent)]" />
                  <span className="-mt-1 h-3 w-16 rounded-[50%] border border-gold-300 bg-gold-400/30 shadow-[0_0_18px_6px_color-mix(in_srgb,var(--color-gold-400)_45%,transparent)]" />
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// Large artwork for a compliance card, chosen by its icon.
function ComplianceArt({ icon }) {
  const props = { strokeWidth: 1.3, "aria-hidden": true };
  if (icon === "FileCheckCorner") return <ClipboardPenLine size={72} {...props} />;
  if (icon === "Award") return <Award size={80} {...props} />;
  if (icon === "ShieldCheck") {
    return (
      <span className="relative grid place-items-center">
        <Shield size={84} {...props} />
        <Utensils size={32} strokeWidth={1.8} aria-hidden="true" className="absolute" />
      </span>
    );
  }
  return <Icon name={icon} size={72} strokeWidth={1.3} />;
}

// Our own simple emblems. They deliberately do not copy any certification body's logo.
function Emblem({ style, image, badgeText }) {
  const ring = "grid h-16 w-16 place-items-center rounded-full border-2 border-gold-400 text-center leading-none";

  if (image) {
    return (
      <span className="relative block h-[4.5rem] w-[4.5rem]">
        <Img src={image} alt="" fill sizes="5rem" className="object-contain" />
      </span>
    );
  }
  if (style === "award") {
    return (
      <span className={`${ring} outline-dashed outline-1 outline-offset-4 outline-gold-500/70`}>
        <span className="max-w-14 truncate text-xl font-bold">{badgeText || "ISO"}</span>
      </span>
    );
  }
  if (style === "shield") {
    return (
      <span className={ring}>
        <span className="flex flex-col items-center">
          <span className="max-w-14 truncate text-[0.7rem] font-bold tracking-wide">{badgeText || "HACCP"}</span>
          <ShieldCheck size={20} aria-hidden="true" />
        </span>
      </span>
    );
  }
  if (style === "halal") {
    return (
      <span className="relative grid h-[4.5rem] w-[4.5rem] place-items-center">
        <Badge size={72} strokeWidth={1} aria-hidden="true" className="absolute inset-0" />
        <span className="relative flex flex-col items-center">
          <span lang="ar" dir="rtl" className="text-xl font-bold">
            حلال
          </span>
          {badgeText && <span className="max-w-12 truncate text-[0.6rem] font-bold tracking-wide">{badgeText}</span>}
        </span>
      </span>
    );
  }
  if (badgeText) {
    return (
      <span className={ring}>
        <span className="max-w-14 truncate text-sm font-bold tracking-wide">{badgeText}</span>
      </span>
    );
  }
  return <Icon name="Globe" size={66} strokeWidth={1.2} />;
}

function Laurel({ flip = false }) {
  // Leaves along a curved stem: x, y, angle
  const leaves = [[15, 9, 55], [9, 17, 30], [6, 27, 8], [7, 37, -18], [12, 46, -42], [19, 53, -62]];
  return (
    <svg aria-hidden="true" viewBox="0 0 28 60" className={`h-14 w-7 shrink-0 text-gold-500 ${flip ? "-scale-x-100" : ""}`}>
      <path d="M22 4C6 14 3 38 24 56" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      {leaves.map(([x, y, angle]) => (
        <ellipse key={y} cx={x} cy={y} rx="2.6" ry="6" fill="currentColor" transform={`rotate(${angle} ${x} ${y})`} />
      ))}
    </svg>
  );
}

export function TradeCompliance({ content: c, certifications = [] }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 py-16 lg:py-24">
      <div aria-hidden="true" className="absolute -left-32 top-24 -z-10 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-32 bottom-16 -z-10 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />

      <div className="container-x">
        <GoldHeading badge={c.complianceBadge} title={c.complianceTitle} subtitle={c.complianceSubtitle} icon={ShieldCheck} italic underline flank />

        <div className="mx-auto mt-10 max-w-6xl lg:mt-12">
          <ul data-reveal-stagger className="mx-auto grid max-w-md gap-6 md:max-w-none md:grid-cols-3 lg:gap-8">
            {(c.compliance || []).map(({ icon, title, text }, i) => (
              <li key={`${title}-${i}`} className={`${goldEdge} transition duration-300 hover:-translate-y-2 hover:shadow-gold-600/30`}>
                <article className="flex h-full flex-col items-center rounded-[calc(1.5rem-1px)] bg-gradient-to-b from-navy-800 to-navy-950 px-6 py-8 text-center">
                  <span className="grid h-24 place-items-center text-gold-400 drop-shadow-[0_0_16px_color-mix(in_srgb,var(--color-gold-400)_45%,transparent)]">
                    <ComplianceArt icon={icon} />
                  </span>
                  <h3 className="mt-5 text-2xl font-bold">{title}</h3>
                  <span aria-hidden="true" className="mt-3 block h-0.5 w-14 rounded-full bg-gold-gradient" />
                  <p className="mt-4 text-lg leading-relaxed text-white/85">{text}</p>
                </article>
              </li>
            ))}
          </ul>

          {certifications.length > 0 && (
            <div data-reveal className={`mt-8 ${goldEdge}`}>
              <ul className="grid grid-cols-2 gap-y-8 rounded-[calc(1.5rem-1px)] bg-navy-900 py-7 lg:grid-cols-4">
                {certifications.map(({ title, note, style, image, badgeText }, i) => (
                  <li
                    key={`${title}-${i}`}
                    className={`flex flex-col items-center px-2 text-center ${i > 0 ? "lg:border-l lg:border-white/15" : ""}`}
                  >
                    <div className="flex items-center justify-center gap-2 text-gold-400">
                      <Laurel />
                      <span className="grid h-20 w-[4.5rem] place-items-center">
                        <Emblem style={style} image={image} badgeText={badgeText} />
                      </span>
                      <Laurel flip />
                    </div>
                    <p className="mt-3 text-xl font-bold">{title}</p>
                    <p className="text-base text-white/75">{note}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export async function TradeFaq({ content: c, whatsapp }) {
  if (!c.faqs?.length) return null;
  const l = await getContent("labels");

  return (
    <section className={`relative isolate overflow-hidden bg-slate-50 text-navy-900 ${pad}`}>
      <div aria-hidden="true" className="absolute -left-32 bottom-10 -z-10 h-96 w-96 rounded-full bg-gold-400/20 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-32 top-16 -z-10 h-96 w-96 rounded-full bg-sky-400/20 blur-3xl" />

      <div className="container-x">
        <GoldHeading light badge={c.faqBadge} title={c.faqTitle} />

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-3 lg:gap-10">
          <div data-reveal-stagger className="space-y-4 lg:col-span-2">
            {c.faqs.map(({ q, a }, i) => (
              // A shared name keeps one answer open at a time.
              <details
                key={`${q}-${i}`}
                name="trade-faq"
                open={i === 0}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg shadow-slate-300/30 transition duration-300 open:border-gold-500 open:shadow-gold-600/15 hover:border-gold-500/60"
              >
                <summary className="flex cursor-pointer list-none items-center gap-4 p-4 sm:p-5 [&::-webkit-details-marker]:hidden">
                  <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-slate-100 text-lg font-bold text-navy-800 transition group-open:bg-gradient-to-br group-open:from-gold-300 group-open:to-gold-600 group-open:text-navy-950">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-xl font-semibold leading-snug">{q}</span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-gold-500 text-gold-600 transition duration-300 group-open:rotate-45 group-open:border-navy-900 group-open:bg-navy-900 group-open:text-gold-400">
                    <Plus size={18} aria-hidden="true" />
                  </span>
                </summary>
                <p className="mx-4 mb-5 border-l-4 border-gold-500 pl-4 text-lg leading-relaxed text-slate-600 sm:ml-[5.25rem] sm:mr-6">{a}</p>
              </details>
            ))}
          </div>

          <aside data-reveal className="relative isolate overflow-hidden rounded-3xl border border-gold-500/60 bg-gradient-to-b from-navy-800 to-navy-950 p-8 text-center text-white shadow-2xl shadow-navy-900/30 lg:sticky lg:top-28">
            <div aria-hidden="true" className="absolute -right-16 -top-16 -z-10 h-48 w-48 rounded-full bg-gold-500/25 blur-3xl" />
            <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gold-gradient text-navy-950 shadow-lg shadow-gold-600/30">
              <MessageCircleQuestion size={38} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-3xl font-bold">{c.faqHelpTitle}</h3>
            <p className="mt-3 text-lg leading-relaxed text-white/80">{c.faqHelpText}</p>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                href={l.quoteHref || "/contact"}
                className="rounded-full bg-gold-gradient px-6 py-3 text-lg font-semibold text-navy-950 shadow-lg shadow-gold-600/30 transition hover:brightness-110"
              >
                {c.faqHelpButton}
              </Link>
              {whatsapp && (
                <a
                  href={waHref(whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-white/50 px-6 py-2.5 text-lg font-semibold transition hover:border-gold-400 hover:text-gold-400"
                >
                  <WhatsAppIcon />
                  {l.whatsapp}
                </a>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
