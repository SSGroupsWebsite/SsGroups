import Link from "next/link";
import Img from "./Img";
import SectionHeading from "./SectionHeading";
import ProductCard from "./ProductCard";
import SectionDecor from "./SectionDecor";
import { getCategories, getContent, getProducts } from "@/lib/server/content";
import { anchorFor, groupProducts } from "@/lib/content/categories";

const cardSizes = "(min-width:1024px) 20vw, (min-width:640px) 33vw, 50vw";

/** Button under a product grid that opens the same group on the Products page. */
function ViewAll({ href, label }) {
  if (!label) return null;

  return (
    <div data-reveal className="mt-8 text-center sm:mt-10">
      <Link
        href={href}
        className="inline-block rounded-full bg-gold-gradient px-10 py-3 text-lg font-semibold text-navy-950 shadow-lg shadow-gold-600/30 transition hover:-translate-y-0.5 hover:brightness-110"
      >
        {label}
      </Link>
    </div>
  );
}

/**
 * Only products switched on for the home page. "first" is the website's first category,
 * so its own heading never sits above products of another one.
 */
export async function getHomeProducts() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  const [first, ...rest] = groupProducts(categories, products);
  const onHome = (group) => ({ ...group, items: group.items.filter((p) => p.show_home === true) });
  return {
    first: first && onHome(first).items.length ? onHome(first) : null,
    others: rest.map(onHome).filter((group) => group.items.length),
  };
}

/** Home products of the first category, under its own heading. */
export async function FrozenProducts() {
  const [c, { first }] = await Promise.all([getContent("productSections"), getHomeProducts()]);
  if (!first) return null;

  return (
    <section
      id="products"
      className="relative isolate overflow-hidden bg-[linear-gradient(to_bottom,var(--color-navy-950)_0%,var(--color-navy-700)_26%,var(--color-navy-900)_68%,var(--color-navy-925)_100%)] pb-12 pt-20 lg:pt-24"
    >
      <Img
        src={c.leftDecor}
        alt=""
        aria-hidden="true"
        width={900}
        height={450}
        className="animate-float pointer-events-none absolute -left-8 top-2 -z-10 w-36 opacity-90 sm:-left-16 sm:top-10 sm:w-72 lg:top-14 lg:w-96"
      />
      <Img
        src={c.rightDecor}
        alt=""
        aria-hidden="true"
        width={900}
        height={450}
        className="animate-float-slow pointer-events-none absolute -right-8 top-1 -z-10 w-36 opacity-90 sm:-right-16 sm:top-8 sm:w-72 lg:top-12 lg:w-96"
      />

      <div className="container-x">
        <SectionHeading
          badge={c.frozenBadge}
          title={c.frozenTitle}
          subtitle={c.frozenSubtitle}
        />

        <div data-reveal-stagger="zoom" className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {first.items.map((p) => (
            <ProductCard key={p.slug} product={p} sizes={cardSizes} />
          ))}
        </div>

        <ViewAll href={c.frozenButtonHref || `/products#${anchorFor(first.key)}`} label={c.frozenButton} />
      </div>
    </section>
  );
}

/** Home products of every other category together. */
export async function Commodities() {
  const [c, { others }] = await Promise.all([getContent("productSections"), getHomeProducts()]);
  if (!others.length) return null;

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-navy-925 to-navy-950 pb-16 pt-10">
      <SectionDecor />

      <div className="container-x">
        <SectionHeading
          badge={c.otherBadge}
          badgeStyle="outline"
          title={c.otherTitle}
          subtitle={c.otherSubtitle}
        />

        <div data-reveal-stagger="flip" className="mt-7 grid grid-cols-2 gap-3 sm:mt-9 sm:gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {others.flatMap((g) => g.items).map((p) => (
            <ProductCard key={p.slug} product={p} variant="overlay" sizes={cardSizes} />
          ))}
        </div>

        <ViewAll href={c.otherButtonHref || `/products#${anchorFor(others[0].key)}`} label={c.otherButton} />
      </div>
    </section>
  );
}
