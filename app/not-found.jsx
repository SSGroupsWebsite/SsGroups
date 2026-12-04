import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import { getContent } from "@/lib/server/content";

export const metadata = { title: "Page Not Found" };

export default async function NotFound() {
  const c = await getContent("notFoundPage");

  return (
    <SiteShell>
      <section className="flex min-h-[80svh] items-center bg-gradient-to-b from-navy-900 to-navy-950 pb-24 pt-44">
        <div className="container-x text-center">
          <p className="text-8xl font-bold text-gold-gradient sm:text-9xl">404</p>
          <h1 className="mt-6 text-4xl font-bold sm:text-5xl">{c.title}</h1>
          <p className="mx-auto mt-5 max-w-xl text-xl text-white/75">
            {c.text}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <Link
              href="/"
              className="rounded-full bg-gold-gradient px-10 py-4 text-xl font-semibold text-navy-950 transition hover:brightness-110"
            >
              {c.homeLabel}
            </Link>
            <Link
              href="/products"
              className="rounded-full border-2 border-white/60 px-10 py-4 text-xl font-semibold transition hover:border-gold-400 hover:text-gold-400"
            >
              {c.productsLabel}
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
