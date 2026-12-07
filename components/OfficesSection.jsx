import { MapPin } from "lucide-react";
import GoldWave from "./GoldWave";
import OfficeCards from "./OfficeCards";
import { DotMap, GoldHeading, Horizon } from "./GoldHeading";
import { getContent } from "@/lib/server/content";

/**
 * Office cards for every country, under the heading set on the About page.
 * topColor - when the section above is light, a gold curve joins the two.
 */
export default async function OfficesSection({ topColor }) {
  const [c, offices] = await Promise.all([getContent("aboutPage"), getContent("offices")]);
  const curve = topColor && topColor !== "var(--color-navy-950)";

  return (
    <section className={`relative isolate overflow-hidden bg-navy-950 ${curve ? "pt-24 lg:pt-36" : "pt-16 lg:pt-20"}`}>
      {curve && <GoldWave variant="b" fill={topColor} fillSide="above" height="h-14 lg:h-24" className="-top-px" />}
      <DotMap />
      <div className="container-x">
        <GoldHeading badge={c.officesBadge} title={c.officesTitle} subtitle={c.officesSubtitle} icon={MapPin} goldWords={2} italic underline flank />
        <OfficeCards items={offices.items} pictured />
      </div>
      <Horizon className="mt-6 h-28 md:h-44" />
    </section>
  );
}
