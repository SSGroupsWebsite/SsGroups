import "server-only";

/**
 * Moves one product to a position (1 = first) and numbers all products 1, 2, 3...
 * Returns the position it ended up at. Callers must check the admin first.
 */
export async function placeProduct(db, id, position) {
  // The same ordering the website uses.
  const { data, error } = await db.from("products").select("id, sort_order").order("sort_order").order("name");
  if (error) throw error;
  const target = data.find((p) => p.id === id);
  if (!target) throw new Error("product not found");

  const list = data.filter((p) => p.id !== id);
  const at = Math.min(Math.max(position, 1), list.length + 1);
  list.splice(at - 1, 0, target);

  const changed = list.map((p, i) => ({ ...p, next: i + 1 })).filter((p) => p.sort_order !== p.next);
  const results = await Promise.all(changed.map((p) => db.from("products").update({ sort_order: p.next }).eq("id", p.id)));
  const failed = results.find((r) => r.error);
  if (failed) throw failed.error;
  return at;
}
