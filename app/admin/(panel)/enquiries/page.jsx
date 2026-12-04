import Link from "next/link";
import { CalendarDays, CalendarRange, Download, Inbox, LayoutGrid, MailOpen, Search, Table2 } from "lucide-react";
import { Cards, panel, Table } from "@/components/admin/EnquiryList";
import MarkAllRead from "@/components/admin/MarkAllRead";
import { BannerArt, CornerWave } from "@/components/admin/Waves";
import { input, primaryBtn, secondaryBtn } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/server/auth";
import { cleanSearch, cleanShow, filterEnquiries } from "@/lib/server/enquiries";
import { adminDb } from "@/lib/server/supabase";

export const metadata = { title: "Enquiries" };

const PER_PAGE = 25;

export default async function EnquiriesPage({ searchParams }) {
  await requireAdmin();
  const params = await searchParams;
  const show = cleanShow(params.show);
  const q = cleanSearch(params.q);
  // Empty until Grid or Table is picked: then it is a table on desktop and a grid on smaller screens.
  const view = params.view === "table" || params.view === "grid" ? params.view : "";
  const page = Math.min(Math.max(parseInt(params.page, 10) || 1, 1), 10000);

  const query = adminDb()
    .from("enquiries")
    .select("id, name, email, phone, company, country, product, message, channel, is_read, created_at", { count: "exact" })
    .order("created_at", { ascending: false })
    .range((page - 1) * PER_PAGE, page * PER_PAGE - 1);
  const total = (filter) => filterEnquiries(adminDb().from("enquiries").select("id", { count: "exact", head: true }), { show: filter });

  const [{ data, count, error }, ...totals] = await Promise.all([
    filterEnquiries(query, { show, q }),
    total(""),
    total("new"),
    total("today"),
    total("week"),
  ]);
  // PGRST103: the page number is past the last page.
  if (error && error.code !== "PGRST103") throw new Error("Could not load enquiries");
  const items = data || [];
  const pages = Math.max(1, Math.ceil((count || 0) / PER_PAGE));

  const [all, unread, today, week] = totals.map((t) => t.count || 0);
  const stats = [
    { key: "", label: "All enquiries", value: all, Icon: Inbox },
    { key: "new", label: "New (unread)", value: unread, Icon: MailOpen },
    { key: "today", label: "Today", value: today, Icon: CalendarDays },
    { key: "week", label: "Last 7 days", value: week, Icon: CalendarRange },
  ];

  const search = (values) => {
    const s = new URLSearchParams(Object.entries(values).filter(([, value]) => value));
    return s.size ? `?${s}` : "";
  };
  const href = ({ show: filter = show, q: text = q, view: next = view, n = 1 }) =>
    `/admin/enquiries${search({ show: filter, q: text, view: next, page: n > 1 ? String(n) : "" })}`;
  const toggle = (name) => {
    let look = "text-slate-600 hover:text-navy-950";
    if (view === name) look = "bg-navy-950 text-white shadow";
    // No choice yet: highlight whichever one this screen width is showing.
    else if (!view && name === "grid") look = "bg-navy-950 text-white shadow xl:bg-transparent xl:text-slate-600 xl:shadow-none xl:hover:text-navy-950";
    else if (!view) look = "text-slate-600 hover:text-navy-950 xl:bg-navy-950 xl:text-white xl:shadow xl:hover:text-white";
    return `flex items-center gap-2 rounded-lg px-4 py-2 text-base font-semibold transition ${look}`;
  };

  return (
    <div className="relative isolate min-h-[calc(100vh-2rem)]">
      <CornerWave />

      <header className="relative isolate flex min-h-28 flex-wrap items-center justify-between gap-4 overflow-hidden rounded-2xl bg-navy-950 px-4 py-5 text-white shadow-lg sm:px-7">
        <BannerArt />
        <div className="relative flex min-w-0 items-center gap-3 sm:gap-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gold-gradient text-navy-950">
            <Inbox size={28} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h1 className="text-3xl font-bold leading-tight sm:text-5xl">Enquiries</h1>
            <p className="text-base text-white/85">Messages sent through the contact form, newest first.</p>
          </div>
        </div>
      </header>

      {/* The counts double as filters. */}
      <nav aria-label="Filter" className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(({ key, label, value, Icon }) => (
          <Link
            key={label}
            href={href({ show: key })}
            aria-current={show === key ? "true" : undefined}
            className={`${panel} flex items-center gap-3 p-3 transition hover:border-gold-500 sm:p-4 ${show === key ? "!border-gold-500 ring-2 ring-gold-400/40" : ""}`}
          >
            <span
              className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${show === key ? "bg-gold-gradient text-navy-950" : "bg-navy-950 text-gold-400"}`}
            >
              <Icon size={20} aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-3xl font-bold leading-tight text-navy-950">{value}</span>
              <span className="block text-sm text-slate-500">{label}</span>
            </span>
          </Link>
        ))}
      </nav>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <form action="/admin/enquiries" role="search" className="flex min-w-0 flex-1 basis-80 gap-2">
          {show && <input type="hidden" name="show" value={show} />}
          {view && <input type="hidden" name="view" value={view} />}
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">Search enquiries</span>
            <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              key={q}
              type="search"
              name="q"
              defaultValue={q}
              maxLength={60}
              placeholder="Search name, email, phone, product..."
              className={`${input} !pl-11`}
            />
          </label>
          <button type="submit" className={primaryBtn}>
            Search
          </button>
        </form>
        {unread > 0 && <MarkAllRead />}
        <a href={`/api/admin/enquiries${search({ show, q })}`} download className={secondaryBtn}>
          <Download size={17} aria-hidden="true" /> Export CSV
        </a>
      </div>

      <div className="my-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-base text-slate-500">
          {count || 0} {count === 1 ? "enquiry" : "enquiries"}
          {q && (
            <>
              {" "}
              for &quot;{q}&quot; ·{" "}
              <Link href={href({ q: "" })} className="font-semibold text-navy-900 underline hover:text-gold-600">
                Clear search
              </Link>
            </>
          )}
        </p>
        <nav aria-label="View" className="flex gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
          <Link href={href({ view: "grid", n: page })} aria-current={view === "grid" ? "true" : undefined} className={toggle("grid")}>
            <LayoutGrid size={17} aria-hidden="true" /> Grid
          </Link>
          <Link href={href({ view: "table", n: page })} aria-current={view === "table" ? "true" : undefined} className={toggle("table")}>
            <Table2 size={17} aria-hidden="true" /> Table
          </Link>
        </nav>
      </div>

      {items.length === 0 ? (
        <div className={`${panel} py-14 text-center text-slate-500`}>{q || show ? "No enquiries match this filter." : "No enquiries yet."}</div>
      ) : view === "table" ? (
        <Table items={items} />
      ) : view === "grid" ? (
        <Cards items={items} />
      ) : (
        <>
          <div className="xl:hidden">
            <Cards items={items} />
          </div>
          <div className="hidden xl:block">
            <Table items={items} />
          </div>
        </>
      )}

      {(pages > 1 || page > 1) && (
        <div className="mt-6 flex items-center justify-center gap-3">
          {page > 1 && (
            <Link href={href({ n: page - 1 })} className={secondaryBtn}>
              Newer
            </Link>
          )}
          <span className="text-slate-500">
            Page {page} of {pages}
          </span>
          {page < pages && (
            <Link href={href({ n: page + 1 })} className={secondaryBtn}>
              Older
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
