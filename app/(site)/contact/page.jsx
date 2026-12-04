import { Mail, MapPin, Phone } from "lucide-react";
import ContactHero from "@/components/ContactHero";
import { DARK, DARK_2, stack } from "@/components/PageStack";
import { TipBanner, ContactStrengths } from "@/components/ContactExtras";
import Img from "@/components/Img";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import OfficeCards from "@/components/OfficeCards";
import SocialIcon from "@/components/SocialIcon";
import { getContent, getProducts, getSocial } from "@/lib/server/content";
import { telHref, waHref } from "@/lib/format";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const [c, settings] = await Promise.all([getContent("contactPage"), getContent("settings")]);
  return pageMetadata({
    title: c.seoTitle || c.hero.eyebrow,
    description: c.seoDescription || c.hero.subtitle,
    path: "/contact",
    settings,
  });
}

export default async function ContactPage() {
  const [c, settings, offices, products, social, labels, art, layout] = await Promise.all([
    getContent("contactPage"),
    getContent("settings"),
    getContent("offices"),
    getProducts(),
    getSocial(),
    getContent("labels"),
    getContent("artwork"),
    getContent("pageLayout"),
  ]);
  const productNames = products.map(({ slug, name }) => ({ slug, name }));
  const linkedin = social.find((s) => s.name === "LinkedIn");
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(settings.mapQuery)}&output=embed`;
  const tile =
    "flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition duration-300 hover:border-gold-400/60 hover:bg-white/10";
  const tileIcon = "grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold-gradient text-navy-950";
  const tileLabel = "block text-sm font-semibold uppercase tracking-[0.16em] text-gold-400";

  const { nodes, firstTop } = stack("contact", layout.contact, {
    form: {
      top: DARK, bottom: DARK,
      render: () => (
        <section className="relative isolate overflow-hidden bg-navy-950 py-14 lg:py-20">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
          />
          <div aria-hidden="true" className="absolute -left-24 top-20 -z-10 h-96 w-96 rounded-full bg-sky-500/15 blur-3xl" />
          <div aria-hidden="true" className="absolute -right-24 bottom-10 -z-10 h-96 w-96 rounded-full bg-gold-500/15 blur-3xl" />

          <div className="container-x grid items-start gap-8 lg:grid-cols-5 lg:gap-12">
            <div data-reveal className="lg:col-span-3">
              <ContactForm
                productNames={productNames}
                title={c.formTitle}
                text={c.formText}
                note={c.formNote}
                labels={c.form}
              />
            </div>

            <aside className="space-y-6 lg:col-span-2">
              {/* The 1px padding over a gradient draws the gold border. */}
              <div className="rounded-[2rem] bg-gradient-to-b from-gold-400/80 via-white/10 to-sky-400/40 p-px shadow-2xl shadow-black/40">
                <div className="relative isolate overflow-hidden rounded-[calc(2rem-1px)] bg-gradient-to-b from-navy-800 to-navy-950 p-5 sm:p-8">
                  {/* Faint globe in the top corner */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-24 top-6 -z-10 aspect-[3/1] w-[28rem] opacity-60 mix-blend-lighten [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_70%)]"
                  >
                    {art.globeImage && <Img src={art.globeImage} fill sizes="30rem" className="object-cover" />}
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gold-gradient text-navy-950 shadow-lg shadow-black/30">
                      <Phone size={26} strokeWidth={1.8} />
                    </span>
                    <div>
                      <h2 className="text-3xl font-bold leading-tight">{c.directTitle}</h2>
                      <p className="mt-1 text-base leading-relaxed text-white/75">{c.directText}</p>
                    </div>
                  </div>
                  <span aria-hidden="true" className="mt-4 block h-1 w-14 rounded-full bg-gold-gradient" />

                  <ul data-reveal-stagger className="mt-6 space-y-3 text-lg text-white/90">
                    <li>
                      <a href={telHref(settings.phone)} className={tile}>
                        <span className={tileIcon}>
                          <Phone size={22} />
                        </span>
                        <span className="min-w-0">
                          <span className={tileLabel}>{c.callLabel}</span>
                          <span className="block font-semibold">{settings.phone}</span>
                          <span className="block text-base text-white/60">{settings.contactName}</span>
                        </span>
                      </a>
                    </li>
                    <li className={tile}>
                      <span className={tileIcon}>
                        <Mail size={22} />
                      </span>
                      <span className="min-w-0">
                        <span className={tileLabel}>{c.emailLabel}</span>
                        {(settings.emails || []).map((e) => (
                          <a key={e} href={`mailto:${e}`} className="block break-all hover:text-gold-300">
                            {e}
                          </a>
                        ))}
                      </span>
                    </li>
                    <li className={tile}>
                      <span className={tileIcon}>
                        <MapPin size={22} />
                      </span>
                      <span className="min-w-0">
                        <span className={tileLabel}>{c.visitLabel}</span>
                        <address className="text-base not-italic leading-relaxed">{settings.address}</address>
                      </span>
                    </li>
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={waHref(settings.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gold-gradient px-6 py-3 text-lg font-semibold text-navy-950 shadow-lg shadow-gold-600/25 transition hover:brightness-110"
                    >
                      <WhatsAppIcon />
                      {labels.whatsapp}
                    </a>
                    {linkedin && (
                      <a
                        href={linkedin.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-white/40 px-6 py-2.5 text-lg font-semibold transition hover:border-gold-400 hover:text-gold-400"
                      >
                        <SocialIcon name="LinkedIn" size={20} />
                        {labels.linkedin}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </aside>
          </div>

          <div className="container-x mt-10 lg:mt-14">
            <TipBanner title={c.tipTitle} text={c.tipText} image={c.tipImage} />
          </div>
        </section>
      ),
    },
    strengths: {
      show: Boolean(c.strengths?.length),
      top: DARK, bottom: DARK,
      wave: true,
      render: ({ nextColor, afterWave, prevId }) => (
    <ContactStrengths items={c.strengths} nextColor={nextColor} afterWave={afterWave} first={prevId !== "form"} />
      ),
    },
    offices: {
      top: DARK_2,
      bottom: DARK,
      render: () => (
        <section className="bg-gradient-to-b from-navy-900 to-navy-950 py-20 lg:py-28">
          <div className="container-x">
            <SectionHeading badge={c.officesBadge} title={c.officesTitle} />
            <OfficeCards items={offices.items} />
          </div>
        </section>
      ),
    },
    map: {
      top: DARK, bottom: DARK,
      render: ({ prevId: after }) => (
        <section className={`bg-navy-950 pb-20 lg:pb-28 ${after === "offices" ? "" : "pt-16 lg:pt-20"}`}>
          <div className="container-x">
            <div data-reveal className="rounded-[2rem] bg-gradient-to-br from-gold-300 via-gold-600/60 to-gold-300 p-0.5 shadow-2xl shadow-black/50">
              <div className="overflow-hidden rounded-[calc(2rem-2px)] bg-navy-900">
                <iframe
                  title={`${settings.companyName} office location`}
                  src={mapSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="block h-[22rem] w-full border-0 lg:h-[30rem]"
                />
              </div>
            </div>
          </div>
        </section>
      ),
    },
  });

  return (
    <>
      <JsonLd data={[breadcrumbSchema([labels.contact, "/contact"])]} />
      <ContactHero content={c} nextColor={firstTop} />
      {nodes}
    </>
  );
}
