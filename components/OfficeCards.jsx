import { Mail, MapPin, Phone } from "lucide-react";
import { hubLooks } from "./hubLooks";
import Img from "./Img";
import { telHref } from "@/lib/format";

/** One card per office. Used on the About and Contact pages. pictured adds a country photo and flag. */
export default function OfficeCards({ items = [], pictured = false }) {
  return (
    <div data-reveal-stagger className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-3">
      {items.map((o, i) => {
        const look = pictured ? hubLooks[String(o.country).trim().toLowerCase()] : null;
        const photo = pictured ? o.image || look?.photo : null;
        return (
        // The 1px padding over a gradient draws the gold border.
        <article
          key={`${o.country}-${i}`}
          className="group rounded-[2rem] bg-gradient-to-b from-gold-400/80 via-white/10 to-sky-400/40 p-px shadow-2xl shadow-black/40 transition duration-300 hover:-translate-y-2 hover:shadow-gold-600/25"
        >
          <div className="flex h-full flex-col overflow-hidden rounded-[calc(2rem-1px)] bg-navy-950">
            {photo ? (
              <>
                <div className="relative aspect-[16/9] bg-navy-800">
                  <Img src={photo} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="relative -mt-6 rounded-t-3xl border-t border-gold-500/50 bg-gradient-to-b from-navy-800 to-navy-950 pt-10 text-center">
                  {(o.flag || look) && (
                    <span className="absolute -top-8 left-1/2 h-16 w-16 -translate-x-1/2 overflow-hidden rounded-full border-[3px] border-gold-400 shadow-lg shadow-black/50">
                      {o.flag ? (
                        <Img src={o.flag} alt="" fill sizes="4rem" className="object-cover" />
                      ) : (
                        <svg viewBox="0 0 60 60" aria-hidden="true" className="h-full w-full">
                          {look.flag}
                        </svg>
                      )}
                    </span>
                  )}
                  <p className="text-3xl font-bold uppercase tracking-[0.1em] text-gold-gradient">{o.country}</p>
                </div>
              </>
            ) : (
              <div className="relative flex items-center gap-4 border-b border-gold-500/30 bg-gradient-to-br from-navy-700 to-navy-900 px-6 py-5 lg:px-7">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gold-gradient text-navy-950 shadow-[0_0_24px_color-mix(in_srgb,var(--color-gold-500)_45%,transparent)] transition duration-500 group-hover:scale-110">
                  <MapPin size={26} strokeWidth={1.8} />
                </span>
                <p className="text-3xl font-bold uppercase tracking-[0.14em] text-gold-gradient">{o.country}</p>
                <span
                  aria-hidden="true"
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-6xl font-bold leading-none text-white/5 transition duration-300 group-hover:text-gold-400/20"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
            )}

            <div className="flex flex-1 flex-col px-6 py-7 lg:px-7">
              <h3 className="text-2xl font-bold leading-snug">{o.company}</h3>
              {o.also?.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {o.also.map((a) => (
                    <li key={a} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm text-white/75">
                      {a}
                    </li>
                  ))}
                </ul>
              )}

              {/* Pushed to the bottom so contact details line up across cards */}
              <ul className="mt-auto space-y-4 pt-7 text-base leading-relaxed text-white/80">
                {[
                  {
                    IconCmp: MapPin,
                    content: <address className="not-italic">{o.address}</address>,
                    show: o.address,
                  },
                  {
                    IconCmp: Phone,
                    content: (
                      <a href={telHref(o.phone)} className="transition hover:text-gold-300">
                        {o.phone}
                      </a>
                    ),
                    show: o.phone,
                  },
                  {
                    IconCmp: Mail,
                    content: (o.emails || []).map((e) => (
                      <a key={e} href={`mailto:${e}`} className="block break-all transition hover:text-gold-300">
                        {e}
                      </a>
                    )),
                    show: o.emails?.length,
                  },
                ]
                  .filter((row) => row.show)
                  .map(({ IconCmp, content }, n) => (
                    <li key={n} className="flex items-start gap-3.5">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-gold-500/35 bg-white/5 text-gold-400">
                        <IconCmp size={18} />
                      </span>
                      <div className="min-w-0 self-center">{content}</div>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </article>
        );
      })}
    </div>
  );
}
