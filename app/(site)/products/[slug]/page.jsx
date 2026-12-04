import { notFound } from "next/navigation";
import CallToAction from "@/components/CallToAction";
import { DARK, LIGHT, stack } from "@/components/PageStack";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { DetailHero, DetailOverview, DetailRelated, DetailSpecs } from "@/components/ProductDetail";
import { getContent, getProduct, getProducts } from "@/lib/server/content";

// Products added in the admin panel get their page on first visit.
export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const [product, settings, c] = await Promise.all([getProduct((await params).slug), getContent("settings"), getContent("productDetailPage")]);
  if (!product) return {};
  return pageMetadata({
    title: `${product.name} ${c.seoSuffix}`.trim(),
    description: `${product.tagline || product.name} Request specifications and a quote from ${settings.companyName}.`,
    path: `/products/${product.slug}`,
    image: product.image,
    settings,
  });
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const [products, settings, c, layout, labels] = await Promise.all([
    getProducts(),
    getContent("settings"),
    getContent("productDetailPage"),
    getContent("pageLayout"),
    getContent("labels"),
  ]);
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  // Same category first, then the rest.
  const others = products.filter((p) => p.slug !== slug);
  const related = [
    ...others.filter((p) => p.group === product.group),
    ...others.filter((p) => p.group !== product.group),
  ].slice(0, 3);

  const light = { top: LIGHT, bottom: LIGHT };
  const { nodes, firstTop } = stack("productDetail", layout.productDetail, {
    overview: {
      ...light,
      show: Boolean(product.overview?.length || product.features?.length),
      render: () => <DetailOverview product={product} content={c} />,
    },
    specs: {
      top: DARK,
      bottom: DARK,
      wave: true,
      show: Boolean(product.specs?.length || product.documents?.length || product.handling),
      render: ({ nextColor }) => <DetailSpecs product={product} content={c} nextColor={nextColor} />,
    },
    related: { ...light, show: Boolean(related.length), render: () => <DetailRelated products={related} content={c} /> },
    cta: { top: DARK, bottom: DARK, render: ({ topColor }) => <CallToAction topColor={topColor} content={{ ...c.cta, highlight: product.name }} /> },
  });

  return (
    <>
      <JsonLd data={[breadcrumbSchema([labels.products, "/products"], [product.name, `/products/${product.slug}`])]} />
      <DetailHero product={product} content={c} whatsapp={settings.whatsapp} nextColor={firstTop} />
      {nodes}
    </>
  );
}
