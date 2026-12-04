import Link from "next/link";
import { Files } from "lucide-react";
import { notFound } from "next/navigation";
import Editor from "@/components/admin/Editor";
import PageBanner from "@/components/admin/PageBanner";
import { bannerBtn } from "@/components/admin/ui";
import { deletePage, savePage } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/server/auth";
import { adminDb } from "@/lib/server/supabase";
import { pageFields } from "@/lib/content/schema";

export const metadata = { title: "Edit page" };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const blank = {
  title: "",
  slug: "",
  published: true,
  show_in_nav: false,
  sort_order: 100,
  eyebrow: "",
  subtitle: "",
  heroImage: "",
  blocks: [],
};

export default async function PageEditor({ params }) {
  await requireAdmin();
  const { id } = await params;
  const isNew = id === "new";
  let initial = blank;

  if (!isNew) {
    if (!UUID.test(id)) notFound();
    const { data: row, error } = await adminDb().from("pages").select("*").eq("id", id).maybeSingle();
    if (error) throw new Error("Could not load the page");
    if (!row) notFound();
    const { title, slug, published, show_in_nav, sort_order, data } = row;
    initial = { ...blank, ...data, title, slug, published, show_in_nav, sort_order };
  }

  return (
    <>
      <PageBanner icon={Files} title={isNew ? "New" : "Edit"} gold="Page" text={isNew ? "Fill in the details, then press Save Changes." : initial.title}>
        <Link href="/admin/pages" className={bannerBtn}>
          All pages
        </Link>
      </PageBanner>
      <Editor
        key={id}
        fields={pageFields}
        initial={initial}
        action={savePage.bind(null, isNew ? null : id)}
        deleteAction={isNew ? undefined : deletePage.bind(null, id)}
        createBase={isNew ? "/admin/pages" : undefined}
        viewHref="/p/{slug}"
      />
    </>
  );
}
