import GoldWave from "./GoldWave";
import HeroSlider from "./HeroSlider";
import { Icon } from "@/lib/icons";
import { getContent } from "@/lib/server/content";

function FeatureCard({ items }) {
  return (
    <div data-reveal className="rounded-[2rem] bg-gradient-to-r from-sky-400/60 via-white/20 to-violet-400/70 p-px shadow-[0_0_45px_rgba(99,102,241,0.3)]">
      <div data-reveal-stagger="zoom" className="grid gap-y-5 sm:gap-y-7 rounded-[calc(2rem-1px)] bg-navy-900/95 px-5 py-7 sm:grid-cols-2 lg:grid-cols-4 lg:px-6 lg:py-8">
        {items.map(({ icon, title, text }, i) => (
          <div
            key={`${title}-${i}`}
            className={`flex items-start gap-4 lg:px-5 ${i % 4 ? "lg:border-l lg:border-white/15" : ""}`}
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center sm:h-16 sm:w-16 rounded-2xl border border-gold-500/70 bg-gradient-to-br from-gold-500/30 to-transparent shadow-[0_0_20px_color-mix(in_srgb,var(--color-gold-500)_25%,transparent)] 2xl:h-20 2xl:w-20">
              <Icon name={icon} className="h-6 w-6 text-gold-300 sm:h-[38px] sm:w-[38px]" size={38} strokeWidth={1.5} />
            </span>
            <div>
              <h3 className="text-2xl font-bold">{title}</h3>
              <p className="mt-1 text-base leading-relaxed text-white/75">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** The words and picture of one slide. */
const slide = (s) => ({
  image: s.image,
  eyebrow: s.eyebrow,
  titleLine1: s.titleLine1,
  titleLine2: s.titleLine2,
  text: s.text,
  primaryLabel: s.primaryLabel,
  primaryHref: s.primaryHref,
  secondaryLabel: s.secondaryLabel,
  secondaryHref: s.secondaryHref,
});

export default async function Hero() {
  const [hero, features] = await Promise.all([getContent("hero"), getContent("features")]);
  // The main fields are the first slide. Empty extra rows are skipped.
  const extra = (hero.slides || [])
    .filter((s) => s.image || s.titleLine1 || s.titleLine2 || s.text)
    .map((s) => slide({ ...s, image: s.image || hero.image }));

  const points = (
    <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:gap-x-0 sm:gap-y-5">
      {(hero.points || []).map(({ icon, label }, i) => (
        <li
          key={`${label}-${i}`}
          className={`flex items-center gap-2.5 rounded-xl border border-white/15 bg-navy-950/60 px-3 py-2.5 text-sm font-medium leading-snug sm:gap-3 sm:rounded-none sm:border-0 sm:bg-transparent sm:py-0 sm:pr-5 sm:text-base ${
            i > 0 ? "sm:border-l sm:border-white/30 sm:pl-5" : "sm:pl-0"
          }`}
        >
          <Icon name={icon} className="h-6 w-6 shrink-0 text-gold-400 sm:h-8 sm:w-8" size={32} strokeWidth={1.6} />
          <span className="sm:max-w-28">{label}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <section id="home" className="relative isolate flex flex-col overflow-hidden bg-navy-950 lg:min-h-[100svh]">
      <HeroSlider
        slides={[slide(hero), ...extra]}
        points={points}
        wave={<GoldWave variant="hero" fill="var(--color-navy-950)" height="h-28 lg:h-44" className="-bottom-px" />}
      />

      {/* Import / Export / Global Trade / Products, overlapping the curve */}
      <div id="services" className="container-wide relative z-20 pb-10 lg:-mt-16">
        <div className="mb-6 lg:hidden">{points}</div>
        <FeatureCard items={features.items || []} />
      </div>
    </section>
  );
}
