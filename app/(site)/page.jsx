import Hero from "@/components/Hero";
import { FrozenProducts, Commodities, getHomeProducts } from "@/components/Products";
import About from "@/components/About";
import Brands from "@/components/Brands";
import GlobalReach from "@/components/GlobalReach";
import WhyChoose from "@/components/WhyChoose";
import CallToAction from "@/components/CallToAction";
import OfficesSection from "@/components/OfficesSection";
import { DARK, DARK_2, stack, WHITE } from "@/components/PageStack";
import { pageMetadata } from "@/lib/seo";
import { getContent } from "@/lib/server/content";

export async function generateMetadata() {
  const settings = await getContent("settings");
  return pageMetadata({ description: settings.seoDescription, path: "/", settings });
}

export default async function Home() {
  const [layout, brands, home, offices] = await Promise.all([getContent("pageLayout"), getContent("brands"), getHomeProducts(), getContent("offices")]);

  // The order of the sections is chosen in the admin panel.
  const { nodes } = stack("home", layout.home, {
    products: { show: Boolean(home.first), top: DARK, bottom: "var(--color-navy-925)", render: () => <FrozenProducts /> },
    commodities: { show: Boolean(home.others.length), top: "var(--color-navy-925)", bottom: DARK, render: () => <Commodities /> },
    about: { top: DARK_2, bottom: DARK_2, render: () => <About /> },
    reach: { top: DARK, bottom: DARK, wave: true, render: ({ nextColor }) => <GlobalReach nextColor={nextColor} /> },
    why: { top: WHITE, bottom: "#e0f2fe", render: () => <WhyChoose /> },
    brands: { show: Boolean(brands.items?.length), top: WHITE, bottom: WHITE, render: () => <Brands /> },
    offices: { show: Boolean(offices.items?.length), top: DARK, bottom: DARK, render: ({ topColor }) => <OfficesSection topColor={topColor} /> },
    cta: { top: DARK, bottom: DARK, render: ({ topColor }) => <CallToAction topColor={topColor} /> },
  });

  return (
    <>
      {/* Gold bar at the very top that fills as the page is scrolled */}
      <div aria-hidden="true" className="scroll-progress pointer-events-none fixed inset-x-0 top-0 z-[60] h-1 bg-gold-gradient" />
      <Hero />
      {nodes}
    </>
  );
}
