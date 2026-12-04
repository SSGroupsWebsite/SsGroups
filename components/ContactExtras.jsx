// Sections that appear only on the Contact page.
import { ClipboardList } from "lucide-react";
import GoldWave from "./GoldWave";
import Img from "./Img";
import { Icon } from "@/lib/icons";

/** Wide "Before You Write" banner with a photo fading in from the right. */
export function TipBanner({ title, text, image }) {
  if (!text) return null;

  return (
    <div
      data-reveal
      className="relative isolate overflow-hidden rounded-[2rem] border border-gold-500/60 bg-navy-900 shadow-2xl shadow-black/40"
    >
      {image && (
        <div className="absolute inset-y-0 right-0 -z-10 w-full opacity-25 sm:w-1/2 sm:opacity-100 sm:[mask-image:linear-gradient(to_right,transparent,black_55%)]">
          <Img src={image} alt="" fill sizes="(min-width:640px) 100vw, 300vw" className="object-cover object-left" />
        </div>
      )}
      <div className="flex items-start gap-5 px-5 py-7 sm:max-w-[60%] sm:items-center sm:px-10 sm:py-9">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-gold-500/60 bg-gold-500/15 text-gold-300 sm:h-16 sm:w-16">
          <ClipboardList size={30} strokeWidth={1.6} />
        </span>
        <div>
          <h3 className="text-3xl font-bold">{title}</h3>
          <p className="mt-2 text-lg leading-relaxed text-white/80">{text}</p>
        </div>
      </div>
    </div>
  );
}

/** Row of four short strengths, closed by a gold curve into the next section. */
export function ContactStrengths({ items = [], nextColor = "var(--color-navy-900)", afterWave = false, first = false }) {
  if (!items.length) return null;

  return (
    <section className={`relative isolate overflow-hidden bg-navy-950 pb-28 lg:pb-36 ${first || afterWave ? "pt-16" : "pt-4"}`}>
      <div className="container-x">
        <ul data-reveal-stagger className="grid grid-cols-2 gap-y-9 lg:grid-cols-4">
          {items.map(({ icon, title, text }, i) => (
            <li
              key={`${title}-${i}`}
              className={`group flex flex-col items-center px-3 text-center ${i > 0 ? "lg:border-l lg:border-white/15" : ""}`}
            >
              <span className="text-gold-400 transition duration-300 group-hover:-translate-y-1">
                <Icon name={icon} size={46} strokeWidth={1.4} />
              </span>
              <h3 className="mt-3 text-xl font-bold">{title}</h3>
              <p className="mt-1 text-base text-white/70">{text}</p>
            </li>
          ))}
        </ul>
      </div>
      <GoldWave variant="hero" fill={nextColor} height="h-16 lg:h-24" className="-bottom-px" />
    </section>
  );
}
