import "server-only";
import { cache } from "react";
import { CATEGORIES_KEY, fallbackCategories } from "@/lib/content/categories";
import { defaultContent, defaultProducts } from "@/lib/content/defaults";
import { publicDb } from "./supabase";

const flatten = (row) => ({
  ...row.data,
  slug: row.slug,
  name: row.name,
  group: row.group_key,
});

const loadContent = cache(async () => {
  try {
    const db = publicDb();
    if (!db) return {};
    const { data, error } = await db.from("site_content").select("key, data");
    if (error) throw error;
    return Object.fromEntries(data.map((r) => [r.key, r.data]));
  } catch (e) {
    console.error("content load failed:", e?.message);
    return {};
  }
});

/** One section of content. Missing fields fall back to the defaults. */
export async function getContent(key) {
  const all = await loadContent();
  return { ...defaultContent[key], ...all[key] };
}

export const getCategories = cache(async () => {
  const saved = (await loadContent())[CATEGORIES_KEY]?.items;
  if (Array.isArray(saved) && saved.length) return saved;
  const [page, labels] = await Promise.all([getContent("productsPage"), getContent("labels")]);
  return fallbackCategories(page, labels);
});

/** Products of a hidden category are left out everywhere on the website. */
const inVisibleCategory = async (products) => {
  const hidden = new Set((await getCategories()).filter((c) => c.hidden).map((c) => c.key));
  return products.filter((p) => !hidden.has(p.group));
};

export const getProducts = cache(async () => {
  try {
    const db = publicDb();
    if (!db) throw new Error("not configured");
    const { data, error } = await db
      .from("products")
      .select("slug, name, group_key, data")
      .eq("published", true)
      .order("sort_order")
      .order("name");
    if (error) throw error;
    return inVisibleCategory(data.map(flatten));
  } catch (e) {
    console.error("products load failed:", e?.message);
    return inVisibleCategory(defaultProducts.map(flatten));
  }
});

export async function getProduct(slug) {
  return (await getProducts()).find((p) => p.slug === slug) || null;
}

export const getPages = cache(async () => {
  try {
    const db = publicDb();
    if (!db) return [];
    const { data, error } = await db
      .from("pages")
      .select("slug, title, data, show_in_nav")
      .eq("published", true)
      .order("sort_order")
      .order("title");
    if (error) throw error;
    return data;
  } catch (e) {
    console.error("pages load failed:", e?.message);
    return [];
  }
});

export async function getNavLinks() {
  const [nav, pages] = await Promise.all([getContent("navigation"), getPages()]);
  const custom = pages
    .filter((p) => p.show_in_nav)
    .map((p) => ({ label: p.title, href: `/p/${p.slug}` }));
  return [...(nav.links || []), ...custom].filter((l) => l.label && l.href);
}

export async function getSocial() {
  const nav = await getContent("navigation");
  return (nav.social || []).filter((s) => s.href);
}
