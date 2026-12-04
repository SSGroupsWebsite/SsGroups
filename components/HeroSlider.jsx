"use client";

// Top of the home page: picture and words, one set per slide. With a single slide nothing moves.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CirclePlay, Pause, Play } from "lucide-react";
import Img from "./Img";
import { bannerSrc } from "@/lib/format";

const DELAY = 6000;

const stacked = (on) => `min-w-0 transition-[opacity,visibility] [grid-area:1/1] ${on ? "visible opacity-100 delay-300 duration-500" : "invisible opacity-0 duration-300"}`;

/** points (the highlights) and wave stay the same on every slide. */
export default function HeroSlider({ slides, points, wave }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  // Held while the pointer or keyboard is on the buttons, so they do not change under the visitor.
  const [held, setHeld] = useState(false);
  const touch = useRef(null);
  const count = slides.length;
  const many = count > 1;
  const current = active % count;
  const go = (step) => setActive((current + step + count) % count);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  useEffect(() => {
    if (!many || paused || held) return;
    const timer = setTimeout(() => setActive((current + 1) % count), DELAY);
    return () => clearTimeout(timer);
  }, [current, count, many, paused, held]);

  const hold = {
    onMouseEnter: () => setHeld(true),
    onMouseLeave: () => setHeld(false),
    onFocus: () => setHeld(true),
    onBlur: () => setHeld(false),
  };

  const swipe = many
    ? {
        onTouchStart: (e) => (touch.current = [e.touches[0].clientX, e.touches[0].clientY]),
        onTouchEnd: (e) => {
          if (!touch.current) return;
          const x = e.changedTouches[0].clientX - touch.current[0];
          const y = e.changedTouches[0].clientY - touch.current[1];
          touch.current = null;
          // Only a mostly sideways movement, so scrolling the page does not change the slide.
          if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y) * 1.5) go(x < 0 ? 1 : -1);
        },
      }
    : {};

  return (
    /*
      Photo area: its lower edge is cut by the gold curve. Phones and tablets show the photo
      clear, below the text, filling the rest of the first screen; from lg it sits behind the text.
    */
    <div {...swipe} className="relative flex min-h-[100svh] flex-col lg:min-h-0 lg:flex-1 lg:flex-row lg:items-center">
      <div className="relative order-last mt-3 min-h-[16rem] flex-1 overflow-hidden lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-16 lg:-z-10 lg:mt-0 lg:min-h-0">
        {slides.map((s, i) => (
          <Img
            key={i}
            src={bannerSrc(s.image)}
            unoptimized
            alt={i === current ? `${s.titleLine1 || ""} ${s.titleLine2 || ""}`.trim() : ""}
            fill
            preload={i === 0}
            className={`object-cover object-[92%_center] lg:object-[70%_center] ${
              many
                ? `[transition:opacity_1s_ease,scale_7s_ease-out] ${i === current ? "scale-100 opacity-100" : "scale-110 opacity-0"}`
                : "animate-kenburns"
            }`}
          />
        ))}
        <div className="absolute inset-0 hidden bg-gradient-to-r from-navy-950/95 via-navy-950/55 via-40% to-transparent to-65% lg:block" />
        <div className="absolute inset-x-0 top-0 hidden h-24 bg-gradient-to-b from-navy-950 to-transparent lg:block" />
        <div className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-navy-950 to-transparent lg:hidden" />
      </div>
      <div className="pointer-events-none absolute inset-0 lg:-z-10">{wave}</div>

      <div className="container-wide pt-28 sm:pt-32 lg:pb-40 lg:pt-36">
        <div className="hero-in max-w-3xl">
          {/* All slides share one grid cell: the tallest sets the height, so nothing jumps. */}
          <div className="grid grid-cols-1">
            {slides.map((s, i) => {
              const Title = i === 0 ? "h1" : "h2";
              return (
                <div key={i} className={stacked(i === current)}>
                  {s.eyebrow && (
                    <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.18em] sm:text-base sm:tracking-[0.35em] text-white/85">
                      {s.eyebrow}
                      <span aria-hidden="true" className="hidden h-0.5 w-20 bg-gold-gradient sm:block" />
                    </p>
                  )}
                  <Title className="mt-3 sm:mt-5 font-serif font-bold leading-[1.1] text-white">
                    <span className="block text-balance text-[clamp(1.6rem,7.4vw,1.9rem)] sm:text-[clamp(1.9rem,2.9vw,3.15rem)]">{s.titleLine1}</span>
                    <span className="block pb-1 text-[clamp(2.9rem,4.5vw,4.9rem)] text-gold-gradient">{s.titleLine2}</span>
                  </Title>
                  <p className="mt-3 sm:mt-4 max-w-xl text-lg leading-relaxed sm:text-xl text-white/90">{s.text}</p>
                </div>
              );
            })}
          </div>

          {/* Phones and tablets show these under the photo instead (Hero.jsx). */}
          <div className="hidden lg:block">{points}</div>

          <div {...hold} className="mt-5 grid grid-cols-1 sm:mt-7 lg:mt-9">
            {slides.map((s, i) => (
              <div key={i} className={`flex flex-wrap content-start gap-2 sm:gap-5 ${stacked(i === current)}`}>
                {s.primaryLabel && (
                  <Link
                    href={s.primaryHref || "/products"}
                    className="flex flex-auto items-center justify-center whitespace-nowrap rounded-full bg-gold-gradient px-2.5 py-3.5 text-[clamp(0.8125rem,3.5vw,1rem)] font-semibold leading-tight sm:flex-none sm:px-10 sm:py-4 sm:text-lg text-navy-950 shadow-[0_0_28px_color-mix(in_srgb,var(--color-gold-500)_45%,transparent)] transition hover:brightness-110"
                  >
                    {s.primaryLabel}
                  </Link>
                )}
                {s.secondaryLabel && (
                  <Link
                    href={s.secondaryHref || "/about"}
                    className="flex flex-auto items-center justify-center gap-3 whitespace-nowrap rounded-full border-2 border-white/60 bg-navy-950/40 px-2.5 py-3 text-[clamp(0.8125rem,3.5vw,1rem)] font-semibold leading-tight text-white sm:flex-none sm:px-9 sm:py-4 sm:text-lg transition hover:border-gold-400 hover:text-gold-400"
                  >
                    <CirclePlay size={24} strokeWidth={1.8} className="hidden shrink-0 sm:block" />
                    {s.secondaryLabel}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {many && (
            <div {...hold} className="mt-3 flex items-center justify-center gap-1 sm:justify-start lg:mt-5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Show slide ${i + 1} of ${count}`}
                  aria-current={i === current ? "true" : undefined}
                  onClick={() => setActive(i)}
                  className="group p-1.5"
                >
                  <span className={`block h-2.5 rounded-full transition-all ${i === current ? "w-8 bg-gold-gradient" : "w-2.5 bg-white/40 group-hover:bg-white/70"}`} />
                </button>
              ))}
              <button
                type="button"
                aria-label={paused ? "Play slides" : "Pause slides"}
                onClick={() => setPaused((v) => !v)}
                className="ml-2 grid h-8 w-8 place-items-center rounded-full border border-white/40 bg-navy-950/50 text-white transition hover:border-gold-400 hover:text-gold-400"
              >
                {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
