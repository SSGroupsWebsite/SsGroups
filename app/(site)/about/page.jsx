import AboutHero from "@/components/AboutHero";
import OfficeCards from "@/components/OfficeCards";
import WhoWeAre from "@/components/WhoWeAre";
import { MapPin } from "lucide-react";
import { Mission, WhoWeServe, OurPromise } from "@/components/AboutExtras";
import { DotMap, GoldHeading, Horizon } from "@/components/GoldHeading";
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
  const [c, offices, layout, labels] = await Promise.all([
    getContent("aboutPage"),
    getContent("offices"),
    getContent("pageLayout"),
    getContent("labels"),
  ]);

  const { nodes, firstTop } = stack("about", layout.about, {
    who: { top: DARK, bottom: DARK, wave: true, render: ({ nextColor }) => <WhoWeAre content={c} nextColor={nextColor} /> },
    mission: { show: Boolean(c.mission?.length), top: DARK, bottom: DARK, wave: true, render: ({ nextColor }) => <Mission content={c} nextColor={nextColor} /> },
    serve: { show: Boolean(c.serveItems?.length), top: WHITE, bottom: SLATE, render: () => <WhoWeServe content={c} /> },
    promise: { show: Boolean(c.promiseItems?.length), top: DARK, bottom: DARK, render: ({ topColor }) => <OurPromise content={c} topColor={topColor} /> },
    offices: {
      top: DARK,
      bottom: DARK,
      render: () => (
        <section className="relative isolate overflow-hidden bg-navy-950 pt-16 lg:pt-20">
          <DotMap />
          <div className="container-x">
            <GoldHeading badge={c.officesBadge} title={c.officesTitle} subtitle={c.officesSubtitle} icon={MapPin} goldWords={2} italic underline flank />
            <OfficeCards items={offices.items} pictured />
          </div>
          <Horizon className="mt-6 h-28 md:h-44" />
        </section>
      ),
    },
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
