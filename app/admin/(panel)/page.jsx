import DashboardView from "@/components/admin/DashboardView";
import { requireAdmin } from "@/lib/server/auth";
import { adminDb } from "@/lib/server/supabase";
import { countUnreadEnquiries } from "@/lib/server/enquiries";
import { adminPages, productPageParts } from "@/lib/content/adminPages";

export const metadata = { title: "Dashboard" };

/** Section count and a short, readable list of section names for a page card. */
function describe(parts) {
  // The "show/hide and order" tab is a setting, so it is not counted as a page section.
  const real = parts.filter((p) => p.key !== "pageLayout");
  const names = real
    .map((p) => p.title.replace(/^Products page: /, ""))
    // Nearly every page has this one, so it says nothing about the page.
    .filter((t) => t !== "Google search (SEO)")
    .map((t) => t.charAt(0).toUpperCase() + t.slice(1));
  const shown = names.slice(0, 4).join(", ");
  return { count: real.length, summary: names.length > 4 ? `${shown} and more.` : `${shown}.` };
}

export default async function Dashboard() {
  const user = await requireAdmin();
  const db = adminDb();
  const count = async (table) => {
    const { count: n, error } = await db.from(table).select("id", { count: "exact", head: true });
    return error ? "-" : n;
  };
  const [unread, products, pages, recent] = await Promise.all([
    countUnreadEnquiries(),
    count("products"),
    count("pages"),
    db.from("enquiries").select("id, name, product, message, is_read, created_at").order("created_at", { ascending: false }).limit(5),
  ]);

  const stats = [
    { id: "enquiries", label: "New enquiries", value: unread, href: "/admin/enquiries" },
    { id: "products", label: "Products", value: products, href: "/admin/products" },
    { id: "pages", label: "Custom pages", value: pages, href: "/admin/pages" },
  ];

  const sitePages = [
    ...adminPages.map((p) => ({ id: p.slug, href: `/admin/site/${p.slug}`, label: p.label, ...describe(p.parts) })),
    { id: "products", href: "/admin/products?tab=text", label: "Products page", ...describe(productPageParts) },
  ];

  return <DashboardView email={user.email} stats={stats} sitePages={sitePages} recent={recent.data || []} />;
}
