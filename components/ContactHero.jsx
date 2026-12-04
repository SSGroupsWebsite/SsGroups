import Link from "next/link";
import { House } from "lucide-react";
import GoldWave from "./GoldWave";
import Img from "./Img";
import { Icon } from "@/lib/icons";
import { bannerSrc } from "@/lib/format";
import { getContent } from "@/lib/server/content";

/** content is the whole "contactPage" section. */
export default async function ContactHero({ content: c, nextColor = "var(--color-navy-950)" }) {
  const l = await getContent("labels");
  const { hero, heroTitleGold: gold, heroHighlights = [] } = c;
  // "Let's Talk About Your Next Shipment": the gold words go on their own line.
  const split = gold && hero.title.endsWith(gold);
  const white = split ? hero.title.slice(0, -gold.length).trim() : hero.title;

  return (
    <section className="relative isolate overflow-hidden bg-navy-950">
      {/* Phones: text first, photo below. From lg the photo sits on the right and fades into navy. */}
      <div className="relative flex flex-col lg:min-h-[40rem] lg:justify-center">
        <div className="relative order-last mt-8 aspect-[4/3] sm:aspect-[2/1] lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:mt-0 lg:aspect-auto lg:w-[68%]">
          <Img
            src={bannerSrc(hero.image)}
            unoptimized
            alt=""
            fill
            priority
            className="object-cover object-right lg:[mask-image:linear-gradient(to_right,transparent,black_35%)]"
          />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-navy-950 to-transparent lg:h-32" />
        </div>

        <div className="hero-in container-x pt-28 lg:pb-24 lg:pt-32">
          <nav aria-label="Breadcrumb" className="text-lg text-white/80">
            <ol className="flex items-center gap-3">
              <li>
                <Link href="/" className="flex items-center gap-2 hover:text-gold-400">
                  <House size={16} />
                  {l.home}
                </Link>
              </li>
              <li aria-hidden="true" className="text-white/40">
                /
              </li>
              <li aria-current="page" className="text-gold-400">
                {l.contact}
              </li>
            </ol>
          </nav>

          {hero.eyebrow && (
            <p className="mt-6 inline-block rounded-xl border border-gold-500 bg-navy-950/60 px-5 py-1.5 text-base font-semibold uppercase tracking-[0.22em] text-gold-300">
              {hero.eyebrow}
            </p>
          )}

          <h1 className="mt-4 text-[clamp(2rem,3.9vw,3.8rem)] font-semibold leading-[1.15] text-white">
            <span className="block text-balance lg:max-w-[52%]">{white}</span>
            {split && <span className="block font-bold text-gold-gradient">{gold}</span>}
          </h1>
          <span aria-hidden="true" className="mt-3 block h-0.5 w-24 bg-gradient-to-r from-gold-500 to-transparent" />

          {hero.subtitle && (
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl lg:max-w-[40%]">{hero.subtitle}</p>
          )}

          {heroHighlights.length > 0 && (
            <ul className="mt-8 grid grid-cols-3 gap-3 sm:flex sm:flex-wrap sm:gap-7">
              {heroHighlights.map(({ icon, title, text }, i) => (
                <li key={`${title}-${i}`} className="flex flex-col items-center gap-2.5 text-center sm:flex-row sm:text-left">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold-500/70 bg-navy-950/60 text-gold-400 sm:h-14 sm:w-14">
                    <Icon name={icon} size={26} strokeWidth={1.7} />
                  </span>
                  <span className="sm:max-w-36">
                    <span className="block text-sm font-bold leading-snug sm:text-lg">{title}</span>
                    <span className="mt-0.5 block text-sm leading-snug text-white/70 sm:text-base">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <GoldWave variant="hero" fill={nextColor} height="h-16 lg:h-24" className="-bottom-px" />
      </div>
    </section>
  );
}
