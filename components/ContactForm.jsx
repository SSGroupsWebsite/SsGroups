"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Building2, Layers, Mail, MapPin, MessageSquare, Phone, Send, User } from "lucide-react";
import { submitEnquiry } from "@/app/(site)/contact/actions";
import { ENQUIRY_MAX as MAX, enquiryErrors } from "@/lib/content/enquiry";

const initial = {
  name: "",
  email: "",
  phone: "",
  company: "",
  country: "",
  product: "",
  message: "",
};

const input =
  "w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-11 pr-3 text-[1rem] text-navy-900 sm:py-3 sm:pl-12 sm:pr-4 sm:text-lg transition placeholder:text-slate-400 hover:border-slate-300 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-gold-400/30";
const label = "block text-base font-semibold text-navy-900";

/** Input wrapper with an icon on its left side. */
function Field({ icon: Icon, top = false, children }) {
  return (
    <div className="relative mt-1.5">
      <Icon
        aria-hidden="true"
        size={19}
        className={`pointer-events-none absolute left-3.5 text-slate-500 sm:left-4 ${top ? "top-4" : "top-1/2 -translate-y-1/2"}`}
      />
      {children}
    </div>
  );
}

export default function ContactForm({ productNames = [], title, text, note, labels: f = {} }) {
  const [v, setV] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [trap, setTrap] = useState("");
  const [sending, setSending] = useState(false);

  // Pre-select a product when arriving from a product page (?product=slug).
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("product");
    if (!slug) return;
    const match = productNames.find((p) => p.slug === slug);
    if (match) setV((s) => ({ ...s, product: match.name }));
  }, [productNames]);

  const set = (key) => (e) => setV((s) => ({ ...s, [key]: e.target.value.slice(0, MAX[key]) }));

  const send = () => {
    const errs = enquiryErrors(v);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus(null);
    setSending(true);
    submitEnquiry({ ...v, hp_field: trap })
      .then((result) => {
        setStatus(result);
        // Clear the form once the enquiry is saved.
        if (result.ok) setV(initial);
      })
      .catch(() => setStatus({ ok: false, message: "We could not record your enquiry. Please try again or contact us directly." }))
      .finally(() => setSending(false));
  };

  const err = (id) =>
    errors[id] ? (
      <p id={`${id}-err`} role="alert" className="mt-2 text-lg font-medium text-red-600">
        {errors[id]}
      </p>
    ) : null;

  const aria = (id) => ({
    "aria-invalid": errors[id] ? "true" : undefined,
    "aria-describedby": errors[id] ? `${id}-err` : undefined,
  });

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (!sending) send();
      }}
      className="relative overflow-hidden rounded-3xl bg-white p-4 text-navy-900 shadow-2xl shadow-black/40 sm:rounded-[2rem] sm:p-10"
    >
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-gold-gradient" />
      <div className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 sm:mt-1 sm:items-start sm:gap-x-4">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-gradient text-navy-950 shadow-lg shadow-gold-600/30 sm:row-span-2 sm:h-14 sm:w-14 sm:rounded-2xl">
          <Send strokeWidth={1.8} className="h-5 w-5 sm:h-[26px] sm:w-[26px]" />
        </span>
        <h2 className="text-3xl font-bold leading-tight sm:text-4xl">{title}</h2>
        <p className="col-span-2 mt-3 text-lg text-slate-600 sm:col-span-1 sm:col-start-2 sm:mt-1.5 sm:max-w-md">{text}</p>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:mt-7 sm:grid-cols-2 sm:gap-5">
        <div>
          <label htmlFor="name" className={label}>{f.nameLabel}</label>
          <Field icon={User}>
            <input id="name" name="name" autoComplete="name" placeholder={f.namePlaceholder} value={v.name} onChange={set("name")} className={input} {...aria("name")} />
          </Field>
          {err("name")}
        </div>
        <div>
          <label htmlFor="email" className={label}>{f.emailLabel}</label>
          <Field icon={Mail}>
            <input id="email" name="email" type="email" autoComplete="email" placeholder={f.emailPlaceholder} value={v.email} onChange={set("email")} className={input} {...aria("email")} />
          </Field>
          {err("email")}
        </div>
        <div>
          <label htmlFor="phone" className={label}>{f.phoneLabel}</label>
          <Field icon={Phone}>
            <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder={f.phonePlaceholder} value={v.phone} onChange={set("phone")} className={input} {...aria("phone")} />
          </Field>
          {err("phone")}
        </div>
        <div>
          <label htmlFor="company" className={label}>{f.companyLabel}</label>
          <Field icon={Building2}>
            <input id="company" name="company" autoComplete="organization" placeholder={f.companyPlaceholder} value={v.company} onChange={set("company")} className={input} />
          </Field>
        </div>
        <div>
          <label htmlFor="country" className={label}>{f.countryLabel}</label>
          <Field icon={MapPin}>
            <input id="country" name="country" autoComplete="country-name" placeholder={f.countryPlaceholder} value={v.country} onChange={set("country")} className={input} />
          </Field>
        </div>
        <div>
          <label htmlFor="product" className={label}>{f.productLabel}</label>
          <Field icon={Layers}>
            <select id="product" name="product" value={v.product} onChange={set("product")} className={input}>
              <option value="">{f.productSelect}</option>
              {productNames.map((p) => (
                <option key={p.slug} value={p.name}>{p.name}</option>
              ))}
              <option value="Other">{f.productOther}</option>
            </select>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>{f.messageLabel}</label>
          <Field icon={MessageSquare} top>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={v.message}
              onChange={set("message")}
              placeholder={f.messagePlaceholder}
              className={input}
              {...aria("message")}
            />
          </Field>
          {err("message")}
        </div>
      </div>

      {/* Bot trap: off screen and skipped by keyboard and screen readers */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="hp_field">Leave this empty</label>
        <input id="hp_field" name="hp_field" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-4">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gold-gradient px-6 py-3.5 text-lg sm:px-10 font-semibold text-navy-950 shadow-lg shadow-gold-600/25 transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60"
        >
          <Send size={20} />
          {sending ? f.sending : f.submit}
          <ArrowRight size={19} />
        </button>
      </div>

      <p
        role="status"
        className={status ? `mt-5 text-lg font-semibold ${status.ok ? "text-emerald-700" : "text-red-600"}` : "sr-only"}
      >
        {status?.ok ? f.success || status.message : status?.message}
      </p>
      {note && <p className="mt-4 text-base text-slate-500">{note}</p>}
    </form>
  );
}
