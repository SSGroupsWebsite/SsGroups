// The two ways of listing enquiries. Data is loaded, after the admin check, by the page.
import { CalendarDays, Mail, MapPin, Phone } from "lucide-react";
import EnquiryActions from "./EnquiryActions";
import EnquiryView from "./EnquiryView";
import { SoftWave } from "./Waves";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { smallBtn } from "./ui";
import { telHref, waHref } from "@/lib/format";

export const panel = "rounded-2xl border border-slate-200/70 bg-white shadow-[0_6px_20px_rgba(15,40,90,0.08)]";

const when = (date) =>
  new Date(date).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });

const source = (channel) => (channel === "form" ? "website form" : channel === "email" ? "chose email" : "chose WhatsApp");

const mailHref = (email) => `mailto:${encodeURIComponent(email).replace("%40", "@")}`;

const place = (e) => [e.company, e.country].filter(Boolean).join(", ");

function NewBadge() {
  return <span className="rounded-full bg-gold-400 px-2.5 py-0.5 text-xs font-bold text-navy-950">NEW</span>;
}

function viewProps(e) {
  return {
    id: e.id,
    read: e.is_read,
    name: e.name,
    message: e.message,
    mailHref: mailHref(e.email),
    whatsappHref: e.phone ? waHref(e.phone) : "",
    details: [
      ["Email", e.email],
      ["Phone", e.phone],
      ["Company", e.company],
      ["Country", e.country],
      ["Product", e.product],
      ["Received", `${when(e.created_at)} · ${source(e.channel)}`],
    ],
  };
}

export function Cards({ items }) {
  return (
    <ul className="grid grid-cols-1 items-start gap-4 xl:grid-cols-2">
      {items.map((e) => (
        <li key={e.id} className={`${panel} relative p-4 sm:p-6 ${e.is_read ? "" : "border-l-4 border-l-gold-500"}`}>
          {/* Clipped on its own, so the View window is not cut off by the card */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
            <SoftWave className="right-0 top-1/3 h-1/4 w-2/5 text-gold-400" />
          </span>

          <div className="relative flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="flex flex-wrap items-center gap-3 break-words text-xl font-bold text-navy-950 sm:text-2xl">
                {e.name}
                {!e.is_read && <NewBadge />}
              </h2>
              {place(e) && (
                <p className="mt-1 flex items-center gap-2 text-base text-slate-500">
                  <MapPin size={17} aria-hidden="true" className="shrink-0 text-gold-500" />
                  {place(e)}
                </p>
              )}
            </div>
            <p className="flex items-center gap-2 text-sm text-slate-500">
              <CalendarDays size={17} aria-hidden="true" className="shrink-0 text-navy-900" />
              {when(e.created_at)} · {source(e.channel)}
            </p>
          </div>

          {e.product && (
            <p className="relative mt-4 inline-block rounded-lg bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">{e.product}</p>
          )}
          <p className="relative mt-3 line-clamp-3 whitespace-pre-wrap text-base text-navy-950 [overflow-wrap:anywhere] sm:text-lg">{e.message}</p>

          <div className="relative mt-4 flex flex-wrap gap-x-7 gap-y-2 text-base text-navy-950 sm:text-lg">
            <span className="flex items-center gap-2.5">
              <Mail size={18} aria-hidden="true" className="shrink-0 text-gold-500" />
              <span className="break-all">{e.email}</span>
            </span>
            {e.phone && (
              <a href={telHref(e.phone)} className="flex items-center gap-2.5 hover:text-gold-600">
                <Phone size={18} aria-hidden="true" className="shrink-0 text-gold-500" />
                {e.phone}
              </a>
            )}
          </div>

          <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <EnquiryView {...viewProps(e)} />
              <a href={mailHref(e.email)} className={smallBtn}>
                <Mail size={15} aria-hidden="true" /> Reply by email
              </a>
              {e.phone && (
                <a href={waHref(e.phone)} target="_blank" rel="noopener noreferrer" className={smallBtn}>
                  <span className="text-emerald-500">
                    <WhatsAppIcon size={15} />
                  </span>
                  WhatsApp
                </a>
              )}
            </div>
            <EnquiryActions id={e.id} read={e.is_read} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Table({ items }) {
  const th = "px-4 py-3 text-left text-sm font-semibold uppercase tracking-wider";
  const td = "px-4 py-3 align-top";

  return (
    // Scrolls sideways on narrow screens instead of squeezing the columns.
    <div className={`${panel} overflow-x-auto`}>
      <p className="sticky left-0 px-4 py-2 text-sm text-slate-500 lg:hidden">Swipe sideways to see the whole table.</p>
      <table className="w-full min-w-[60rem] border-collapse text-base">
        <thead className="bg-navy-950 text-white">
          <tr>
            <th scope="col" className={th}>Name</th>
            <th scope="col" className={th}>Product</th>
            <th scope="col" className={th}>Message</th>
            <th scope="col" className={th}>Contact</th>
            <th scope="col" className={th}>Received</th>
            <th scope="col" className={`${th} text-right`}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((e) => (
            <tr key={e.id} className={`border-t border-slate-100 transition hover:bg-slate-50 ${e.is_read ? "" : "bg-gold-300/10"}`}>
              <td className={`${td} border-l-4 ${e.is_read ? "border-l-transparent" : "border-l-gold-500"}`}>
                <p className="flex items-center gap-2 font-semibold text-navy-950">
                  <span className="max-w-44 break-words">{e.name}</span>
                  {!e.is_read && <NewBadge />}
                </p>
                {place(e) && <p className="max-w-52 text-sm text-slate-500">{place(e)}</p>}
              </td>
              <td className={`${td} text-slate-700`}>{e.product || "-"}</td>
              <td className={td}>
                <p className="line-clamp-2 max-w-72 break-words text-slate-700">{e.message}</p>
              </td>
              <td className={td}>
                <a href={mailHref(e.email)} className="block max-w-52 break-all hover:text-gold-600">
                  {e.email}
                </a>
                {e.phone && (
                  <a href={telHref(e.phone)} className="block text-sm text-slate-500 hover:text-gold-600">
                    {e.phone}
                  </a>
                )}
              </td>
              <td className={`${td} text-sm text-slate-500`}>
                <span className="block whitespace-nowrap">{when(e.created_at)}</span>
                {source(e.channel)}
              </td>
              <td className={td}>
                <div className="flex flex-col items-end gap-2">
                  <div className="flex gap-2">
                    <EnquiryView {...viewProps(e)} />
                    <a href={mailHref(e.email)} className={smallBtn} aria-label={`Reply to ${e.name} by email`} title="Reply by email">
                      <Mail size={15} aria-hidden="true" />
                    </a>
                    {e.phone && (
                      <a
                        href={waHref(e.phone)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={smallBtn}
                        aria-label={`WhatsApp ${e.name}`}
                        title="WhatsApp"
                      >
                        <span className="text-emerald-500">
                          <WhatsAppIcon size={15} />
                        </span>
                      </a>
                    )}
                  </div>
                  <EnquiryActions id={e.id} read={e.is_read} compact />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
