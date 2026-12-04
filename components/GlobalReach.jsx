import Img from "./Img";
import CountUp from "./CountUp";
import GoldWave from "./GoldWave";
import { Icon } from "@/lib/icons";
import { getContent } from "@/lib/server/content";

export default async function GlobalReach({ nextColor = "#ffffff" }) {
  const c = await getContent("globalReach");

  return (
    <section id="global-trade" className="relative isolate overflow-hidden bg-navy-950">
      {/*
        The picture is very wide (3:1). Phones and tablets show it as a clear banner above the
        text; from lg it sits behind, on the left, fading into navy on the right.
      */}
      <div className="relative aspect-[2/1] w-full sm:aspect-[5/2] lg:absolute lg:inset-y-0 lg:left-0 lg:-z-10 lg:aspect-auto lg:w-[62%]">
        <Img
          src={c.image}
          alt=""
          aria-hidden="true"
          fill
          sizes="(min-width:1024px) 100vw, 150vw"
          className="object-cover lg:object-[35%_center]"
        />
        <div className="absolute inset-0 hidden bg-navy-950/70 bg-gradient-to-r from-transparent via-navy-950/30 to-navy-950 lg:block" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-950 to-transparent lg:hidden" />
      </div>

      <div className="container-x pb-24 pt-3 lg:pb-32 lg:pt-28">
        <div className="ml-auto max-w-2xl">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.3em] text-gold-400 sm:text-left sm:text-base">
            {c.eyebrow}
          </p>
          <h2 data-reveal className="mt-3 text-balance text-center text-4xl font-bold leading-tight sm:text-left lg:text-5xl">
            {c.title}
          </h2>

          <dl data-reveal-stagger="zoom" className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-4 sm:gap-x-0 sm:gap-y-8">
            {(c.stats || []).map(({ icon, value, suffix, label }, i) => (
              <div
                key={`${label}-${i}`}
                className={`flex flex-col items-center rounded-2xl border border-gold-500/30 bg-white/5 px-2 py-5 text-center backdrop-blur-sm sm:rounded-none sm:border-0 sm:border-white/15 sm:bg-transparent sm:py-0 sm:backdrop-blur-none ${
                  i > 0 ? "sm:border-l" : ""
                }`}
              >
                <Icon name={icon} className="h-7 w-7 text-gold-400 sm:h-[34px] sm:w-[34px]" size={34} strokeWidth={1.5} />
                <dt className="order-last mt-1 text-sm leading-snug text-white/75 sm:text-base">{label}</dt>
                <dd className="mt-2 text-4xl font-bold lg:text-5xl">
                  <CountUp value={value} suffix={suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <GoldWave fill={nextColor} height="h-16 lg:h-24" className="-bottom-px" />
    </section>
  );
}
