// Previews shown on top of the Company and contact cards. They follow what is being typed.
import { Mail, MapPin, MessageCircle, Phone, TriangleAlert } from "lucide-react";
import { smallBtn, thumb } from "./ui";
import { telHref, waHref } from "@/lib/format";

const label = "mb-2 text-xs font-bold uppercase tracking-wider text-slate-400";

function BrandPreview({ data }) {
  return (
    <div className="mb-4">
      <p className={label}>How the header looks</p>
      <div aria-hidden="true" className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-b-2 border-gold-500 bg-navy-950 px-4 py-3 text-white">
        <span className="flex min-w-0 items-center gap-3">
          {data.logo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={thumb(data.logo, 160)} alt="" className="h-11 w-auto shrink-0" />
          )}
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-lg font-bold tracking-wide">
              {data.nameStart} {data.nameEnd}
            </span>
            <span className="block truncate text-sm font-medium tracking-[0.18em] text-white/70">{data.tagline}</span>
          </span>
        </span>
        <span className="rounded-full bg-gold-gradient px-4 py-1.5 text-sm font-semibold text-navy-950">{data.quoteLabel}</span>
      </div>
    </div>
  );
}

function ContactTests({ data }) {
  const digits = String(data.whatsapp || "").replace(/\D/g, "");
  const links = [
    data.phone && ["Call", Phone, telHref(data.phone)],
    digits && ["WhatsApp", MessageCircle, waHref(digits)],
    data.emails?.[0] && ["Email", Mail, `mailto:${data.emails[0]}`],
    data.mapQuery && ["Map", MapPin, `https://www.google.com/maps?q=${encodeURIComponent(data.mapQuery)}`],
  ].filter(Boolean);

  return (
    <div className="mb-4">
      <p className={label}>Check that they work</p>
      <div className="flex flex-wrap gap-2">
        {links.map(([name, Icon, href]) => (
          <a key={name} href={href} target="_blank" rel="noopener noreferrer" className={smallBtn}>
            <Icon size={15} aria-hidden="true" className="text-gold-600" /> Test {name}
          </a>
        ))}
      </div>
      {digits.length > 0 && digits.length < 11 && (
        <p role="alert" className="mt-2 flex items-center gap-2 text-sm font-medium text-amber-700">
          <TriangleAlert size={16} aria-hidden="true" className="shrink-0" />
          The WhatsApp number looks short. Include the country code, for example 91 for India.
        </p>
      )}
    </div>
  );
}

/** "23 characters", in amber once Google would likely cut the text off. */
function Length({ text = "", max }) {
  return (
    <span className={text.length > max ? "font-semibold text-amber-700" : "text-slate-500"}>
      {text.length} of about {max}
    </span>
  );
}

function SearchPreview({ data }) {
  return (
    <div className="mb-4">
      <p className={label}>How Google may show it</p>
      <div className="max-w-2xl rounded-xl border border-slate-200 bg-white p-3.5">
        <p className="truncate text-xl font-medium text-blue-800">{data.seoTitle || data.companyName}</p>
        <p className="mt-0.5 line-clamp-2 text-base text-slate-600">{data.seoDescription}</p>
      </div>
      <p className="mt-1.5 flex flex-wrap gap-x-5 text-sm">
        <span>
          Title: <Length text={data.seoTitle} max={60} />
        </span>
        <span>
          Description: <Length text={data.seoDescription} max={160} />
        </span>
      </p>
    </div>
  );
}

/** Keyed by the card names in lib/content/schema.js. */
export const cardPreviews = {
  "Brand and logo": BrandPreview,
  "Contact details": ContactTests,
  "Google search and sharing": SearchPreview,
};
