"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Adds "is-visible" to [data-reveal] and [data-reveal-stagger] elements as they
 * scroll into view. Re-scans on every route change. Renders nothing.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("reveal-on");

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      // Threshold stays 0: a very tall grid can never have a set share of itself on screen.
      { threshold: 0, rootMargin: "0px 0px -40px 0px" }
    );

    document
      .querySelectorAll("[data-reveal]:not(.is-visible), [data-reveal-stagger]:not(.is-visible)")
      .forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, [pathname]);

  return null;
}
