"use server";
// Server actions are public endpoints: every one that reads or changes data checks the admin itself.
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/server/auth";
import { adminDb, sessionClient } from "@/lib/server/supabase";
import { SESSION_ONLY } from "@/lib/server/sessionCookies";
import { getSection, pageFields, productFieldsFor } from "@/lib/content/schema";
import { CATEGORIES_KEY, categoryList, RESERVED_KEYS } from "@/lib/content/categories";
import { loadAdminCategories } from "@/lib/server/categories";
import { placeProduct } from "@/lib/server/productOrder";
import { sanitize, slugify } from "@/lib/content/sanitize";
import { defaultContent } from "@/lib/content/defaults";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const fail = (message) => ({ ok: false, message });
const SIGNED_OUT = "Your session has ended. Sign in again in a new tab, then press Save.";
const SAVED = "Saved. The website is updated.";

export async function login(_previous, formData) {
  const email = String(formData.get("email") || "").trim().slice(0, 200);
  const password = String(formData.get("password") || "").slice(0, 200);
  if (!email || !password) return { message: "Enter your email and password.", email };

  const wrong = { message: "Wrong email or password, or this account is not an admin.", email };
  try {
    // Set before signing in, so the sign-in cookies end when the browser closes.
    const store = await cookies();
    store.set(SESSION_ONLY, "1", { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/" });

    const supabase = await sessionClient();
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      return error.status === 429 ? { message: "Too many attempts. Wait a minute and try again.", email } : wrong;
    }
    const { data: row } = await adminDb().from("admins").select("user_id").eq("user_id", data.user.id).maybeSingle();
    if (!row) {
      await supabase.auth.signOut();
      return wrong;
    }
  } catch (e) {
    console.error("login failed:", e?.message);
    return { message: "Could not sign in. Check the connection and try again.", email };
  }
  redirect("/admin");
}

export async function logout() {
  try {
    const supabase = await sessionClient();
    await supabase.auth.signOut();
  } catch (e) {
    console.error("logout failed:", e?.message);
  }
  redirect("/admin/login");
}

/** names limits the save to those fields; the other fields of the section are kept. */
export async function saveSection(key, names, input) {
  if (!(await getAdmin())) return fail(SIGNED_OUT);
  const section = getSection(String(key));
  if (!section) return fail("Unknown section.");
  const fields = Array.isArray(names) ? section.fields.filter((f) => names.includes(f.name)) : section.fields;
  if (!fields.length) return fail("Unknown section.");

  try {
    const db = adminDb();
    const current = await db.from("site_content").select("data").eq("key", section.key).maybeSingle();
    if (current.error) throw current.error;

    const data = sanitize(fields, input);
    const merged = { ...defaultContent[section.key], ...current.data?.data, ...data };
    const { error } = await db.from("site_content").upsert({ key: section.key, data: merged });
    if (error) throw error;
    revalidatePath("/", "layout");
    return { ok: true, message: SAVED, data };
  } catch (e) {
    console.error("section save failed:", e?.message);
    return fail("Could not save. Please try again.");
  }
}

async function saveRow(table, id, row) {
  const db = adminDb();
  const query = id ? db.from(table).update(row).eq("id", id) : db.from(table).insert(row);
  const { data, error } = await query.select("id").single();
  if (error) {
    if (error.code === "23505") return fail("That URL name is already used. Choose another one.");
    // The old database rule allows only the two original categories.
    if (error.code === "23514" && table === "products") return fail("This category needs the database update first (npm run db:migrate).");
    throw error;
  }
  revalidatePath("/", "layout");
  return { ok: true, message: SAVED, id: data.id };
}

export async function saveProduct(id, input) {
  if (!(await getAdmin())) return fail(SIGNED_OUT);
  if (id !== null && !UUID.test(String(id))) return fail("Unknown product.");

  try {
    const categories = await loadAdminCategories();
    if (!categories.some((c) => c.key === input?.group_key)) return fail("Choose a category.");
    const clean = sanitize(productFieldsFor(categories), input);
    if (!clean.name) return fail("Product name is required.");
    const slug = slugify(clean.slug || clean.name);
    if (!slug) return fail("Enter a URL name using English letters or numbers.");

    const { name, group_key, published, sort_order, slug: _unused, ...data } = clean;
    const result = await saveRow("products", id, { slug, name, group_key, published, sort_order, data });
    if (!result.ok) return result;
    const position = await placeProduct(adminDb(), result.id, sort_order);
    revalidatePath("/", "layout");
    return { ...result, data: { ...clean, slug, sort_order: position } };
  } catch (e) {
    console.error("product save failed:", e?.message);
    return fail("Could not save. Please try again.");
  }
}

export async function setProductPublished(id, published) {
  if (!(await getAdmin())) return fail(SIGNED_OUT);
  if (!UUID.test(String(id))) return fail("Unknown product.");
  try {
    const { error } = await adminDb().from("products").update({ published: published === true }).eq("id", id);
    if (error) throw error;
    revalidatePath("/", "layout");
    return { ok: true };
  } catch (e) {
    console.error("product visibility failed:", e?.message);
    return fail("Could not update. Please try again.");
  }
}

export async function setProductHome(id, show) {
  if (!(await getAdmin())) return fail(SIGNED_OUT);
  if (!UUID.test(String(id))) return fail("Unknown product.");
  try {
    const db = adminDb();
    const { data: row, error } = await db.from("products").select("data").eq("id", id).maybeSingle();
    if (error) throw error;
    if (!row) return fail("Unknown product.");
    const { error: failed } = await db.from("products").update({ data: { ...row.data, show_home: show === true } }).eq("id", id);
    if (failed) throw failed;
    revalidatePath("/", "layout");
    return { ok: true };
  } catch (e) {
    console.error("product home switch failed:", e?.message);
    return fail("Could not update. Please try again.");
  }
}

/** order is the new position, 1 = first. The other products shift to make room. */
export async function setProductOrder(id, order) {
  if (!(await getAdmin())) return fail(SIGNED_OUT);
  if (!UUID.test(String(id))) return fail("Unknown product.");
  if (!Number.isInteger(order) || Math.abs(order) > 1000000) return fail("Enter a whole number.");
  try {
    await placeProduct(adminDb(), id, order);
    revalidatePath("/", "layout");
    return { ok: true };
  } catch (e) {
    console.error("product order failed:", e?.message);
    return fail("Could not update. Please try again.");
  }
}

/** The copy starts hidden, so it does not appear on the website before it is edited. */
export async function duplicateProduct(id) {
  if (!(await getAdmin())) return fail(SIGNED_OUT);
  if (!UUID.test(String(id))) return fail("Unknown product.");
  try {
    const db = adminDb();
    const { data: source, error } = await db.from("products").select("slug, name, group_key, sort_order, data").eq("id", id).maybeSingle();
    if (error) throw error;
    if (!source) return fail("Unknown product.");

    const base = `${source.slug.slice(0, 70).replace(/-+$/, "")}-copy`;
    for (let n = 1; n <= 20; n += 1) {
      const row = { ...source, data: { ...source.data, show_home: false }, name: `${source.name} (copy)`, slug: n === 1 ? base : `${base}-${n}`, published: false };
      const { error: failed } = await db.from("products").insert(row);
      if (!failed) {
        revalidatePath("/", "layout");
        return { ok: true };
      }
      // 23505: this URL name is taken, try the next one.
      if (failed.code !== "23505") throw failed;
    }
    return fail("Too many copies of this product already exist.");
  } catch (e) {
    console.error("product copy failed:", e?.message);
    return fail("Could not copy. Please try again.");
  }
}

export async function saveCategories(input) {
  if (!(await getAdmin())) return fail(SIGNED_OUT);

  try {
    const raw = Array.isArray(input?.items) ? input.items : [];
    const { items } = sanitize([categoryList], { items: raw.map((item) => ({ ...item, icon: item?.icon || "Package" })) });
    if (!items.length) return fail("Keep at least one category.");
    if (items.some((c) => !c.name)) return fail("Every category needs a name.");

    // Only keys that already exist are trusted; new categories get one made from the name.
    const current = await loadAdminCategories();
    const known = new Set(current.map((c) => c.key));
    const used = new Set();
    const kept = items.map((c) => {
      const keep = known.has(c.key) && !used.has(c.key);
      if (keep) used.add(c.key);
      return keep ? c : { ...c, key: "" };
    });
    for (const c of kept.filter((item) => !item.key)) {
      const base = slugify(c.name).slice(0, 60).replace(/-+$/, "");
      if (!base) return fail("Category names need English letters or numbers.");
      let key = base;
      for (let n = 2; used.has(key) || known.has(key) || RESERVED_KEYS.includes(key); n += 1) key = `${base}-${n}`;
      c.key = key;
      used.add(key);
    }

    const db = adminDb();
    // A category that still holds products cannot be removed.
    for (const old of current.filter((c) => !used.has(c.key))) {
      const { count, error } = await db.from("products").select("id", { count: "exact", head: true }).eq("group_key", old.key);
      if (error) throw error;
      if (count) return fail(`"${old.name}" still has ${count} product(s). Move them to another category first.`);
    }

    const { error } = await db.from("site_content").upsert({ key: CATEGORIES_KEY, data: { items: kept } });
    if (error) throw error;
    revalidatePath("/", "layout");
    return { ok: true, message: SAVED, data: { items: kept } };
  } catch (e) {
    console.error("category save failed:", e?.message);
    return fail("Could not save. Please try again.");
  }
}

export async function savePage(id, input) {
  if (!(await getAdmin())) return fail(SIGNED_OUT);
  if (id !== null && !UUID.test(String(id))) return fail("Unknown page.");

  try {
    const clean = sanitize(pageFields, input);
    if (!clean.title) return fail("Page title is required.");
    const slug = slugify(clean.slug || clean.title);
    if (!slug) return fail("Enter a URL name using English letters or numbers.");

    const { title, published, show_in_nav, sort_order, slug: _unused, ...data } = clean;
    const result = await saveRow("pages", id, { slug, title, published, show_in_nav, sort_order, data });
    return result.ok ? { ...result, data: { ...clean, slug } } : result;
  } catch (e) {
    console.error("page save failed:", e?.message);
    return fail("Could not save. Please try again.");
  }
}

async function removeRow(table, id) {
  if (!(await getAdmin())) return fail(SIGNED_OUT);
  if (!UUID.test(String(id))) return fail("Unknown item.");
  try {
    const { error } = await adminDb().from(table).delete().eq("id", id);
    if (error) throw error;
    revalidatePath("/", "layout");
    return { ok: true };
  } catch (e) {
    console.error("delete failed:", e?.message);
    return fail("Could not delete. Please try again.");
  }
}

export async function setEnquiryRead(id, read) {
  if (!(await getAdmin())) return fail(SIGNED_OUT);
  if (!UUID.test(String(id))) return fail("Unknown enquiry.");
  try {
    const { error } = await adminDb().from("enquiries").update({ is_read: read === true }).eq("id", id);
    if (error) throw error;
    revalidatePath("/admin", "layout");
    return { ok: true };
  } catch (e) {
    console.error("enquiry update failed:", e?.message);
    return fail("Could not update. Please try again.");
  }
}

export async function markAllEnquiriesRead() {
  if (!(await getAdmin())) return fail(SIGNED_OUT);
  try {
    const { error } = await adminDb().from("enquiries").update({ is_read: true }).eq("is_read", false);
    if (error) throw error;
    revalidatePath("/admin", "layout");
    return { ok: true };
  } catch (e) {
    console.error("enquiry update failed:", e?.message);
    return fail("Could not update. Please try again.");
  }
}

export async function deleteEnquiry(id) {
  if (!(await getAdmin())) return fail(SIGNED_OUT);
  if (!UUID.test(String(id))) return fail("Unknown enquiry.");
  try {
    const { error } = await adminDb().from("enquiries").delete().eq("id", id);
    if (error) throw error;
    revalidatePath("/admin", "layout");
    return { ok: true };
  } catch (e) {
    console.error("enquiry delete failed:", e?.message);
    return fail("Could not delete. Please try again.");
  }
}

// On success the server redirects to the list; only failures are returned.
export async function deleteProduct(id) {
  const result = await removeRow("products", id);
  if (!result.ok) return result;
  redirect("/admin/products");
}

export async function deletePage(id) {
  const result = await removeRow("pages", id);
  if (!result.ok) return result;
  redirect("/admin/pages");
}
