import { getPages, getProducts } from "@/lib/server/content";

const base = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const revalidate = 60;

export default async function sitemap() {
  const [products, custom] = await Promise.all([getProducts(), getPages()]);
  const fixed = ["", "/about", "/products", "/services", "/global-trade", "/contact"];
  const entry = (path, priority) => ({ url: `${base}${path}`, changeFrequency: "monthly", priority });

  return [
    ...fixed.map((p) => entry(p, p === "" ? 1 : 0.8)),
    ...products.map((p) => entry(`/products/${p.slug}`, 0.6)),
    ...custom.map((p) => entry(`/p/${p.slug}`, 0.5)),
  ];
}
