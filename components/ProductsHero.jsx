// Top banner of the Products page. c is the whole "productsPage" content.
import Link from "next/link";
import Img from "./Img";
import { Icon } from "@/lib/icons";
import { getContent } from "@/lib/server/content";

export default async function ProductsHero({ content: c, categories = [] }) {
  const l = await getContent("labels");
  const { hero, heroTitleGold: gold, heroHighlights = [] } = c;
  // "Quality Products for Global Markets": the gold words go on their own line.
  const split = gold && hero.title.endsWith(gold);
  const white = split ? hero.title.slice(0, -gold.length).trim() : hero.title;

  return (
    <section className="relative isolate overflow-hidden bg-navy-950">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_80%_at_72%_45%,rgba(37,99,175,0.45),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_75%_40%,black,transparent_70%)]"
      />

      {/* Phones: text first, picture below. From lg the picture sits on the right. */}
      <div className="relative flex flex-col lg:min-h-[46rem] lg:justify-center">
        <div className="hero-in container-x relative z-10 pb-2 pt-24 sm:pt-28 lg:pb-10 lg:pt-36">
          <nav aria-label="Breadcrumb" className="text-base text-white/80 sm:text-lg">
            <ol className="flex items-center gap-3">
              <li>
                <Link href="/" className="hover:text-gold-400">
                  {l.home}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-gold-400">
                {l.products}
              </li>
            </ol>
          </nav>

          {hero.eyebrow && (
            <p className="mt-5 flex items-center gap-4 text-sm font-semibold uppercase tracking-[0.28em] text-gold-400 sm:mt-8 sm:text-lg">
              {hero.eyebrow}
              <span aria-hidden="true" className="h-0.5 w-16 bg-gold-gradient" />
            </p>
          )}

          <h1 className="mt-3 max-w-3xl text-[clamp(1.85rem,8.4vw,2.5rem)] font-bold leading-[1.18] sm:mt-4 lg:text-[clamp(2.1rem,3.6vw,4.25rem)] lg:leading-[1.14]">
            <span className="block text-balance lg:text-wrap">{white}</span>
            {split && (
              <span className="relative inline-block pb-3 sm:pb-4">
                <span className="text-gold-gradient">{gold}</span>
                <svg aria-hidden="true" viewBox="0 0 200 16" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-3 w-2/3 text-gold-500">
                  <path d="M2 14C55 3 135 2 198 9C132 6 62 8 2 14Z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
              </span>
            )}
          </h1>

          {hero.subtitle && (
            <p className="mt-3 max-w-xl text-base leading-relaxed text-white/90 sm:mt-4 sm:text-xl lg:max-w-[min(36rem,40vw)]">{hero.subtitle}</p>
          )}

          {/* Jump to each product category */}
          <div className="mt-6 flex flex-col gap-3 empty:hidden sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-4 lg:max-w-[min(44rem,46vw)]">
            {categories.map((category, i) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className={`inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-3 text-center text-base font-semibold transition hover:-translate-y-0.5 sm:px-6 sm:text-lg ${
                  i === 0
                    ? "bg-gold-gradient text-navy-950 shadow-[0_0_28px_color-mix(in_srgb,var(--color-gold-500)_45%,transparent)] hover:brightness-110"
                    : "border border-gold-400 bg-navy-950/50 hover:text-gold-300"
                }`}
              >
                <span className={`shrink-0 ${i === 0 ? "" : "text-gold-400"}`}>
                  <Icon name={category.icon} size={21} />
                </span>
                {category.name}
              </a>
            ))}
          </div>
        </div>

        {c.heroImage && (
          <div className="relative mx-auto mb-6 mt-7 w-[92%] sm:mt-10 max-w-3xl lg:absolute lg:right-[2%] lg:top-[calc(50%+2rem)] lg:m-0 lg:w-[min(55%,62rem)] lg:max-w-none lg:-translate-y-1/2">
            <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-gold-500/20 blur-3xl" />
            <div aria-hidden="true" className="absolute inset-x-[8%] bottom-0 h-[14%] rounded-[100%] bg-black/70 blur-xl" />
            <GoldOrbit />
            <div className="animate-float-slow relative aspect-[1634/885]">
              <Img src={c.heroImage} alt={c.hero.title} fill priority sizes="(min-width:1024px) 55vw, 92vw" className="object-contain" />
            </div>
          </div>
        )}
      </div>

      {heroHighlights.length > 0 && (
        <div className="container-x relative z-10 pb-10 lg:pb-14">
          <ul
            data-reveal
            className="grid grid-cols-2 gap-y-5 rounded-3xl border border-gold-500/60 bg-navy-900/80 px-2 py-5 sm:px-3 sm:py-6 shadow-[0_0_34px_color-mix(in_srgb,var(--color-gold-500)_18%,transparent)] lg:grid-cols-4 lg:px-2"
          >
            {heroHighlights.map(({ icon, title }, i) => (
              <li
                key={`${title}-${i}`}
                className={`flex flex-col items-center justify-center gap-2.5 px-2 text-center sm:flex-row sm:gap-4 sm:text-left ${
                  i > 0 ? "lg:border-l lg:border-white/15" : ""
                }`}
              >
                <span className="text-gold-400">
                  <Icon name={icon} size={40} strokeWidth={1.5} />
                </span>
                <span className="text-sm font-semibold leading-snug sm:text-lg">{title}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

/** Two glowing gold arcs circling the picture. */
function GoldOrbit() {
  const arcs = ["M70,380 C190,140 470,20 800,30", "M15,520 C200,700 720,710 920,590 C1010,535 1020,450 950,400"];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 700"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -left-[3%] -top-[12%] h-[124%] w-[106%] overflow-visible"
    >
      <defs>
        {/* userSpaceOnUse so both arcs fade out at the same places */}
        <linearGradient id="gold-orbit" gradientUnits="userSpaceOnUse" x1="0" x2="1000" y1="0" y2="0">
          <stop offset="0" stopOpacity="0" style={{ stopColor: "var(--color-gold-500)" }} />
          <stop offset="0.3" style={{ stopColor: "var(--color-gold-400)" }} />
          <stop offset="0.65" style={{ stopColor: "color-mix(in srgb, var(--color-gold-300) 55%, white)" }} />
          <stop offset="1" stopOpacity="0.25" style={{ stopColor: "var(--color-gold-400)" }} />
        </linearGradient>
      </defs>
      {arcs.map((d) => (
        <g key={d} fill="none" stroke="url(#gold-orbit)">
          <path d={d} strokeWidth="10" opacity="0.3" style={{ filter: "blur(6px)" }} vectorEffect="non-scaling-stroke" />
          <path d={d} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </g>
      ))}
      <path d={arcs[1]} pathLength="1000" fill="none" strokeWidth="3" strokeLinecap="round" className="wave-shine" style={{ stroke: "color-mix(in srgb, var(--color-gold-300) 40%, white)" }} />
    </svg>
  );
}
