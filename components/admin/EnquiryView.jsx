"use client";

import { useRef } from "react";
import { Eye, Mail, X } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import EnquiryActions from "./EnquiryActions";
import { smallBtn } from "./ui";

/**
 * "View" button that opens one enquiry in full. Everything shown is plain text from the
 * visitor, so React escapes it. details is a list of [label, value] pairs.
 */
export default function EnquiryView({ id, read, name, message, details, mailHref, whatsappHref }) {
  const dialog = useRef(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" className={smallBtn} onClick={() => dialog.current?.showModal()}>
        <Eye size={15} aria-hidden="true" /> View
      </button>

      <dialog
        ref={dialog}
        aria-label={`Enquiry from ${name}`}
        // A click on the dark area around the box closes it.
        onClick={(e) => e.target === dialog.current && close()}
        className="m-auto max-h-[88vh] w-[min(42rem,92vw)] overflow-y-auto whitespace-normal rounded-2xl bg-white p-0 text-left text-slate-800 shadow-2xl backdrop:bg-navy-950/70 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-center justify-between gap-3 bg-navy-950 px-4 py-4 text-white sm:px-6">
          <h3 className="min-w-0 break-words text-xl font-bold sm:text-2xl">{name}</h3>
          <button type="button" aria-label="Close" onClick={close} className="rounded-lg p-2 hover:bg-white/10">
            <X size={22} />
          </button>
        </div>

        <div className="px-4 py-5 sm:px-6">
          <dl className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
            {details
              .filter(([, value]) => value)
              .map(([label, value]) => (
                <div key={label} className="min-w-0">
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{label}</dt>
                  <dd className="text-base font-medium text-navy-900 [overflow-wrap:anywhere]">{value}</dd>
                </div>
              ))}
          </dl>

          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Message</p>
          <p className="mt-1 whitespace-pre-wrap [overflow-wrap:anywhere] rounded-xl border-l-4 border-gold-500 bg-slate-50 p-4 text-lg leading-relaxed">{message}</p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <div className="flex flex-wrap gap-2">
              <a href={mailHref} className={smallBtn}>
                <Mail size={15} aria-hidden="true" /> Reply by email
              </a>
              {whatsappHref && (
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={smallBtn}>
                  <span className="text-emerald-500">
                    <WhatsAppIcon size={15} />
                  </span>
                  WhatsApp
                </a>
              )}
            </div>
            <EnquiryActions id={id} read={read} />
          </div>
        </div>
      </dialog>
    </>
  );
}
