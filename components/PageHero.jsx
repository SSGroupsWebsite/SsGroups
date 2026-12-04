import Img from "./Img";
import { bannerSrc } from "@/lib/format";
import Link from "next/link";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  crumbs = [],
  position = "center",
}) {
  return (
    <section className="relative isolate overflow-hidden pb-24 pt-44 lg:pb-32 lg:pt-56">
      <Img
        src={bannerSrc(image)}
        unoptimized
        aria-hidden="true"
        fill
        priority
        className="-z-20 object-cover"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/40" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-navy-950 to-transparent" />

      <div className="hero-in container-x">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="text-lg text-white/70">
            <ol className="flex flex-wrap items-center gap-3">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-3">
                  {c.href ? (
                    <Link href={c.href} className="hover:text-gold-400">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-gold-400" aria-current="page">
                      {c.label}
                    </span>
                  )}
                  {i < crumbs.length - 1 && <span aria-hidden="true">/</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {eyebrow && (
          <p className="mt-8 text-lg font-semibold uppercase tracking-[0.3em] text-gold-400">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-4 max-w-4xl text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-white/85 sm:text-2xl">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
