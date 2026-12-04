import Link from "next/link";
import { Package, Plus } from "lucide-react";
import Editor from "@/components/admin/Editor";
import PageSections from "@/components/admin/PageSections";
import PageBanner from "@/components/admin/PageBanner";
import ProductList from "@/components/admin/ProductList";
import { primaryBtn } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/server/auth";
import { adminDb } from "@/lib/server/supabase";
import { loadParts } from "@/lib/server/adminSections";
import { productPageParts } from "@/lib/content/adminPages";
import { categoryList } from "@/lib/content/categories";
import { loadAdminCategories } from "@/lib/server/categories";
import { saveCategories } from "@/app/admin/actions";

export const metadata = { title: "Products" };

const tab = (on) =>
  `rounded-lg px-4 py-2 text-base font-semibold transition ${on ? "bg-gold-gradient text-navy-950 shadow" : "text-white hover:bg-white/15"}`;

async function Products() {
  const categories = await loadAdminCategories();
  const { data, error } = await adminDb()
    .from("products")
    .select("id, slug, name, group_key, published, sort_order, data")
    .order("sort_order")
    .order("name");
  if (error) throw new Error("Could not load products");

  // Only what the list shows is sent to the browser.
  const products = data.map(({ data: details, ...p }) => ({
    ...p,
    image: details?.image || "",
    show_home: details?.show_home === true,
    missing: [
      !details?.image && "Photo",
      !details?.tagline && "Short line",
      !details?.overview?.length && "Overview",
      !details?.specs?.length && "Specifications",
    ].filter(Boolean),
  }));

  return <ProductList products={products} categories={categories.map(({ key, name, icon }) => ({ key, name, icon }))} />;
}

export default async function ProductsAdmin({ searchParams }) {
  await requireAdmin();
  const current = (await searchParams).tab;
  const textTab = current === "text";
  const categoryTab = current === "categories";

  return (
    <>
      <PageBanner icon={Package} title="Your" gold="Products" text="Your product list, and the headings of the product pages.">
        <div className="flex gap-1 rounded-xl border border-white/20 bg-navy-950/60 p-1">
          <Link href="/admin/products" className={tab(!textTab && !categoryTab)}>
            Product list
          </Link>
          <Link href="/admin/products?tab=categories" className={tab(categoryTab)}>
            Categories
          </Link>
          <Link href="/admin/products?tab=text" className={tab(textTab)}>
            Page text
          </Link>
        </div>
        <Link href="/admin/products/new" className={primaryBtn}>
          <Plus size={18} /> Add product
        </Link>
      </PageBanner>

      {textTab ? (
        <PageSections parts={await loadParts(productPageParts)} viewHref="/products" />
      ) : categoryTab ? (
        <>
          <p className="mb-3 text-base text-slate-500">Add, rename or reorder your categories, then press Save Changes. A category appears on the website once it has a visible product.</p>
          <Editor key="categories" fields={[categoryList]} initial={{ items: await loadAdminCategories() }} action={saveCategories} viewHref="/products" />
        </>
      ) : (
        <Products />
      )}
    </>
  );
}
