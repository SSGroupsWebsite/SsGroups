import Img from "./Img";
import { Icon } from "@/lib/icons";
import Link from "next/link";
import { getContent } from "@/lib/server/content";

const base =
  "group relative block overflow-hidden rounded-3xl border shadow-xl transition hover:-translate-y-1";

/**
 * variant "label"   - image with a white name bar (frozen food)
 * variant "overlay" - image with dark gradient and name on top (commodities)
 * variant "detail"  - image on top, name, tagline and link text below
 */
export default async function ProductCard({ product, variant = "label", sizes }) {
  const l = await getContent("labels");
  const { slug, name, image, icon, tagline } = product;
  const href = `/products/${slug}`;
  const imgProps = {
    src: image,
    alt: name,
    fill: true,
    sizes: sizes || "(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw",
    // Cards are square and photos are shown whole, never cropped or zoomed.
    className: "object-contain",
  };

  if (variant === "detail") {
    return (
      <Link
        href={href}
        className={`${base} flex flex-col border-white/15 bg-navy-900 shadow-black/40`}
      >
        <span className="relative block aspect-square overflow-hidden">
          <Img {...imgProps} />
        </span>
        <span className="flex flex-1 flex-col p-7">
          <span className="flex items-center gap-3 text-2xl font-bold">
            <Icon name={icon} className="shrink-0 text-gold-400" size={30} strokeWidth={1.8} />
            {name}
          </span>
          <span className="mt-3 flex-1 text-lg leading-relaxed text-white/75">{tagline}</span>
          <span className="mt-6 text-lg font-semibold text-gold-400 underline-offset-4 group-hover:underline">
            {l.viewDetails}
          </span>
        </span>
      </Link>
    );
  }

  if (variant === "overlay") {
    return (
      <Link
        href={href}
        className="group relative block aspect-square overflow-hidden rounded-2xl border border-white/50 bg-navy-800 shadow-[0_10px_30px_rgba(0,0,0,0.55),0_0_18px_rgba(120,160,255,0.18)] transition hover:-translate-y-1 hover:border-gold-300"
      >
        {/* Blurred copy behind, so a photo that is not square leaves no empty bands */}
        <Img {...imgProps} alt="" aria-hidden="true" className="scale-125 object-cover blur-md" />
        <Img {...imgProps} />
        <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
        <span className="absolute inset-x-0 bottom-0 flex items-center gap-2 px-3 py-3 text-sm font-semibold leading-tight text-white sm:gap-3 sm:px-4 sm:py-4 sm:text-lg">
          <Icon name={icon} className="h-6 w-6 shrink-0 text-gold-400 sm:h-8 sm:w-8" size={32} strokeWidth={1.8} />
          {name}
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-2xl border-2 border-white/90 bg-white p-1.5 shadow-xl shadow-black/40 transition hover:-translate-y-1 hover:border-gold-400"
    >
      <span className="relative block aspect-square overflow-hidden rounded-xl">
        <Img {...imgProps} />
      </span>
      <span className="flex items-center justify-center gap-2 px-1.5 py-2.5 text-center text-sm font-semibold leading-tight text-navy-900 sm:justify-start sm:gap-3 sm:px-3 sm:py-3 sm:text-left sm:text-lg">
        <Icon name={icon} className="h-5 w-5 shrink-0 text-gold-600 sm:h-[26px] sm:w-[26px]" size={26} strokeWidth={1.8} />
        {name}
      </span>
    </Link>
  );
}
