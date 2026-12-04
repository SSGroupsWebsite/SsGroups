// The dashboard's look. Data is loaded (after the admin check) in app/admin/(panel)/page.jsx.
import Link from "next/link";
import { ArrowRight, ChevronRight, Files, House, Info, Layers, Mail, Package, Plus, Settings, Ship, Truck, Zap } from "lucide-react";
import { BannerArt, CornerWave, SoftWave } from "./Waves";

const pageIcons = {
  home: House,
  about: Info,
  services: Truck,
  "global-trade": Ship,
  contact: Mail,
  settings: Settings,
  products: Package,
};

const statLooks = {
  enquiries: { icon: Mail, tile: "bg-amber-100 text-amber-600", wave: "text-amber-500" },
  products: { icon: Package, tile: "bg-sky-100 text-sky-600", wave: "text-sky-500" },
  pages: { icon: Files, tile: "bg-violet-100 text-violet-600", wave: "text-violet-500" },
};

const panel = "rounded-2xl border border-slate-200/70 bg-white shadow-[0_6px_20px_rgba(15,40,90,0.08)]";

const day = (date) =>
  new Date(date).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short" });

function Heading({ icon: Icon, children }) {
  return (
    <h2 className="mb-3 flex items-center gap-3 text-xl font-bold sm:text-2xl text-navy-950">
      <Icon size={26} aria-hidden="true" className="text-gold-500" />
      {children}
    </h2>
  );
}

/** Open envelope shown while there are no enquiries. */
function Envelope() {
  return (
    <svg aria-hidden="true" viewBox="0 0 140 108" className="mx-auto h-28 w-36">
      <path d="M20 46 70 10l50 36v8H20Z" fill="#e2e8f0" />
      <rect x="34" y="22" width="72" height="62" rx="5" fill="#fff" stroke="#e2e8f0" />
      <path d="M46 36h40M46 46h48M46 56h48" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
      <path d="M20 46v52a6 6 0 0 0 6 6h88a6 6 0 0 0 6-6V46L70 80Z" fill="#f2bd45" />
      <path d="M22 102 62 70q8-6 16 0l40 32Z" fill="#e5a926" />
      <path d="m112 24 3-14M120 32l12-9M122 44l14-1" stroke="#e5a926" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export default function DashboardView({ email, stats, sitePages, recent }) {
  return (
    <div className="relative isolate min-h-[calc(100vh-2rem)] space-y-5">
      <CornerWave />

      <div className="relative isolate flex min-h-40 flex-wrap items-center justify-between gap-4 overflow-hidden rounded-2xl bg-navy-950 px-4 py-5 text-white shadow-lg sm:px-7 sm:py-6">
        <BannerArt />

        <div className="relative flex min-w-0 gap-3 sm:gap-4">
          <span aria-hidden="true" className="w-1 shrink-0 rounded-full bg-gradient-to-b from-gold-300 to-gold-600/40" />
          <div className="min-w-0">
            <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
              Welcome <span className="text-gold-400">back</span>
            </h1>
            <p className="break-all text-base text-white/90 sm:text-lg">{email}</p>
            <p className="mt-2 max-w-md text-sm text-white/80 sm:text-base">Manage your website content, products and global trade enquiries.</p>
          </div>
        </div>

        <div className="relative grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:gap-3">
          <Link href="/admin/products/new" className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-gradient px-3 py-3 sm:px-6 text-base font-semibold text-navy-950 shadow-[0_0_22px_rgba(217,169,60,0.45)] transition hover:brightness-110">
            <Plus size={18} aria-hidden="true" /> Add product
          </Link>
          <Link href="/admin/pages/new" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/35 bg-navy-950/60 px-3 py-3 sm:px-6 text-base font-semibold transition hover:border-gold-400 hover:text-gold-400">
            <Plus size={18} aria-hidden="true" /> Add page
          </Link>
        </div>
      </div>

      <ul className="grid grid-cols-3 gap-2 sm:gap-4">
        {stats.map(({ id, label, value, href }) => {
          const { icon: Icon, tile, wave } = statLooks[id];
          return (
            <li key={id}>
              <Link href={href} className={`${panel} relative flex h-full flex-col items-center gap-2 overflow-hidden p-3 text-center transition hover:-translate-y-0.5 hover:shadow-lg md:flex-row md:gap-4 md:p-5 md:text-left`}>
                <SoftWave className={`bottom-0 right-0 h-3/5 w-3/5 ${wave}`} />
                <span className={`relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl md:h-16 md:w-16 ${tile}`}>
                  <Icon size={28} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="relative min-w-0">
                  <span className="block text-3xl font-bold leading-none text-navy-950 md:text-5xl">{value}</span>
                  <span className="mt-1.5 block text-xs leading-snug text-slate-600 sm:text-sm md:text-base">{label}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_19rem] 2xl:grid-cols-[minmax(0,1fr)_24rem]">
        <section>
          <Heading icon={Layers}>Website pages</Heading>
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {sitePages.map(({ id, href, label, count, summary }) => {
              const Icon = pageIcons[id] || Files;
              return (
                <li key={id}>
                  <Link href={href} className={`${panel} group relative flex h-full items-center gap-3 overflow-hidden p-3 transition hover:-translate-y-0.5 hover:border-gold-500/70 sm:p-4 hover:shadow-lg`}>
                    <SoftWave className="bottom-0 right-0 h-8 w-2/5 text-gold-500" />
                    <span className="relative grid h-12 w-12 shrink-0 place-items-center self-start rounded-xl bg-navy-950 text-gold-400 transition group-hover:bg-gold-500 group-hover:text-navy-950">
                      <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="relative min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline gap-x-2">
                        <span className="text-lg font-bold leading-snug text-navy-950 sm:text-xl">{label}</span>
                        <span className="whitespace-nowrap text-sm text-slate-500">· {count} sections</span>
                      </span>
                      <span className="mt-1 line-clamp-3 text-sm leading-relaxed text-slate-600">{summary}</span>
                    </span>
                    <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full border border-slate-100 bg-white text-navy-950 shadow-md transition group-hover:bg-gold-400">
                      <ChevronRight size={17} aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section>
          <Heading icon={Zap}>Latest enquiries</Heading>
          <div className={`${panel} p-5 sm:p-6`}>
            {!recent.length ? (
              <div className="pb-2 text-center">
                <Envelope />
                <p className="mt-3 text-2xl font-bold text-navy-950 sm:text-3xl">No enquiries yet.</p>
                <p className="mx-auto mt-2 max-w-xs text-base text-slate-600">When visitors submit an enquiry, it will appear here.</p>
              </div>
            ) : (
              <ul className="divide-y divide-slate-100">
                {recent.map((e) => (
                  <li key={e.id} className="py-3 first:pt-0">
                    <p className="flex items-center justify-between gap-3">
                      <span className="flex min-w-0 items-center gap-2 font-semibold text-navy-900">
                        {!e.is_read && <span className="h-2 w-2 shrink-0 rounded-full bg-gold-500" />}
                        <span className="truncate">{e.name}</span>
                      </span>
                      <span className="shrink-0 text-sm text-slate-400">{day(e.created_at)}</span>
                    </p>
                    <p className="line-clamp-2 break-words text-sm text-slate-500">
                      {e.product ? `${e.product}: ` : ""}
                      {e.message}
                    </p>
                  </li>
                ))}
              </ul>
            )}
            <Link href="/admin/enquiries" className="mt-4 flex items-center justify-center gap-3 rounded-xl bg-gold-gradient py-3 text-lg font-semibold text-navy-950 shadow-md shadow-gold-600/30 transition hover:brightness-110">
              View all enquiries
              <ArrowRight size={19} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
