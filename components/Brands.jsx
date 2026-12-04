import Img from "./Img";
import SectionHeading from "./SectionHeading";
import { getContent } from "@/lib/server/content";

export default async function Brands() {
  const c = await getContent("brands");
  if (!c.items?.length) return null;

  return (
    <section id="brands" className="relative isolate overflow-hidden bg-white py-20 text-navy-900 lg:py-28">
      {/* Soft dot texture and two faint glows. Edges stay white to meet the sections around it. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(color-mix(in_srgb,var(--color-navy-800)_9%,transparent)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
      />
      <div aria-hidden="true" className="absolute left-[8%] top-1/3 -z-10 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />
      <div aria-hidden="true" className="absolute bottom-10 right-[8%] -z-10 h-72 w-72 rounded-full bg-gold-300/25 blur-3xl" />

      <div className="container-x">
        <SectionHeading dark={false} badge={c.badge} title={c.title} subtitle={c.subtitle} />

        {/* Gold divider with a small diamond */}
        <div aria-hidden="true" className="mt-6 flex items-center justify-center gap-3">
          <span className="h-0.5 w-16 bg-gradient-to-r from-transparent to-gold-500" />
          <span className="h-2 w-2 rotate-45 bg-gold-500" />
          <span className="h-0.5 w-16 bg-gradient-to-l from-transparent to-gold-500" />
        </div>

        {/* Flex, not grid, so any number of brands stays centred */}
        <ul data-reveal-stagger="zoom" className="mx-auto mt-8 flex max-w-5xl flex-wrap justify-center gap-3 sm:mt-12 sm:gap-8 lg:gap-12">
          {c.items.map(({ name, image }, i) => (
            // The 2px padding over a gold gradient draws the metallic frame.
            <li
              key={`${name}-${i}`}
              className="group flex w-[calc(50%-0.375rem)] rounded-[1.25rem] bg-gradient-to-br from-gold-300 via-gold-600 to-gold-300 p-0.5 shadow-[0_30px_60px_-15px_color-mix(in_srgb,var(--color-navy-900)_45%,transparent)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_40px_70px_-15px_color-mix(in_srgb,var(--color-gold-600)_55%,transparent)] sm:w-[calc(50%-1rem)] sm:max-w-[23rem] sm:rounded-[2rem] lg:w-[23rem]"
            >
              <div className="relative flex w-full flex-col overflow-hidden rounded-[calc(1.25rem-2px)] bg-gradient-to-b from-navy-800 via-navy-900 to-navy-950 p-1.5 sm:rounded-[calc(2rem-2px)] sm:p-3">
                {/* Ivory plaque keeps dark and colourful logos equally clear */}
                <div className="relative flex flex-1 items-center justify-center rounded-2xl bg-[radial-gradient(circle_at_50%_40%,#ffffff_50%,#f7f1e3)] px-3 py-5 sm:rounded-3xl sm:px-9 sm:py-10">
                  <span aria-hidden="true" className="absolute inset-1.5 rounded-xl border border-gold-500/35 sm:inset-2.5 sm:rounded-[1.1rem]" />
                  <span aria-hidden="true" className="absolute bottom-3 left-1/2 h-2 w-20 sm:bottom-5 sm:h-3 sm:w-40 -translate-x-1/2 rounded-[100%] bg-navy-900/15 blur-md" />
                  <div className="relative h-24 w-full transition duration-500 group-hover:scale-105 sm:h-40 lg:h-44">
                    <Img src={image} alt={`${name} logo`} fill sizes="(min-width:640px) 22rem, 45vw" className="object-contain" />
                  </div>
                </div>

                <div className="px-1 pb-2 pt-3 text-center sm:px-4 sm:pb-4 sm:pt-5">
                  <h3 className="break-words font-serif text-xl font-bold tracking-[0.1em] text-gold-gradient sm:text-3xl sm:tracking-[0.14em]">{name}</h3>
                  <div aria-hidden="true" className="mt-2 flex items-center justify-center gap-2 sm:mt-3 sm:gap-2.5">
                    <span className="h-px w-6 bg-gradient-to-r from-transparent sm:w-10 to-gold-400 transition-all duration-500 group-hover:w-20" />
                    <span className="h-1.5 w-1.5 rotate-45 bg-gold-400" />
                    <span className="h-px w-6 bg-gradient-to-l from-transparent sm:w-10 to-gold-400 transition-all duration-500 group-hover:w-20" />
                  </div>
                </div>

                {/* Light sweep across the card on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-2/3 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent transition-all duration-700 group-hover:left-[130%]"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
