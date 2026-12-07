import AboutHero from "@/components/AboutHero";
import OfficesSection from "@/components/OfficesSection";
import WhoWeAre from "@/components/WhoWeAre";
import { Mission, WhoWeServe, OurPromise } from "@/components/AboutExtras";
import CallToAction from "@/components/CallToAction";
import { DARK, stack, WHITE } from "@/components/PageStack";
import { getContent } from "@/lib/server/content";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const [c, settings] = await Promise.all([getContent("aboutPage"), getContent("settings")]);
  return pageMetadata({
    title: c.seoTitle || c.hero.eyebrow,
    description: c.seoDescription || c.hero.subtitle,
    path: "/about",
    settings,
  });
}

const SLATE = "oklch(96.8% 0.007 247.896)";

export default async function AboutPage() {
  const [c, layout, labels] = await Promise.all([
    getContent("aboutPage"),
    getContent("pageLayout"),
    getContent("labels"),
  ]);

  const { nodes, firstTop } = stack("about", layout.about, {
    who: { top: DARK, bottom: DARK, wave: true, render: ({ nextColor }) => <WhoWeAre content={c} nextColor={nextColor} /> },
    mission: { show: Boolean(c.mission?.length), top: DARK, bottom: DARK, wave: true, render: ({ nextColor }) => <Mission content={c} nextColor={nextColor} /> },
    serve: { show: Boolean(c.serveItems?.length), top: WHITE, bottom: SLATE, render: () => <WhoWeServe content={c} /> },
    promise: { show: Boolean(c.promiseItems?.length), top: DARK, bottom: DARK, render: ({ topColor }) => <OurPromise content={c} topColor={topColor} /> },
    offices: { top: DARK, bottom: DARK, render: () => <OfficesSection /> },
    cta: { top: DARK, bottom: DARK, render: ({ topColor }) => <CallToAction topColor={topColor} content={c.cta} /> },
  });

  return (
    <>
      <JsonLd data={[breadcrumbSchema([labels.about, "/about"])]} />
      <AboutHero content={c} nextColor={firstTop} />
      {nodes}
    </>
  );
}
