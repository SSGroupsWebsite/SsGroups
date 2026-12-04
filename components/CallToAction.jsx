import Link from "next/link";
import { Handshake, Mail, Phone, Send } from "lucide-react";
import GoldWave from "./GoldWave";
import Img from "./Img";
import { getContent } from "@/lib/server/content";
import { telHref, waHref } from "@/lib/format";
import WhatsAppIcon from "@/components/WhatsAppIcon";

/**
 * content  - optional {title, highlight, text, image} for one page. Anything left empty
 *            falls back to the home page call to action.
 * topColor - colour of the section above, used by the curved top edge.
 */
export default async function CallToAction({ content, topColor = "#ffffff" }) {
  const [base, settings, l] = await Promise.all([getContent("cta"), getContent("settings"), getContent("labels")]);
  const own = Object.fromEntries(Object.entries(content || {}).filter(([, v]) => v));
  const c = { ...base, ...own };
  // A page with its own title but no gold word should not inherit the home page's one.
  if (content?.title) c.highlight = content.highlight || "";

  const email = settings.enquiryEmail || settings.emails?.[0];

  return (
    <section className="relative isolate overflow-hidden bg-navy-950 lg:flex lg:min-h-[38rem] lg:items-center lg:py-28">
      {/*
        The picture is very wide. Phones and tablets show it as a clear banner above the panel;
        from lg it fills the whole section behind it.
      */}
      <div className="relative aspect-[4/3] w-full sm:aspect-[2/1] lg:absolute lg:inset-0 lg:-z-10 lg:aspect-auto">
        <Img src={c.image} aria-hidden="true" fill sizes="(min-width:1024px) 100vw, 225vw" className="object-cover" />
        <div className="absolute inset-0 hidden bg-gradient-to-b from-navy-950/55 via-transparent to-navy-950/70 lg:block" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-950 to-transparent lg:hidden" />
      </div>
      <GoldWave variant="b" fill={topColor} fillSide="above" height="h-16 lg:h-28" className="-top-px" />

      <div className="container-x relative pb-14 lg:py-0">
        {/* The 1px padding over a gradient draws the gold border. */}
        <div
          data-reveal
          className="relative mx-auto max-w-3xl rounded-[2rem] bg-gradient-to-b from-gold-300 via-white/15 to-gold-500/70 p-px shadow-[0_30px_80px_-10px_rgba(0,0,0,0.75)]"
        >
          <span className="absolute -top-9 left-1/2 z-10 grid h-[4.5rem] w-[4.5rem] -translate-x-1/2 place-items-center rounded-full bg-gold-gradient text-navy-950 shadow-[0_0_34px_color-mix(in_srgb,var(--color-gold-500)_60%,transparent)] ring-8 ring-navy-950/60">
            <Handshake size={34} strokeWidth={1.6} aria-hidden="true" />
          </span>

          <div className="rounded-[calc(2rem-1px)] bg-navy-950/80 px-5 pb-8 pt-14 text-center backdrop-blur-md sm:px-10">
            <h2 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              {c.title}{" "}
              {c.highlight && (
                <span className="relative inline-block">
                  <span className="pr-2 italic text-gold-gradient">{c.highlight}</span>
                  <svg aria-hidden="true" viewBox="0 0 200 16" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-2.5 w-full text-gold-500">
                    <path d="M2 13C50 4 130 1 198 9C130 6 60 8 2 13Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                  </svg>
                </span>
              )}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-xl leading-relaxed text-white/90">{c.text}</p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
              {c.buttonLabel && (
                <Link
                  href={l.quoteHref || "/contact"}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gold-gradient px-9 py-3.5 text-lg font-semibold text-navy-950 shadow-xl shadow-gold-600/30 transition hover:-translate-y-0.5 hover:brightness-110"
                >
                  <Send size={20} aria-hidden="true" />
                  {c.buttonLabel}
                </Link>
              )}
              {c.whatsappLabel && settings.whatsapp && (
                <a
                  href={waHref(settings.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-white/60 bg-white/5 px-9 py-3 text-lg font-semibold text-white transition hover:-translate-y-0.5 hover:border-gold-400 hover:text-gold-400"
                >
                  <WhatsAppIcon />
                  {c.whatsappLabel}
                </a>
              )}
            </div>

            {(settings.phone || email) && (
              <ul className="mt-8 flex flex-col items-center justify-center gap-3 border-t border-white/15 pt-6 text-lg text-white/85 sm:flex-row sm:gap-10">
                {settings.phone && (
                  <li>
                    <a href={telHref(settings.phone)} className="flex items-center gap-3 transition hover:text-gold-300">
                      <span className="grid h-10 w-10 place-items-center rounded-full border border-gold-500/60 text-gold-400">
                        <Phone size={17} aria-hidden="true" />
                      </span>
                      {settings.phone}
                    </a>
                  </li>
                )}
                {email && (
                  <li>
                    <a href={`mailto:${email}`} className="flex items-center gap-3 break-all transition hover:text-gold-300">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold-500/60 text-gold-400">
                        <Mail size={17} aria-hidden="true" />
                      </span>
                      {email}
                    </a>
                  </li>
                )}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
