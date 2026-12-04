import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import CallToAction from "@/components/CallToAction";
import Img from "@/components/Img";
import { pageMetadata } from "@/lib/seo";
import { getContent, getPages } from "@/lib/server/content";

// Pages created in the admin panel.
export async function generateStaticParams() {
  return (await getPages()).map((p) => ({ slug: p.slug }));
}

const findPage = async (slug) => (await getPages()).find((p) => p.slug === slug);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const [page, settings] = await Promise.all([findPage(slug), getContent("settings")]);
  if (!page) return {};
  return pageMetadata({
    title: page.title,
    description: page.data.subtitle || settings.seoDescription,
    path: `/p/${page.slug}`,
    image: page.data.heroImage,
    settings,
  });
}

export default async function CustomPage({ params }) {
  const [page, labels] = await Promise.all([findPage((await params).slug), getContent("labels")]);
  if (!page) notFound();

  const { eyebrow, subtitle, heroImage, blocks = [] } = page.data;

  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={page.title}
        subtitle={subtitle}
        image={heroImage}
        crumbs={[{ label: labels.home, href: "/" }, { label: page.title }]}
      />

      <section className="bg-gradient-to-b from-navy-950 to-navy-900 py-24 lg:py-32">
        <div className="container-x space-y-24">
          {blocks.map((b, i) => (
            <article
              data-reveal
              key={i}
              className={b.image ? "grid items-center gap-14 lg:grid-cols-2 lg:gap-20" : "mx-auto max-w-3xl"}
            >
              {b.image && (
                <div
                  className={`relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/20 shadow-2xl shadow-black/50 ${
                    i % 2 ? "lg:order-2" : ""
                  }`}
                >
                  <Img src={b.image} alt={b.heading} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                </div>
              )}
              <div>
                {b.heading && <h2 className="text-4xl font-bold sm:text-5xl">{b.heading}</h2>}
                {String(b.text || "")
                  .split(/\n\s*\n/)
                  .filter(Boolean)
                  .map((para, j) => (
                    <p key={j} className="mt-5 whitespace-pre-line text-xl leading-relaxed text-white/85">
                      {para}
                    </p>
                  ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <CallToAction topColor="var(--color-navy-900)" />
    </>
  );
}
