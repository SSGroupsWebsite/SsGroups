// Heading and background pieces shared by the Global Trade and About pages.
import { Package } from "lucide-react";
import Img from "./Img";
import { getContent } from "@/lib/server/content";

/** Outlined badge, large title with its last word in gold, and a subtitle between two lines. */
export function GoldHeading({ badge, title, subtitle, light = false, icon: BadgeIcon = Package, goldWords = 1, italic = false, flank = false, underline = false }) {
  const words = String(title || "").trim().split(" ");
  const gold = words.splice(-goldWords).join(" ");
  const line = "hidden h-0.5 w-16 from-transparent to-gold-500 sm:block";

  return (
    <div data-reveal className="text-center">
      {badge && (
        <div className="flex items-center justify-center gap-6">
          {flank && <span aria-hidden="true" className={`bg-gradient-to-r ${line}`} />}
          <p
            className={`inline-flex items-center gap-2.5 rounded-full border border-gold-500 px-6 py-2 text-base font-semibold uppercase tracking-[0.2em] ${
              light ? "bg-white text-gold-600 shadow-lg shadow-gold-600/15" : "bg-navy-950/70 text-gold-300"
            }`}
          >
            <BadgeIcon size={20} aria-hidden="true" />
            {badge}
          </p>
          {flank && <span aria-hidden="true" className={`bg-gradient-to-l ${line}`} />}
        </div>
      )}
      <h2 className="mt-5 text-[clamp(1.9rem,3.6vw,3.5rem)] font-bold leading-tight">
        {words.join(" ")}{" "}
        <span className="relative inline-block">
          <span className={`${italic ? "pr-2 italic" : ""} ${light ? "text-gold-600" : "text-gold-gradient"}`}>{gold}</span>
          {underline && (
            <svg aria-hidden="true" viewBox="0 0 200 16" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-2.5 w-full text-gold-500">
              <path d="M2 13C50 4 130 1 198 9C130 6 60 8 2 13Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          )}
        </span>
      </h2>
      {subtitle && (
        <p className={`mt-3 flex items-center justify-center gap-5 text-lg sm:text-xl ${light ? "text-slate-600" : "text-white/85"}`}>
          {!flank && <span aria-hidden="true" className={`bg-gradient-to-r ${line}`} />}
          {subtitle}
          {!flank && <span aria-hidden="true" className={`bg-gradient-to-l ${line}`} />}
        </p>
      )}
    </div>
  );
}

/** Glowing globe edge that closes a dark section. */
export async function Horizon({ className = "" }) {
  const art = await getContent("artwork");
  if (!art.globeImage) return null;

  return (
    <div aria-hidden="true" className={`relative [mask-image:linear-gradient(to_bottom,transparent,black_40%,black_65%,transparent)] ${className}`}>
      <Img src={art.globeImage} alt="" fill sizes="100vw" className="object-cover object-top" />
    </div>
  );
}

export async function DotMap() {
  const art = await getContent("artwork");
  if (!art.dotMapImage) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-2 -z-10 hidden aspect-[20/11] w-[36rem] opacity-60 mix-blend-lighten [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_70%)] md:block"
    >
      <Img src={art.dotMapImage} alt="" fill sizes="40rem" className="object-cover" />
    </div>
  );
}
