import { Award, Check, Globe, Shield } from "lucide-react";
import Img from "./Img";
import { Icon } from "@/lib/icons";
import { getContent } from "@/lib/server/content";

/* Short gold line with a small diamond on the side facing the heading. */
function GoldRule({ flip = false }) {
  return (
    <span
      aria-hidden="true"
      className={`hidden shrink-0 items-center sm:flex ${flip ? "flex-row-reverse" : ""}`}
    >
      <span
        className={`h-0.5 w-12 from-transparent to-gold-500 lg:w-24 ${flip ? "bg-gradient-to-l" : "bg-gradient-to-r"}`}
      />
      <span className="h-2 w-2 rotate-45 bg-gold-500" />
    </span>
  );
}

function RuleHeading({ children, className = "" }) {
  return (
    <div data-reveal className="flex items-center justify-center gap-4 lg:gap-5">
      <GoldRule />
      <h2 className={`text-center font-bold leading-tight ${className}`}>{children}</h2>
      <GoldRule flip />
    </div>
  );
}

function CertIcon({ style, image, badgeText }) {
  if (image) {
    return (
      <span className="relative block h-12 w-12">
        <Img src={image} alt="" fill sizes="4rem" className="object-contain" />
      </span>
    );
  }
  if (style === "shield") {
    return (
      <span className="relative grid h-12 w-12 place-items-center">
        <Shield className="absolute inset-0 h-full w-full text-green-600" fill="currentColor" strokeWidth={1} />
        {badgeText ? (
          <span className="relative max-w-9 truncate text-[0.55rem] font-bold text-white">{badgeText}</span>
        ) : (
          <Check className="relative text-white" size={24} strokeWidth={3.5} />
        )}
      </span>
    );
  }
  if (style === "halal") {
    return (
      <span className="grid h-12 w-12 place-items-center rounded-full border-[3px] border-green-700 text-center leading-none text-green-700">
        <span>
          <span lang="ar" dir="rtl" className="block text-base font-bold leading-none">
            حلال
          </span>
          <span className="block max-w-9 truncate text-[0.45rem] font-bold tracking-wider">{badgeText || "HALAL"}</span>
        </span>
      </span>
    );
  }
  if (badgeText) {
    return (
      <span className="grid h-12 w-12 place-items-center rounded-full border-[3px] border-blue-700 text-blue-700">
        <span className="max-w-9 truncate text-[0.6rem] font-bold">{badgeText}</span>
      </span>
    );
  }
  const Symbol = style === "award" ? Award : Globe;
  return <Symbol className="h-11 w-11 text-blue-700" strokeWidth={1.5} />;
}

export default async function WhyChoose() {
  const c = await getContent("whyChoose");

  return (
    <section
      id="why-us"
      className="relative isolate overflow-hidden bg-gradient-to-b from-white via-slate-50 to-sky-100 py-20 text-navy-900 lg:py-24"
    >
      {/* Soft dot texture fading downwards, and faded port scenery on both sides */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(color-mix(in_srgb,var(--color-navy-800)_9%,transparent)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
      />
      <Img
        src={c.leftImage}
        aria-hidden="true"
        width={1774}
        height={887}
        className="pointer-events-none absolute -left-28 bottom-0 -z-10 hidden w-[28rem] opacity-20 md:block xl:w-[34rem]"
      />
      <Img
        src={c.rightImage}
        aria-hidden="true"
        width={1570}
        height={1002}
        className="pointer-events-none absolute -right-28 bottom-0 -z-10 hidden w-[26rem] opacity-20 md:block xl:w-[32rem]"
      />

      <div className="container-x">
        <RuleHeading className="text-4xl lg:text-5xl">
          {c.titleStart} <span className="text-gold-600">{c.titleHighlight}</span> {c.titleEnd}
        </RuleHeading>

        <div data-reveal-stagger="zoom" className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {(c.items || []).map(({ icon, title, text }, i) => (
            <article
              key={`${title}-${i}`}
              className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-[0_18px_45px_rgba(15,40,90,0.10)] transition duration-300 hover:-translate-y-2 hover:border-gold-400 hover:shadow-[0_28px_60px_rgba(15,40,90,0.18)]"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gold-gradient" />
              <span
                aria-hidden="true"
                className="absolute right-6 top-5 text-6xl font-bold leading-none text-slate-100 transition duration-300 group-hover:text-gold-300/70"
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-navy-950 to-navy-700 text-gold-400 shadow-lg shadow-navy-900/30">
                <Icon name={icon} size={32} strokeWidth={1.6} />
              </span>
              <h3 className="mt-6 text-2xl font-bold leading-snug">{title}</h3>
              <p className="mt-2 text-lg leading-relaxed text-slate-600">{text}</p>
              <span
                aria-hidden="true"
                className="mt-5 block h-1 w-10 rounded-full bg-gold-gradient transition-all duration-300 group-hover:w-24"
              />
            </article>
          ))}
        </div>

        {/* Certificates on a navy panel */}
        <div
          data-reveal
          className="relative mt-12 overflow-hidden rounded-[2rem] border border-gold-500/40 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-700 px-5 py-9 text-white shadow-2xl shadow-navy-900/30 lg:px-10"
        >
          <div aria-hidden="true" className="absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-gold-500/25 blur-3xl" />
          <div className="relative">
            <RuleHeading className="text-2xl lg:text-3xl">{c.commitmentTitle}</RuleHeading>
            <ul data-reveal-stagger="flip" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {(c.certifications || []).map(({ title, note, style, image, badgeText }, i) => (
                <li
                  key={`${title}-${i}`}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 transition duration-300 hover:-translate-y-1 hover:border-gold-400/70 hover:bg-white/10"
                >
                  <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-white shadow-lg ring-2 ring-gold-400/60 ring-offset-2 ring-offset-navy-900">
                    <CertIcon style={style} image={image} badgeText={badgeText} />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-xl font-bold">{title}</span>
                    <span className="mt-1 block text-base text-white/70">{note}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
