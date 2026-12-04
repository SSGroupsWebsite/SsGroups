import { notFound } from "next/navigation";
import Editor from "@/components/admin/Editor";
import PageBanner from "@/components/admin/PageBanner";
import { bannerBtn } from "@/components/admin/ui";
import Link from "next/link";
import { Package } from "lucide-react";
import { deleteProduct, saveProduct } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/server/auth";
import { adminDb } from "@/lib/server/supabase";
import { productFieldsFor } from "@/lib/content/schema";
import { loadAdminCategories } from "@/lib/server/categories";

export const metadata = { title: "Edit product" };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const blank = {
  name: "",
  slug: "",
  group_key: "frozen",
  published: true,
  show_home: false,
  sort_order: 100,
  icon: "Package",
  image: "",
  gallery: [],
  tagline: "",
  overview: [],
  features: [],
  specs: [],
  handling: "",
  documents: [],
};

export default async function ProductEditor({ params }) {
  await requireAdmin();
  const { id } = await params;
  const isNew = id === "new";
  const categories = await loadAdminCategories();
  let initial = { ...blank, group_key: categories[0].key };
  if (isNew) {
    const { count } = await adminDb().from("products").select("id", { count: "exact", head: true });
    initial.sort_order = (count || 0) + 1;
  }

  if (!isNew) {
    if (!UUID.test(id)) notFound();
    const { data: row, error } = await adminDb().from("products").select("*").eq("id", id).maybeSingle();
    if (error) throw new Error("Could not load the product");
    if (!row) notFound();
    const { name, slug, group_key, published, sort_order, data } = row;
    initial = { ...blank, ...data, name, slug, group_key, published, sort_order };
  }

  return (
    <>
      <PageBanner icon={Package} title={isNew ? "New" : "Edit"} gold="Product" text={isNew ? "Fill in the details, then press Save Changes." : initial.name}>
        <Link href="/admin/products" className={bannerBtn}>
          All products
        </Link>
      </PageBanner>
      <Editor
        key={id}
        fields={productFieldsFor(categories)}
        initial={initial}
        action={saveProduct.bind(null, isNew ? null : id)}
        deleteAction={isNew ? undefined : deleteProduct.bind(null, id)}
        createBase={isNew ? "/admin/products" : undefined}
        viewHref="/products/{slug}"
        layout="product"
      />
    </>
  );
}
