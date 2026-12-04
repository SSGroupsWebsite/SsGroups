import "server-only";
import { CATEGORIES_KEY, fallbackCategories } from "@/lib/content/categories";
import { defaultContent } from "@/lib/content/defaults";
import { adminDb } from "./supabase";

/**
 * Categories for the admin panel. Throws if the database cannot be read, so a failed
 * read is never saved back over the real list. Callers must check the admin first.
 */
export async function loadAdminCategories() {
  const { data, error } = await adminDb()
    .from("site_content")
    .select("key, data")
    .in("key", [CATEGORIES_KEY, "productsPage", "labels"]);
  if (error) throw new Error("Could not load categories");

  const rows = Object.fromEntries(data.map((r) => [r.key, r.data]));
  const saved = rows[CATEGORIES_KEY]?.items;
  if (Array.isArray(saved) && saved.length) return saved;
  return fallbackCategories(
    { ...defaultContent.productsPage, ...rows.productsPage },
    { ...defaultContent.labels, ...rows.labels },
  );
}
