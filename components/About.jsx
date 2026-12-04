import Img from "./Img";
import Link from "next/link";
import { Icon } from "@/lib/icons";
import { getContent } from "@/lib/server/content";

export default async function About() {
  const c = await getContent("about");

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-r from-navy-950 via-navy-900 to-navy-800"
    >
      <div className="grid lg:min-h-[34rem] lg:grid-cols-2">
        {/* Image with a gold diagonal edge, bleeding to the left edge of the screen */}
        <div data-reveal="left" className="relative h-72 sm:h-96 lg:h-auto">
          <div className="absolute inset-0 hidden bg-gold-gradient lg:block lg:[clip-path:polygon(0_0,100%_0,84%_100%,0_100%)]" />
          <div className="absolute inset-0 lg:[clip-path:polygon(0_0,97.5%_0,81.5%_100%,0_100%)]">
            <Img
              src={c.image}
              alt={`${c.highlight} ${c.title}`}
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex items-center px-5 py-16 sm:px-10 lg:py-20 lg:pl-6 lg:pr-[calc(max(0px,(100vw-94rem)/2)+var(--gutter))]">
          <div data-reveal-stagger="right" className="w-full max-w-3xl">
            <p className="text-base font-semibold uppercase tracking-[0.3em] text-gold-400">
              {c.eyebrow}
            </p>
            <h2 className="mt-3 text-4xl font-bold leading-tight lg:text-5xl">
              <span className="text-gold-gradient">{c.highlight}</span> {c.title}
            </h2>
            <p className="mt-5 text-xl leading-relaxed text-white/85">
              {c.text}
            </p>

            <ul className="mt-9 grid grid-cols-2 gap-5 sm:grid-cols-4">
              {(c.points || []).map(({ icon, label }, i) => (
                <li key={`${label}-${i}`} className="flex items-center gap-2.5 text-base font-medium leading-snug">
                  <Icon name={icon} className="shrink-0 text-gold-400" size={30} strokeWidth={1.6} />
                  {label}
                </li>
              ))}
            </ul>

            {c.buttonLabel && (
            <Link
              href={c.buttonHref || "/about"}
              className="mt-10 inline-block rounded-full border-2 border-gold-500 px-8 py-3 text-lg font-semibold text-gold-300 transition hover:bg-gold-500 hover:text-navy-950"
            >
              {c.buttonLabel}
            </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
