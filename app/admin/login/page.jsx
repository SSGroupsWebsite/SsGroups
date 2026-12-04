import { redirect } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import LoginForm from "@/components/admin/LoginForm";
import Img from "@/components/Img";
import { getAdmin } from "@/lib/server/auth";
import { getContent } from "@/lib/server/content";

export const metadata = { title: "Sign in" };

export default async function LoginPage() {
  if (await getAdmin()) redirect("/admin");
  const settings = await getContent("settings");

  return (
    <main className="relative isolate grid min-h-screen place-items-center overflow-hidden bg-navy-950 px-4 py-8 text-white">
      <Img src="/images/services-hero.webp" aria-hidden="true" alt="" fill priority sizes="100vw" className="animate-kenburns -z-20 object-cover" />
      {/* Navy on the left, the port stays clear on the right */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy-950/60 lg:bg-transparent lg:bg-gradient-to-r lg:from-navy-950 lg:via-navy-950/70 lg:to-navy-950/10" />
      <GoldLines />

      <div className="hero-in w-full max-w-[34rem]">
        {/* The 1px padding over a gradient draws the glowing gold corners. */}
        <div className="rounded-[2rem] bg-[linear-gradient(135deg,#ffe9a8_0%,rgba(217,169,60,0.5)_14%,rgba(255,255,255,0.2)_40%,rgba(255,255,255,0.2)_62%,rgba(217,169,60,0.7)_86%,#ffe9a8_100%)] p-px shadow-[0_30px_80px_-10px_rgba(0,0,0,0.75),0_0_40px_rgba(217,169,60,0.2)]">
          <div className="relative isolate overflow-hidden rounded-[calc(2rem-1px)] bg-navy-950/85 px-5 pb-14 pt-8 text-center backdrop-blur-md sm:px-12">
            <Img src={settings.logo} alt="" width={247} height={480} priority className="mx-auto h-20 w-auto" />
            <p className="mt-3 text-2xl font-bold tracking-wide">
              {settings.nameStart} {settings.nameEnd}
            </p>
            <p className="mt-0.5 text-sm font-medium tracking-[0.22em] text-white/80">{settings.tagline}</p>

            <h1 className="mx-auto mt-5 inline-flex items-center gap-3 rounded-2xl border border-gold-500/60 bg-gold-500/10 px-6 py-2 text-3xl font-bold text-gold-400">
              <ShieldCheck size={30} strokeWidth={1.8} aria-hidden="true" />
              Admin Panel
            </h1>
            <p className="mx-auto mt-4 max-w-sm text-base leading-relaxed text-white/85">
              Access your dashboard to manage your website, products and enquiries.
            </p>

            <LoginForm />

            {/* Gold wave along the bottom of the card */}
            <svg aria-hidden="true" viewBox="0 0 600 70" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-14 w-full">
              <path d="M180 70C300 62 350 20 450 30S560 45 600 8V70Z" fill="rgba(217,169,60,0.18)" />
              <path d="M180 70C300 62 350 20 450 30S560 45 600 8" fill="none" stroke="#ebc562" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
        </div>
      </div>
    </main>
  );
}

/** Thin gold ribbons across the bottom left corner. */
function GoldLines() {
  return (
    <svg aria-hidden="true" viewBox="0 0 600 220" preserveAspectRatio="none" className="pointer-events-none absolute bottom-0 left-0 -z-10 hidden h-56 w-1/2 sm:block">
      {[0, 1, 2, 3, 4].map((n) => (
        <path
          key={n}
          d={`M0,${10 + n * 16} C130,${50 + n * 18} 220,${190 + n * 4} 600,${222 + n * 2}`}
          fill="none"
          stroke="#ebc562"
          strokeWidth={n === 0 ? 2.5 : 1}
          opacity={0.85 - n * 0.15}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
