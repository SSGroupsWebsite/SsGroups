import { Building2, Globe } from "lucide-react";
import GoldWave from "./GoldWave";
import Img from "./Img";
import { Icon } from "@/lib/icons";
import { getContent } from "@/lib/server/content";

/** Splits "S & S International" into its white and gold parts. */
function splitTitle(title = "", gold = "") {
  return gold && title.endsWith(gold) ? [title.slice(0, -gold.length).trim(), gold] : [title, ""];
}

/** content is the whole "aboutPage" section. */
export default async function WhoWeAre({ content: c, nextColor = "var(--color-navy-950)" }) {
  const art = await getContent("artwork");
  const [white, gold] = splitTitle(c.whoTitle, c.whoTitleGold);

  return (
    <section
      id="who-we-are"
      className="relative isolate overflow-hidden bg-gradient-to-b from-navy-950 to-navy-900 pb-28 pt-16 lg:pb-40 lg:pt-24"
    >
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div data-reveal>
          {c.whoBadge && (
            <p className="inline-flex items-center gap-3 rounded-full bg-gold-gradient py-1 pl-1 pr-6 text-base font-bold uppercase tracking-[0.16em] text-navy-950 shadow-lg shadow-gold-600/30">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-navy-950 text-gold-400">
                <Building2 size={21} strokeWidth={1.7} aria-hidden="true" />
              </span>
              {c.whoBadge}
            </p>
          )}

          <h2 className="mt-4 text-[clamp(1.9rem,3.2vw,3.25rem)] font-bold leading-tight text-white">
            {white}{" "}
            {gold && (
              <span className="relative inline-block">
                <span className="pr-2 italic text-gold-gradient">{gold}</span>
                <svg aria-hidden="true" viewBox="0 0 200 16" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-2.5 w-full text-gold-500">
                  <path d="M2 13C50 4 130 1 198 9C130 6 60 8 2 13Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                </svg>
              </span>
            )}
          </h2>

          {(c.paragraphs || []).map((p, i) => (
            <p key={i} className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
              {p}
            </p>
          ))}

          <ul data-reveal-stagger className="mt-9 grid gap-4 sm:grid-cols-2">
            {(c.whoHighlights || []).map(({ icon, title, text }, i) => (
              <li
                key={`${title}-${i}`}
                className="flex items-center gap-4 rounded-2xl border border-white/15 border-b-gold-500/70 bg-gradient-to-br from-white/10 to-white/[0.03] p-4 shadow-xl shadow-black/30 transition duration-300 hover:-translate-y-1 hover:border-gold-400"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-gold-500 bg-navy-950 text-gold-400">
                  <Icon name={icon} size={26} strokeWidth={1.5} />
                </span>
                <span>
                  <span className="block text-lg font-bold leading-snug">{title}</span>
                  <span className="mt-1 block text-sm leading-snug text-white/70">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="relative pt-16 sm:pt-24">
          {/* Globe rising from behind the photo. "lighten" lets its dark sky melt into the page. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[4%] top-0 aspect-[3/1] mix-blend-lighten [mask-image:radial-gradient(ellipse_70%_100%_at_50%_30%,black_55%,transparent_80%)]"
          >
            {art.globeImage && <Img src={art.globeImage} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />}
          </div>

          <div className="relative">
            {c.image && (
              // The 3px between the two clipped layers draws the gold edge.
              <div className="relative aspect-[8/5] rounded-r-[2rem] bg-gradient-to-br from-gold-300 via-gold-600/60 to-gold-300 [clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]">
                <div className="absolute inset-[3px] overflow-hidden rounded-r-[2rem] [clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]">
                  <Img
                    src={c.image}
                    alt={c.whoTitle}
                    fill
                    sizes="(min-width:1024px) 55vw, 125vw"
                    className="object-cover object-[70%_center]"
                  />
                </div>
              </div>
            )}

            {c.badgeBig && (
              <div className="absolute -bottom-9 left-4 flex items-center gap-4 rounded-2xl bg-gold-gradient px-5 py-3.5 text-navy-950 shadow-xl shadow-black/40 sm:left-8 sm:px-7 sm:py-5">
                <Globe aria-hidden="true" className="h-8 w-8 shrink-0 sm:h-11 sm:w-11" strokeWidth={1.4} />
                <span className="border-l border-navy-950/25 pl-4">
                  <span className="block text-2xl font-bold leading-tight sm:text-4xl">{c.badgeBig}</span>
                  <span className="block text-base font-medium sm:text-lg">{c.badgeSmall}</span>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Gold curve into the next section */}
      <GoldWave variant="hero" fill={nextColor} height="h-20 lg:h-28" className="-bottom-px" />
    </section>
  );
}
