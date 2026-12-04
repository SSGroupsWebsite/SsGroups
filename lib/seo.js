// Search engine and social share helpers. Only public information belongs here.

// The live address, for example https://www.example.com (not a secret).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");

/** Absolute address of a path or picture. */
export const absoluteUrl = (path = "") => (/^https?:\/\//.test(path) ? path : `${SITE_URL || "http://localhost:3000"}${path}`);

/** Share previews want a 1200x630 JPG; ImageKit can make one from any upload. */
export const shareImage = (url) =>
  url?.startsWith("https://ik.imagekit.io/") && !url.includes("?") ? `${url}?tr=w-1200,h-630,f-jpg` : url;

/**
 * Metadata of one page. Next.js replaces openGraph as a whole, so every page
 * has to state all of it or it would show the home page's preview.
 */
export function pageMetadata({ title, description, path, image, settings }) {
  const fullTitle = title ? `${title} | ${settings.companyName}` : settings.seoTitle;
  const picture = shareImage(image || settings.shareImage);
  const images = picture ? [picture] : [];

  return {
    ...(title ? { title } : {}),
    description,
    // Without the live address these would point search engines at localhost.
    ...(SITE_URL ? { alternates: { canonical: path } } : {}),
    openGraph: {
      title: fullTitle,
      description,
      type: "website",
      siteName: settings.companyName,
      locale: "en_IN",
      ...(SITE_URL ? { url: path } : {}),
      images,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}

export function organizationSchema(settings, social = []) {
  const logo = settings.logo ? absoluteUrl(settings.logo) : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.companyName,
    description: settings.seoDescription,
    ...(SITE_URL ? { url: SITE_URL } : {}),
    logo,
    image: logo,
    email: settings.enquiryEmail || settings.emails?.[0],
    telephone: settings.phone,
    address: settings.address ? { "@type": "PostalAddress", streetAddress: settings.address, addressCountry: "IN" } : undefined,
    sameAs: social.map((s) => s.href).filter(Boolean),
  };
}

/** trail: [name, path] pairs after Home. */
export function breadcrumbSchema(...trail) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"], ...trail].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}

export function faqSchema(faqs = []) {
  if (!faqs.length) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}
