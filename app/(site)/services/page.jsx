import CallToAction from "@/components/CallToAction";
import { DARK, DARK_2, LIGHT, stack } from "@/components/PageStack";
import { ProcessTimeline, ServiceBlocks, ServiceMarquee, ServicesHero } from "@/components/ServiceSections";
import { TradeFaq } from "@/components/TradeSections";
import { getContent } from "@/lib/server/content";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const [c, settings] = await Promise.all([getContent("servicesPage"), getContent("settings")]);
  return pageMetadata({
    title: c.seoTitle || c.hero.eyebrow,
    description: c.seoDescription || c.hero.subtitle,
    path: "/services",
    settings,
  });
}

export default async function ServicesPage() {
  const [c, settings, layout, labels] = await Promise.all([
    getContent("servicesPage"),
    getContent("settings"),
    getContent("pageLayout"),
    getContent("labels"),
  ]);

  const { nodes, ids } = stack("services", layout.services, {
    strip: { show: Boolean(c.marquee?.length), top: DARK_2, bottom: DARK_2, render: () => <ServiceMarquee items={c.marquee} /> },
    services: { top: DARK, bottom: DARK, render: () => <ServiceBlocks content={c} /> },
    process: { show: Boolean(c.steps?.length), top: DARK, bottom: DARK, wave: true, render: ({ nextColor }) => <ProcessTimeline content={c} nextColor={nextColor} /> },
    faq: { show: Boolean(c.faqs?.length), top: LIGHT, bottom: LIGHT, render: () => <TradeFaq content={c} whatsapp={settings.whatsapp} /> },
    cta: { top: DARK, bottom: DARK, render: ({ topColor }) => <CallToAction topColor={topColor} content={c.cta} /> },
  });

  return (
    <>
      <JsonLd data={[breadcrumbSchema([labels.services, "/services"]), ids.has("faq") ? faqSchema(c.faqs) : null]} />
      <ServicesHero content={c} showServices={ids.has("services")} showSteps={ids.has("process")} />
      {nodes}
    </>
  );
}
