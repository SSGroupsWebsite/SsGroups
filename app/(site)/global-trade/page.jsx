import CallToAction from "@/components/CallToAction";
import { DARK, LIGHT, stack } from "@/components/PageStack";
import {
  FreightModes,
  ShipmentJourney,
  TradeCategories,
  TradeCompliance,
  TradeDocuments,
  TradeFaq,
  TradeHero,
  TradeHubs,
  TradeReach,
  TradeTerms,
} from "@/components/TradeSections";
import { getContent } from "@/lib/server/content";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const [c, settings] = await Promise.all([getContent("globalTradePage"), getContent("settings")]);
  return pageMetadata({
    title: c.seoTitle || c.hero.eyebrow,
    description: c.seoDescription || c.hero.subtitle,
    path: "/global-trade",
    settings,
  });
}

export default async function GlobalTradePage() {
  const [c, why, reach, settings, layout, labels] = await Promise.all([
    getContent("globalTradePage"),
    getContent("whyChoose"),
    getContent("globalReach"),
    getContent("settings"),
    getContent("pageLayout"),
    getContent("labels"),
  ]);

  const dark = { top: DARK, bottom: DARK };
  const light = { top: LIGHT, bottom: LIGHT };
  const { nodes, ids, firstTop } = stack("globalTrade", layout.globalTrade, {
    reach: { ...dark, wave: true, render: ({ nextColor }) => <TradeReach content={c} reach={reach} nextColor={nextColor} /> },
    categories: { ...light, show: Boolean(c.tradeItems?.length), render: () => <TradeCategories content={c} /> },
    freight: { ...dark, wave: true, render: ({ nextColor }) => <FreightModes content={c} nextColor={nextColor} /> },
    journey: { ...dark, wave: true, show: Boolean(c.journey?.length), render: ({ nextColor }) => <ShipmentJourney content={c} nextColor={nextColor} /> },
    terms: { ...dark, render: () => <TradeTerms content={c} /> },
    documents: { ...light, show: Boolean(c.documents?.length), render: () => <TradeDocuments content={c} /> },
    hubs: { ...dark, render: () => <TradeHubs content={c} /> },
    compliance: { ...dark, render: () => <TradeCompliance content={c} certifications={why.certifications} /> },
    faq: { ...light, show: Boolean(c.faqs?.length), render: () => <TradeFaq content={c} whatsapp={settings.whatsapp} /> },
    cta: { ...dark, render: ({ topColor }) => <CallToAction topColor={topColor} content={c.cta} /> },
  });

  return (
    <>
      <JsonLd data={[breadcrumbSchema([labels.globalTrade, "/global-trade"]), ids.has("faq") ? faqSchema(c.faqs) : null]} />
      <TradeHero content={c} nextColor={firstTop} showJourney={ids.has("journey")} />
      {nodes}
    </>
  );
}
