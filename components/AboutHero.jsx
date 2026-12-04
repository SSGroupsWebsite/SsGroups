import Link from "next/link";
import { ArrowRight, ChevronRight, Play } from "lucide-react";
import GoldWave from "./GoldWave";
import Img from "./Img";
import { Icon } from "@/lib/icons";
import { getContent } from "@/lib/server/content";

/** Splits "A Trusted Partner in Cross-Border Trade" into its white and gold parts. */
function splitTitle(title = "", gold = "") {
  return gold && title.endsWith(gold) ? [title.slice(0, -gold.length).trim(), gold] : [title, ""];
}

/** content is the whole "aboutPage" section. */
export default async function AboutHero({ content, nextColor = "var(--color-navy-950)" }) {
  const [l, settings] = await Promise.all([getContent("labels"), getContent("settings")]);
  const { hero, heroBuilding, heroHighlights = [] } = content;
  const [white, gold] = splitTitle(hero.title, content.heroTitleGold);

  return (
    <section className="relative isolate overflow-hidden bg-navy-950">
      {/* Phones: text first, building below. From lg the building sits on the right. */}
      <div className="relative flex flex-col lg:min-h-[44rem] lg:justify-center 2xl:min-h-[50rem]">
        <div className="hero-in container-x pt-28 lg:pb-24 lg:pt-32">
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
              <li aria-current="page" className="text-gold-400">
                {l.about}
              </li>
            </ol>
          </nav>

          {hero.eyebrow && (
            <p className="mt-6 flex items-center gap-5 text-base font-semibold uppercase tracking-[0.35em] text-gold-400 lg:mt-8">
              {hero.eyebrow}
              <span aria-hidden="true" className="h-0.5 w-24 bg-gradient-to-r from-gold-500 to-transparent" />
            </p>
          )}

          <h1 className="mt-4 max-w-xl font-serif text-[clamp(2.1rem,4.2vw,4.1rem)] font-bold leading-[1.12] text-white lg:max-w-[48%] 2xl:max-w-2xl">
            <span className="block text-balance">{white}</span>
            {gold && <span className="block text-balance pb-1 text-gold-gradient">{gold}</span>}
          </h1>

          {hero.subtitle && (
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl lg:max-w-[42%] 2xl:max-w-xl">
              {hero.subtitle}
            </p>
          )}

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-5 lg:mt-9">
            {content.heroPrimaryLabel && (
              <Link
                href={content.heroPrimaryHref || "#who-we-are"}
                className="inline-flex items-center justify-center gap-3 rounded-full bg-gold-gradient px-9 py-3.5 text-lg font-semibold text-navy-950 shadow-[0_0_28px_color-mix(in_srgb,var(--color-gold-500)_45%,transparent)] transition hover:brightness-110"
              >
                {content.heroPrimaryLabel}
                <ArrowRight size={19} />
              </Link>
            )}
            {content.heroSecondaryLabel && (
              <Link
                href={content.heroSecondaryHref || "#our-journey"}
                className="inline-flex items-center justify-center gap-3 rounded-full border-2 border-white/60 bg-navy-950/40 px-8 py-3 text-lg font-semibold text-white transition hover:border-gold-400 hover:text-gold-400"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full border border-current">
                  <Play size={12} fill="currentColor" />
                </span>
                {content.heroSecondaryLabel}
              </Link>
            )}
          </div>
        </div>

        {heroBuilding && (
          <div className="relative mt-8 px-2 pb-12 lg:absolute lg:bottom-12 lg:right-0 lg:mt-0 lg:w-[56%] lg:max-w-[64rem] lg:px-0 lg:pb-0">
            {/* Warm light spilling from the building onto the ground */}
            <div aria-hidden="true" className="absolute inset-x-[8%] bottom-10 h-10 rounded-[100%] bg-gold-500/35 blur-2xl lg:-bottom-3" />
            <Img
              src={heroBuilding}
              alt={settings.companyName}
              width={1774}
              height={887}
              priority
              sizes="(min-width:1024px) 56vw, 100vw"
              className="relative h-auto w-full"
            />
          </div>
        )}

        {/* With highlight cards below, the curve leads into this section's own colour. */}
        <GoldWave variant="hero" fill={heroHighlights.length ? "var(--color-navy-950)" : nextColor} height="h-20 lg:h-32" className="-bottom-px" />
      </div>

      {heroHighlights.length > 0 && (
        <div className="container-x relative z-20 pb-10">
          <ul
            data-reveal
            className="grid grid-cols-2 gap-x-3 gap-y-5 rounded-3xl border border-sky-300/30 bg-navy-900/90 px-4 py-6 shadow-[0_0_40px_rgba(59,130,246,0.2)] lg:grid-cols-4 lg:gap-0 lg:px-2"
          >
            {heroHighlights.map(({ icon, title, text }, i) => (
              <li
                key={`${title}-${i}`}
                className={`flex flex-col items-center gap-2.5 text-center sm:flex-row sm:gap-4 sm:text-left lg:px-6 ${
                  i > 0 ? "lg:border-l lg:border-white/15" : ""
                }`}
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold-500/50 bg-gradient-to-br from-gold-500/25 to-transparent text-gold-300 sm:h-16 sm:w-16">
                  <Icon name={icon} size={28} strokeWidth={1.6} />
                </span>
                <span>
                  <span className="block text-lg font-bold leading-snug sm:text-xl">{title}</span>
                  <span className="mt-1 block text-sm leading-snug text-white/70">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
