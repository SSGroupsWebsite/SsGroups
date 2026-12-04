// Sections that appear only on the About page.
import { ShieldCheck, Target, Users } from "lucide-react";
import { GoldHeading } from "./GoldHeading";
import GoldWave from "./GoldWave";
import Img from "./Img";
import { Icon } from "@/lib/icons";

// Photo for each mission card, matched by its icon.
const missionPhotos = {
  Rocket: "/images/freight-sea.webp",
  Eye: "/images/global-network.webp",
  Handshake: "/images/step-inspection.webp",
};

/** content is the whole "aboutPage" section. */
export function Mission({ content: c, nextColor = "#ffffff" }) {
  if (!c.mission?.length) return null;

  return (
    <section id="our-journey" className="relative isolate overflow-hidden bg-navy-950 pb-28 pt-16 lg:pb-40 lg:pt-20">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div aria-hidden="true" className="absolute -left-24 top-1/3 -z-10 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-24 bottom-10 -z-10 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />

      <div className="container-x">
        <GoldHeading badge={c.missionBadge} title={c.missionTitle} subtitle={c.missionSubtitle} icon={Target} italic underline flank />

        <ul data-reveal-stagger className="mx-auto mt-12 grid max-w-md gap-6 lg:mt-14 lg:max-w-none lg:grid-cols-3 lg:gap-8">
          {c.mission.map(({ icon, title, text, image }, i) => (
            <li
              key={`${title}-${i}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-gold-500/70 bg-navy-900 shadow-2xl shadow-black/40 transition duration-300 hover:-translate-y-2 hover:border-gold-400 hover:shadow-gold-600/25"
            >
              <div className="relative aspect-[2/1]">
                <div className="absolute inset-0 overflow-hidden">
                  <Img
                    src={image || missionPhotos[icon] || missionPhotos.Rocket}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 40vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <GoldWave variant="hero" fill="var(--color-navy-900)" height="h-12" className="-bottom-px" />
              </div>

              <div className="flex flex-1 flex-col px-5 pb-7 pt-3 sm:px-7">
                <div className="flex items-center gap-4">
                  <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gold-gradient text-navy-950 shadow-lg shadow-gold-600/30">
                    <Icon name={icon} size={30} strokeWidth={1.7} />
                  </span>
                  <h3 className="text-3xl font-bold">{title}</h3>
                </div>
                <p className="mt-4 text-lg leading-relaxed text-white/85">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <GoldWave variant="hero" fill={nextColor} height="h-14 lg:h-24" className="-bottom-px" />
    </section>
  );
}

/** Buyer types, as photo cards. content is the whole "aboutPage" section. */
export function WhoWeServe({ content: c }) {
  if (!c.serveItems?.length) return null;

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-white to-slate-100 pb-20 pt-14 text-navy-900 lg:pb-28 lg:pt-16">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(color-mix(in_srgb,var(--color-navy-800)_12%,transparent)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      <div className="container-x">
        <GoldHeading light badge={c.serveBadge} title={c.serveTitle} subtitle={c.serveSubtitle} icon={Users} italic underline flank />
      </div>

      <div className="container-x">
        <ul data-reveal-stagger className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-4">
          {c.serveItems.map(({ icon, title, text, image }, i) => (
            // The 2px padding over a gold gradient draws the frame.
            <li
              key={`${title}-${i}`}
              className="group flex rounded-2xl bg-gradient-to-b sm:rounded-3xl from-gold-300 via-gold-600/60 to-gold-300 p-0.5 shadow-[0_25px_45px_-15px_color-mix(in_srgb,var(--color-navy-900)_45%,transparent)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_35px_55px_-15px_color-mix(in_srgb,var(--color-gold-600)_55%,transparent)]"
            >
              <div className="flex w-full flex-col overflow-hidden rounded-[calc(1rem-2px)] bg-navy-900 sm:rounded-[calc(1.5rem-2px)] text-white">
                <div className="relative aspect-[3/2] overflow-hidden sm:aspect-[4/3]">
                  <Img
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 25vw, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  {/* Navy wave with a gold edge where the photo meets the text */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 400 70"
                    preserveAspectRatio="none"
                    className="absolute -bottom-px left-0 h-1/4 w-full"
                  >
                    <path d="M0,45 C90,70 260,52 400,4 L400,70 L0,70 Z" style={{ fill: "var(--color-navy-900)" }} />
                    <path
                      d="M0,45 C90,70 260,52 400,4"
                      fill="none"
                      strokeWidth="3"
                      vectorEffect="non-scaling-stroke" style={{ stroke: "var(--color-gold-400)" }} />
                  </svg>
                  <span className="absolute right-0 top-0 rounded-bl-2xl bg-gradient-to-br from-gold-600/90 to-navy-900/90 px-3 py-1 text-lg sm:rounded-bl-3xl sm:px-5 sm:py-2 sm:text-3xl font-bold text-gold-300">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="relative flex-1 bg-gradient-to-b from-navy-900 to-navy-950 px-3 pb-3.5 sm:px-6 sm:pb-8">
                  <span className="relative -mt-5 grid h-10 w-10 place-items-center rounded-xl sm:-mt-9 sm:h-[4.5rem] sm:w-[4.5rem] sm:rounded-2xl border-2 border-gold-500 bg-navy-950 text-gold-300 shadow-lg shadow-black/50 transition duration-500 group-hover:bg-gold-400 group-hover:text-navy-950">
                    <Icon name={icon} className="h-5 w-5 sm:h-9 sm:w-9" size={36} strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-2 break-words text-base font-bold leading-snug sm:mt-5 sm:text-2xl">{title}</h3>
                  <span
                    aria-hidden="true"
                    className="mt-1.5 block h-0.5 w-8 rounded-full sm:h-1 sm:mt-3 sm:w-12 bg-gold-gradient transition-all duration-500 group-hover:w-24"
                  />
                  <p className="mt-1.5 text-sm leading-snug text-white/85 sm:mt-4 sm:text-lg sm:leading-relaxed">{text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** A wide photo with the commitments as cards across its lower edge. */
export function OurPromise({ content: c, topColor = "oklch(96.8% 0.007 247.896)" }) {
  if (!c.promiseItems?.length) return null;

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-navy-950 to-navy-900 pb-20 pt-28 lg:pb-28 lg:pt-40">
      {/* Gold curve cutting in from the light section above */}
      <GoldWave variant="b" fill={topColor} fillSide="above" height="h-16 lg:h-24" className="-top-px" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div aria-hidden="true" className="absolute -left-24 top-1/4 -z-10 h-96 w-96 rounded-full bg-sky-500/15 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-24 bottom-10 -z-10 h-96 w-96 rounded-full bg-gold-500/15 blur-3xl" />

      <div className="container-x">
        <GoldHeading badge={c.promiseBadge} title={c.promiseTitle} subtitle={c.promiseSubtitle} icon={ShieldCheck} goldWords={2} italic underline flank />

        <div className="mx-auto mt-12 max-w-6xl">
          {c.promiseImage && (
            // The 2px padding over a gold gradient draws the frame. The photo keeps its own 2:1 shape.
            <div data-reveal className="rounded-[2rem] bg-gradient-to-br from-gold-300 via-gold-600 to-gold-300 p-0.5 shadow-[0_30px_70px_-15px_color-mix(in_srgb,var(--color-gold-500)_35%,transparent)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[calc(2rem-2px)] sm:aspect-[2/1]">
                <Img src={c.promiseImage} alt="" fill sizes="(min-width:1200px) 1152px, 150vw" className="object-cover" />
              </div>
            </div>
          )}

          <ol
            data-reveal-stagger
            className={`relative grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 ${
              c.promiseImage ? "mt-5 lg:-mt-16 lg:px-8" : ""
            }`}
          >
            {c.promiseItems.map(({ icon, title, text }, i) => (
              <li
                key={`${title}-${i}`}
                className="group relative overflow-hidden rounded-3xl bg-white px-4 py-6 text-navy-900 shadow-2xl shadow-black/40 transition duration-300 hover:-translate-y-2 sm:px-6 sm:py-7"
              >
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-gold-gradient" />
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-4 text-4xl font-bold leading-none text-slate-200 transition duration-300 group-hover:text-gold-300"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-navy-950 to-navy-700 text-gold-400 shadow-lg shadow-navy-900/30 transition duration-500 group-hover:scale-110 sm:h-14 sm:w-14">
                  <Icon name={icon} size={26} strokeWidth={1.7} />
                </span>
                <h3 className="mt-4 text-lg font-bold leading-snug sm:text-2xl">{title}</h3>
                <span aria-hidden="true" className="mt-3 block h-1 w-8 rounded-full bg-gold-gradient transition-all duration-500 group-hover:w-20" />
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-lg">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
