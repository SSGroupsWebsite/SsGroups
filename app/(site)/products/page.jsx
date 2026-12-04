import { Fragment } from "react";
import CallToAction from "@/components/CallToAction";
import { DARK, LIGHT, stack } from "@/components/PageStack";
import { ProductGroup, RequestProduct } from "@/components/ProductSections";
import ProductsHero from "@/components/ProductsHero";
import { ShipmentJourney, TradeFaq } from "@/components/TradeSections";
import { getCategories, getContent, getProducts } from "@/lib/server/content";
import { anchorFor, groupProducts } from "@/lib/content/categories";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const [c, settings] = await Promise.all([getContent("productsPage"), getContent("settings")]);
  return pageMetadata({
    title: c.seoTitle || c.hero.eyebrow,
    description: c.seoDescription || c.hero.subtitle,
    path: "/products",
    settings,
  });
}

export default async function ProductsPage() {
  const [categories, c, products, settings, layout, labels] = await Promise.all([
    getCategories(),
    getContent("productsPage"),
    getProducts(),
    getContent("settings"),
    getContent("pageLayout"),
    getContent("labels"),
  ]);
  // The first category has its own place in the section order; the others follow together.
  const groups = groupProducts(categories, products);
  const [first, ...others] = groups;

  // A light product group gets a curved top edge when a dark section without one is above it.
  const edge = ({ topColor, afterWave }) => (afterWave || topColor === LIGHT ? undefined : topColor);

  const group = (g, topColor) => (
    <ProductGroup id={anchorFor(g.key)} icon={g.icon} badge={g.badge || g.name} title={g.title || g.name} subtitle={g.subtitle} items={g.items} topColor={topColor} />
  );

  const { nodes, ids } = stack("products", layout.products, {
    frozen: { show: Boolean(first), top: LIGHT, bottom: LIGHT, render: (at) => group(first, edge(at)) },
    journey: { show: Boolean(c.journey?.length), top: DARK, bottom: DARK, wave: true, render: ({ nextColor }) => <ShipmentJourney content={c} nextColor={nextColor} /> },
    commodities: {
      show: Boolean(others.length),
      top: LIGHT,
      bottom: LIGHT,
      render: (at) => others.map((g, i) => <Fragment key={g.key}>{group(g, i ? undefined : edge(at))}</Fragment>),
    },
    request: { top: DARK, bottom: DARK, wave: true, render: ({ nextColor }) => <RequestProduct content={c} whatsapp={settings.whatsapp} nextColor={nextColor} /> },
    faq: { show: Boolean(c.faqs?.length), top: LIGHT, bottom: LIGHT, render: () => <TradeFaq content={c} whatsapp={settings.whatsapp} /> },
    cta: { top: DARK, bottom: DARK, render: ({ topColor }) => <CallToAction topColor={topColor} content={c.cta} /> },
  });

  return (
    <>
      <JsonLd data={[breadcrumbSchema([labels.products, "/products"]), ids.has("faq") ? faqSchema(c.faqs) : null]} />
      <ProductsHero
        content={c}
        categories={groups.filter((g) => ids.has(g === first ? "frozen" : "commodities")).map((g) => ({ id: anchorFor(g.key), name: g.name, icon: g.icon }))}
      />
      {nodes}
    </>
  );
}
