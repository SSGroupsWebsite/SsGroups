import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollReveal from "./ScrollReveal";
import { getContent, getNavLinks, getSocial } from "@/lib/server/content";
import { themeCss } from "@/lib/content/theme";

/** Header, page body and footer of the public website. */
export default async function SiteShell({ children }) {
  const [settings, links, social, labels, theme] = await Promise.all([
    getContent("settings"),
    getNavLinks(),
    getSocial(),
    getContent("labels"),
    getContent("theme"),
  ]);
  // Only strictly checked hex colours get into this text.
  const css = themeCss(theme);

  return (
    <div className="site-scale">
      {css && <style>{css}</style>}
      <Navbar settings={settings} links={links} social={social} quoteHref={labels.quoteHref || "/contact"} />
      <main>{children}</main>
      <Footer />
      <ScrollReveal />
    </div>
  );
}
