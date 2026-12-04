// Sections of the Services page. c is the whole "servicesPage" content.
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, ClipboardList, Mail, PackageCheck, Play, Send, Ship, ShieldCheck } from "lucide-react";
import { DotMap, GoldHeading } from "./GoldHeading";
import GoldWave from "./GoldWave";
import Img from "./Img";
import { Icon } from "@/lib/icons";
import { bannerSrc } from "@/lib/format";
import { getContent } from "@/lib/server/content";

export async function ServicesHero({ content: c, showServices = true, showSteps = true }) {
  const l = await getContent("labels");
  const { hero, heroTitleGold: gold, heroHighlights = [] } = c;
  // "Import, Export and Global Logistics": the gold words go on their own line.
  const split = gold && hero.title.endsWith(gold);
  const white = split ? hero.title.slice(0, -gold.length).trim() : hero.title;
  const photo = c.heroImage || hero.image;
  const hasSteps = showSteps && Boolean(c.steps?.length);
  const secondary = c.heroSecondaryHref || "#how-we-work";
  // Each banner icon jumps to the matching service; any extra one goes to the process steps.
  const target = (i) => (showServices && i < (c.services?.length || 0) ? `#service-${i + 1}` : "#how-we-work");

  return (
    <section className="relative isolate overflow-hidden bg-navy-950">
      {/* Phones: text first, photo below. From lg the photo sits on the right, under the menu bar. */}
      <div className="relative flex flex-col lg:min-h-[48rem] lg:justify-center">
        <div className="hero-in container-x relative z-10 pb-6 pt-28 lg:pb-32 lg:pt-36">
          <nav aria-label="Breadcrumb" className="text-lg text-white/80">
            <ol className="flex items-center gap-2.5">
              <li>
                <Link href="/" className="hover:text-gold-400">
                  {l.home}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={16} />
              </li>
              <li aria-current="page" className="font-semibold text-gold-400">
                {l.services}
              </li>
            </ol>
          </nav>

          {hero.eyebrow && (
            <p className="mt-8 flex items-center gap-4 text-lg font-semibold uppercase tracking-[0.28em] text-gold-400">
              {hero.eyebrow}
              <span aria-hidden="true" className="h-0.5 w-16 bg-gold-gradient" />
            </p>
          )}

          <h1 className="mt-4 max-w-3xl text-[clamp(2.1rem,4vw,4.25rem)] font-bold leading-[1.14]">
            <span className="block">{white}</span>
            {split && (
              <span className="relative inline-block pb-3">
                <span className="pr-2 italic text-gold-gradient">{gold}</span>
                <svg aria-hidden="true" viewBox="0 0 200 16" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-3 w-2/5 text-gold-500">
                  <path d="M2 14C55 3 135 2 198 9C132 6 62 8 2 14Z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
              </span>
            )}
          </h1>

          {hero.subtitle && <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">{hero.subtitle}</p>}

          {heroHighlights.length > 0 && (
            <ul className="mt-8 grid grid-cols-2 gap-4 sm:flex sm:gap-5">
              {heroHighlights.map(({ icon, title }, i) => (
                <li key={`${title}-${i}`} className="sm:w-32">
                  <a href={target(i)} className="group flex flex-col items-center gap-2.5 text-center">
                    <span className="grid h-16 w-full max-w-28 place-items-center rounded-2xl border border-white/25 bg-navy-950/50 text-gold-400 backdrop-blur-md transition duration-300 group-hover:-translate-y-1 group-hover:border-gold-400 group-hover:shadow-[0_0_24px_color-mix(in_srgb,var(--color-gold-500)_40%,transparent)] sm:h-[4.5rem]">
                      <Icon name={icon} size={36} strokeWidth={1.5} />
                    </span>
                    <span className="text-sm font-semibold leading-snug group-hover:text-gold-300 sm:text-base">{title}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-5">
            {c.heroPrimaryLabel && (
              <Link
                href={c.heroPrimaryHref || l.quoteHref || "/contact"}
                className="inline-flex items-center justify-center gap-3 rounded-2xl bg-gold-gradient px-8 py-3.5 text-lg font-semibold text-navy-950 shadow-[0_0_28px_color-mix(in_srgb,var(--color-gold-500)_45%,transparent)] transition hover:-translate-y-0.5 hover:brightness-110"
              >
                {c.heroPrimaryLabel}
                <ArrowRight size={19} aria-hidden="true" />
              </Link>
            )}
            {c.heroSecondaryLabel && (hasSteps || secondary !== "#how-we-work") && (
              <a
                href={secondary}
                className="inline-flex items-center justify-center gap-3 rounded-2xl border border-gold-400 bg-navy-950/50 px-8 py-3.5 text-lg font-semibold transition hover:-translate-y-0.5 hover:text-gold-300"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-current">
                  <Play size={11} fill="currentColor" aria-hidden="true" />
                </span>
                {c.heroSecondaryLabel}
              </a>
            )}
          </div>
        </div>

        {photo && (
          // Several mask stops give a gradual fade into the navy with no visible edge.
          <div className="relative aspect-[3/2] w-full overflow-hidden lg:absolute lg:bottom-0 lg:right-0 lg:top-24 lg:aspect-auto lg:w-[72%] lg:[mask-image:linear-gradient(to_right,transparent,rgb(0_0_0/0.35)_7%,rgb(0_0_0/0.8)_17%,black_30%)]">
            <Img src={bannerSrc(photo)} unoptimized alt="" fill priority className="animate-kenburns object-cover object-[center_30%]" />
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-navy-950 to-transparent" />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy-950/80 to-transparent" />
          </div>
        )}

        <GoldLines />
      </div>
    </section>
  );
}

/** Thin gold ribbons sweeping across the bottom left corner of the banner. */
function GoldLines() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 140"
      preserveAspectRatio="none"
      className="pointer-events-none absolute bottom-0 left-0 z-[5] hidden h-32 w-1/2 lg:block"
    >
      <defs>
        <linearGradient id="gold-lines" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" style={{ stopColor: "var(--color-gold-400)" }} />
          <stop offset="0.55" style={{ stopColor: "color-mix(in srgb, var(--color-gold-300) 55%, white)" }} />
          <stop offset="1" stopOpacity="0" style={{ stopColor: "var(--color-gold-500)" }} />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3, 4, 5].map((n) => (
        <path
          key={n}
          d={`M0,${12 + n * 11} C110,${40 + n * 12} 190,${132 - n * 2} 320,${122 - n} S500,${84 + n * 5} 600,${62 + n * 8}`}
          fill="none"
          stroke="url(#gold-lines)"
          strokeWidth={n === 0 ? 2 : 1}
          opacity={0.9 - n * 0.12}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

/** A strip of short words that keeps sliding sideways. */
export function ServiceMarquee({ items = [] }) {
  if (!items.length) return null;

  return (
    <div className="marquee overflow-hidden border-y border-gold-500/30 bg-navy-900 py-4">
      <div className="animate-marquee flex w-max">
        {/* The list appears twice so the loop has no gap. The copy is hidden from screen readers. */}
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 ? "true" : undefined} className="flex shrink-0">
            {[...items, ...items].map((item, i) => (
              <li key={`${item}-${i}`} className="flex items-center gap-8 pr-8 text-xl font-semibold uppercase tracking-[0.14em] text-white/80">
                {item}
                <span aria-hidden="true" className="h-2 w-2 rotate-45 bg-gold-400" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

function ServiceVisual({ image, fit, title, icon, number }) {
  const cutout = fit === "contain";

  return (
    <div className="group relative">
      <div aria-hidden="true" className="absolute inset-6 rounded-full bg-gold-500/20 blur-3xl" />

      {/* The 1px padding over a gradient draws the gold border. */}
      <div className="relative rounded-[2rem] bg-gradient-to-br from-gold-300 via-white/10 to-sky-400/50 p-px shadow-2xl shadow-black/60">
        <div
          className={`relative aspect-[4/3] overflow-hidden rounded-[calc(2rem-1px)] ${
            cutout ? "bg-gradient-to-b from-navy-700 via-navy-800 to-navy-950" : "bg-navy-900"
          }`}
        >
          {cutout && (
            <>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
              />
              <span aria-hidden="true" className="animate-spin-slow absolute left-1/2 top-1/2 -ml-[34%] -mt-[34%] aspect-square w-[68%] rounded-full border-2 border-dashed border-gold-500/40" />
              <span aria-hidden="true" className="absolute inset-x-[20%] bottom-6 h-6 rounded-[100%] bg-black/60 blur-xl" />
            </>
          )}
          <Img
            src={image}
            alt={title}
            fill
            sizes="(min-width:1024px) 50vw, 100vw"
            className={cutout ? "animate-float object-contain p-3 sm:p-4" : "object-cover transition duration-700 group-hover:scale-110"}
          />
        </div>
      </div>

      <span className="animate-float-slow absolute -top-6 right-5 grid h-20 w-20 place-items-center rounded-2xl bg-gold-gradient text-navy-950 shadow-[0_0_34px_color-mix(in_srgb,var(--color-gold-500)_55%,transparent)]">
        <Icon name={icon} size={38} strokeWidth={1.6} />
      </span>
      <span className="absolute -bottom-5 left-5 rounded-2xl border border-gold-500/60 bg-navy-950 px-5 py-1.5 text-3xl font-bold text-gold-400 shadow-xl">
        {String(number).padStart(2, "0")}
      </span>
    </div>
  );
}

export async function ServiceBlocks({ content: c }) {
  const l = await getContent("labels");
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 py-20 lg:py-28">
      <DotMap />
      <div aria-hidden="true" className="absolute -left-32 top-1/3 -z-10 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-32 top-2/3 -z-10 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />

      <div className="container-x space-y-24 lg:space-y-32">
        {(c.services || []).map(({ icon, title, lead, text, points, image, fit }, i) => {
          const flipped = i % 2 === 1;
          return (
            <article id={`service-${i + 1}`} key={`${title}-${i}`} className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
              {/* Picture and text slide in from opposite sides */}
              <div data-reveal={flipped ? "right" : "left"} className={flipped ? "lg:order-2" : ""}>
                <ServiceVisual image={image} fit={fit} title={title} icon={icon} number={i + 1} />
              </div>

              <div data-reveal={flipped ? "left" : "right"}>
                <h2 className="text-5xl font-bold leading-tight">{title}</h2>
                <span aria-hidden="true" className="mt-3 block h-1 w-20 rounded-full bg-gold-gradient" />
                <p className="mt-4 text-2xl font-medium leading-snug text-gold-300">{lead}</p>
                <p className="mt-4 text-lg leading-relaxed text-white/80">{text}</p>

                <ul data-reveal-stagger className="mt-7 grid gap-3 sm:grid-cols-2">
                  {(points || []).map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-base leading-snug transition duration-300 hover:-translate-y-1 hover:border-gold-400/70 hover:bg-white/10"
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold-gradient text-navy-950">
                        <Check size={17} strokeWidth={3} aria-hidden="true" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>

                <Link
                  href={l.quoteHref || "/contact"}
                  className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-gold-gradient px-8 py-3 text-lg font-semibold text-navy-950 shadow-lg shadow-gold-600/30 transition hover:-translate-y-0.5 hover:brightness-110"
                >
                  <Send size={19} aria-hidden="true" />
                  {l.enquireNow}
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

const stepIcons = [Mail, ShieldCheck, Ship, PackageCheck];

export async function ProcessTimeline({ content: c, nextColor = "#f8fafc" }) {
  if (!c.steps?.length) return null;
  const l = await getContent("labels");

  return (
    <section id="how-we-work" className="relative isolate overflow-hidden bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 pb-28 pt-16 lg:pb-40 lg:pt-20">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div className="container-x">
        <GoldHeading badge={c.processBadge} title={c.processTitle} subtitle={c.processSubtitle} icon={ClipboardList} italic underline flank />

        <div data-reveal className="relative mt-14">
          {/* The gold line draws itself when the section scrolls into view */}
          {c.steps.length === 4 && (
            <span aria-hidden="true" className="draw-line absolute left-[12.5%] right-[12.5%] top-10 hidden h-0.5 bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300 lg:block" />
          )}
          <ol data-reveal-stagger className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {c.steps.map(({ title, text }, i) => {
              const StepIcon = stepIcons[i % stepIcons.length];
              return (
                <li key={`${title}-${i}`} className="group relative flex flex-col items-center">
                  <span className="relative z-10 grid h-20 w-20 place-items-center">
                    <span aria-hidden="true" className="animate-pulse-ring absolute inset-0 rounded-full border-2 border-gold-400" />
                    <span className="grid h-20 w-20 place-items-center rounded-full bg-gold-gradient text-navy-950 shadow-[0_0_30px_color-mix(in_srgb,var(--color-gold-500)_50%,transparent)] transition duration-500 group-hover:scale-110">
                      <StepIcon size={34} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                  </span>
                  <article className="-mt-8 w-full flex-1 rounded-3xl border border-white/15 bg-white/5 px-5 pb-7 pt-12 text-center transition duration-300 group-hover:-translate-y-2 group-hover:border-gold-400/70 group-hover:bg-white/10">
                    <p className="text-base font-bold uppercase tracking-[0.25em] text-gold-400">{l.step} {i + 1}</p>
                    <h3 className="mt-2 text-2xl font-bold leading-snug">{title}</h3>
                    <p className="mt-3 text-lg leading-relaxed text-white/75">{text}</p>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <GoldWave variant="hero" fill={nextColor} height="h-14 lg:h-24" className="-bottom-px" />
    </section>
  );
}
