import Link from "next/link";
import { Files, Plus } from "lucide-react";
import PageBanner from "@/components/admin/PageBanner";
import { card, primaryBtn, thumb } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/server/auth";
import { adminDb } from "@/lib/server/supabase";

export const metadata = { title: "Custom pages" };

export default async function PagesAdmin() {
  await requireAdmin();
  const { data, error } = await adminDb()
    .from("pages")
    .select("id, slug, title, published, show_in_nav, data")
    .order("sort_order")
    .order("title");
  if (error) throw new Error("Could not load pages");

  return (
    <>
      <PageBanner icon={Files} title="Custom" gold="Pages" text="Create new pages such as Certificates, Gallery or Careers.">
        <Link href="/admin/pages/new" className={primaryBtn}>
          <Plus size={18} /> Add page
        </Link>
      </PageBanner>

      {data.length === 0 ? (
        <div className={`${card} flex flex-col items-center gap-3 py-16 text-center`}>
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-slate-100 text-slate-400">
            <Files size={30} />
          </span>
          <p className="text-xl font-bold text-navy-900">No custom pages yet</p>
          <p className="max-w-sm text-slate-500">Add a page with your own title, banner, text and images.</p>
          <Link href="/admin/pages/new" className={primaryBtn}>
            <Plus size={18} /> Add your first page
          </Link>
        </div>
      ) : (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(17rem,1fr))] gap-4">
          {data.map((p) => (
            <li key={p.id}>
              <Link href={`/admin/pages/${p.id}`} className="block overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-[0_6px_20px_rgba(15,40,90,0.08)] transition hover:-translate-y-0.5 hover:border-gold-500 hover:shadow-lg">
                <span className="block aspect-[16/7] bg-gradient-to-br from-navy-950 to-navy-700">
                  {p.data.heroImage && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={thumb(p.data.heroImage, 600)} alt="" loading="lazy" className="h-full w-full object-cover" />
                  )}
                </span>
                <span className="block px-4 py-3">
                  <span className="block truncate text-lg font-bold text-navy-900">{p.title}</span>
                  <span className="block truncate text-sm text-slate-400">/p/{p.slug}</span>
                  <span className="mt-2 flex flex-wrap gap-2">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${p.published ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"}`}>
                      {p.published ? "Visible" : "Hidden"}
                    </span>
                    {p.show_in_nav && <span className="rounded-full bg-navy-900 px-2.5 py-0.5 text-xs font-bold text-white">In menu</span>}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
