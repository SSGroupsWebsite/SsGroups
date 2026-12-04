import JsonLd from "@/components/JsonLd";
import SiteShell from "@/components/SiteShell";
import { organizationSchema } from "@/lib/seo";
import { getContent, getSocial } from "@/lib/server/content";

// Pages are rebuilt at most once a minute, and immediately after a save in the admin panel.
export const revalidate = 60;

export default async function SiteLayout({ children }) {
  const [settings, social] = await Promise.all([getContent("settings"), getSocial()]);

  return (
    <>
      <JsonLd data={[organizationSchema(settings, social)]} />
      <SiteShell>{children}</SiteShell>
    </>
  );
}
