// Decorations used on admin screens and the sidebar. Wave colours follow "text-*".
import Img from "@/components/Img";

/** A filled swell with a fine line on top, for the bottom edge of a card. */
export function SoftWave({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 50" preserveAspectRatio="none" className={`pointer-events-none absolute ${className}`}>
      <path d="M0,50 C55,48 85,34 125,20 C155,10 180,10 200,14 L200,50 Z" fill="currentColor" opacity="0.14" />
      <path d="M0,50 C55,48 85,34 125,20 C155,10 180,10 200,14" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.6" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Port artwork in the middle of a dark page banner, fading into the navy on both sides. */
export function BannerArt() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-y-0 right-0 -z-10 w-full opacity-30 md:right-[12%] md:w-[52%] md:opacity-100 md:[mask-image:linear-gradient(to_right,transparent,black_28%,black_72%,transparent)]"
    >
      <Img src="/images/shipping-sunset.webp" alt="" fill priority sizes="(min-width:768px) 52vw, 100vw" className="object-cover object-[70%_68%]" />
    </div>
  );
}

/** Gold waves in an empty bottom corner of a page, fading out so no edge shows. */
export function CornerWave() {
  return (
    <svg aria-hidden="true" viewBox="0 0 800 220" preserveAspectRatio="none" className="pointer-events-none absolute bottom-0 right-0 -z-10 hidden h-48 w-2/5 text-gold-400 [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,black_45%),linear-gradient(to_bottom,black_55%,transparent)] xl:block">
      <path d="M0,220 C220,200 330,90 520,70 C640,58 720,80 800,70 L800,220 Z" fill="currentColor" opacity="0.1" />
      <path d="M60,220 C300,190 420,110 600,112 C690,113 750,128 800,120" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.55" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** A thin glowing ribbon, for dividing the dark sidebar. */
export function GoldRibbon({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 270 40" preserveAspectRatio="none" className={`pointer-events-none block w-full text-gold-400 ${className}`}>
      <path d="M0,18 C60,34 130,38 190,20 C220,10 245,6 270,10" fill="none" stroke="currentColor" strokeWidth="5" opacity="0.25" style={{ filter: "blur(3px)" }} vectorEffect="non-scaling-stroke" />
      <path d="M0,18 C60,34 130,38 190,20 C220,10 245,6 270,10" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.85" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
