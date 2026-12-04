import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, House, Info, Mail, Settings, Ship, Truck } from "lucide-react";
import PageSections from "@/components/admin/PageSections";
import PageBanner from "@/components/admin/PageBanner";
import { bannerBtn } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/server/auth";
import { loadParts } from "@/lib/server/adminSections";
import { getAdminPage } from "@/lib/content/adminPages";

const icons = { home: House, about: Info, services: Truck, "global-trade": Ship, contact: Mail, settings: Settings };

export async function generateMetadata({ params }) {
  return { title: getAdminPage((await params).page)?.label };
}

export default async function SitePage({ params, searchParams }) {
  await requireAdmin();
  const page = getAdminPage((await params).page);
  if (!page) notFound();

  const parts = await loadParts(page.parts);
  const wanted = (await searchParams).open;

  return (
    <>
      <PageBanner
        icon={icons[page.slug]}
        // "Home Page", with the last word in gold. Site Settings is not a page.
        title={page.slug === "settings" ? "Site" : page.label}
        gold={page.slug === "settings" ? "Settings" : "Page"}
        text={page.slug === "settings" ? "Things shared by every page." : `Manage and organize all sections of your ${page.label.toLowerCase()} page.`}
      >
        <Link href={page.view} target="_blank" className={bannerBtn}>
          View on website
          <ArrowUpRight size={17} aria-hidden="true" className="text-gold-400" />
        </Link>
      </PageBanner>
      <PageSections
        key={page.slug}
        parts={parts}
        defaultOpen={parts.some((p) => p.id === wanted) ? wanted : parts[0].id}
      />
    </>
  );
}
