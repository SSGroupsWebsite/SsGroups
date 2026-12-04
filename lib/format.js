// Small link helpers shared by server and client components.
export const telHref = (phone) => `tel:${String(phone || "").replace(/[^\d+]/g, "")}`;

export function waHref(number, text) {
  const digits = String(number || "").replace(/\D/g, "");
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

/**
 * Full-width banners: ImageKit delivers them at high quality and never enlarged.
 * Use with next/image "unoptimized", so they are not compressed a second time.
 */
export const bannerSrc = (url) =>
  url?.startsWith("https://ik.imagekit.io/") && !url.includes("?") ? `${url}?tr=w-3200,c-at_max,q-92` : url;
