import "server-only";
import { adminDb } from "./supabase";

// Enquiry helpers for the admin panel. Callers must check the admin first.

/** Number shown on the sidebar badge and the dashboard. 0 if it cannot be read. */
export async function countUnreadEnquiries() {
  try {
    const { count, error } = await adminDb().from("enquiries").select("id", { count: "exact", head: true }).eq("is_read", false);
    if (error) throw error;
    return count || 0;
  } catch (e) {
    console.error("unread count failed:", e?.message);
    return 0;
  }
}

// Filters shared by the admin enquiries page and its CSV export.

const SHOW = ["new", "today", "week"];
const SEARCHED = ["name", "email", "phone", "company", "country", "product", "message"];

export const cleanShow = (value) => (SHOW.includes(value) ? value : "");

/**
 * The search text goes into a PostgREST filter string, so only letters, digits and a few
 * harmless marks are kept. Quotes, commas, brackets and backslashes cannot get through.
 */
export const cleanSearch = (value) =>
  String(typeof value === "string" ? value : "")
    .replace(/[^\p{L}\p{M}\p{N}@._+\- ]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 60);

/** Start of the day in India, daysAgo days back. */
export function dayStart(daysAgo = 0) {
  const india = new Date(Date.now() + 5.5 * 3600e3 - daysAgo * 24 * 3600e3);
  return `${india.toISOString().slice(0, 10)}T00:00:00+05:30`;
}

/** show and q must already be cleaned. */
export function filterEnquiries(query, { show, q }) {
  if (show === "new") query = query.eq("is_read", false);
  if (show === "today") query = query.gte("created_at", dayStart());
  if (show === "week") query = query.gte("created_at", dayStart(6));
  if (q) query = query.or(SEARCHED.map((column) => `${column}.ilike."%${q}%"`).join(","));
  return query;
}
