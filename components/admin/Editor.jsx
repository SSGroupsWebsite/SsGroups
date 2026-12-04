"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { unstable_rethrow, useRouter } from "next/navigation";
import { CircleAlert, CircleCheck, Image as ImageIcon, Images, ListOrdered, LoaderCircle, MousePointerClick, Palette, PenLine, Phone, RefreshCw, Route, Save, Search, TextQuote } from "lucide-react";
import { arrange } from "@/lib/content/layout";
import { Control, FieldSet } from "./Fields";
import CardHead from "./CardHead";
import ConfirmButton from "./ConfirmButton";
import ProductLayout from "./ProductLayout";
import { cardPreviews } from "./SettingsPreviews";
import ThemeColors from "./ThemeColors";
import { card, primaryBtn, secondaryBtn } from "./ui";

/** Types that get a card of their own, with the icon and hint shown in its heading. */
const OWN = {
  list: [ListOrdered, "Drag to reorder"],
  strings: [TextQuote, "Drag to reorder lines"],
  images: [Images, "The first picture is shown first"],
  group: [PenLine, ""],
  // The section list draws its own heading.
  sections: null,
};

/** Heading for a card that holds several plain fields. */
function plainHead(fields) {
  if (fields.every((f) => f.type === "color")) return [Palette, "Colours"];
  if (fields.every((f) => f.type === "image")) return [ImageIcon, "Pictures"];
  return [PenLine, fields.some((f) => f.type === "image") ? "Text & Pictures" : "Details"];
}

/** Icons of the named cards set in the schema; others get the pencil. */
const CARD_ICONS = {
  "Brand and logo": ImageIcon,
  "Contact details": Phone,
  "Google search and sharing": Search,
  Buttons: MousePointerClick,
  "Path line under page titles": Route,
};

/** Fields naming a card go together. Otherwise plain fields share one card and every list or group gets its own. */
function toCards(fields) {
  const cards = [];
  for (const f of fields) {
    if (f.card) {
      const named = cards.find((c) => c.title === f.card);
      if (named) named.fields.push(f);
      else cards.push({ own: false, title: f.card, fields: [f] });
      continue;
    }
    const own = f.type in OWN;
    const last = cards[cards.length - 1];
    if (!own && last && !last.own && !last.title) last.fields.push(f);
    else cards.push({ own, fields: [f] });
  }
  return cards;
}

/**
 * fields       - from the schema
 * initial      - current values
 * action       - server action receiving the values
 * deleteAction - optional server action that deletes this record and redirects
 * createBase   - for new records: open `${createBase}/${id}` after the first save
 * viewHref     - public page showing this content; "{slug}" is replaced
 * layout       - "product" arranges the product form in two columns
 */
export default function Editor({ fields, initial, action, deleteAction, createBase, viewHref, layout, onDirtyChange }) {
  const router = useRouter();
  const [data, setData] = useState(initial);
  const [dirty, setDirty] = useState(false);
  const [status, setStatus] = useState(null);
  const [pending, start] = useTransition();
  const version = useRef(0);

  useEffect(() => {
    onDirtyChange?.(dirty);
    // Report only when the state changes, not when the parent passes a new function.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dirty]);

  const change = (next) => {
    version.current += 1;
    setData(next);
    setDirty(true);
    setStatus(null);
  };

  const save = useCallback(() => {
    const sent = version.current;
    start(async () => {
      try {
        const result = await action(data);
        setStatus(result);
        if (!result.ok) return;
        // Only replace the form if nothing was typed while saving.
        if (version.current === sent) {
          if (result.data) setData(result.data);
          setDirty(false);
        }
        if (createBase && result.id) router.replace(`${createBase}/${result.id}`);
        else router.refresh();
      } catch {
        setStatus({ ok: false, message: "Could not reach the server. Your changes are still here." });
      }
    });
  }, [action, data, createBase, router]);

  const remove = () =>
    start(async () => {
      try {
        setDirty(false);
        const result = await deleteAction();
        if (result && !result.ok) setStatus(result);
      } catch (e) {
        unstable_rethrow(e); // lets the redirect after deleting go through
        setStatus({ ok: false, message: "Could not reach the server." });
      }
    });

  // Warn before leaving with unsaved changes, and let Ctrl+S save.
  useEffect(() => {
    const onLeave = (e) => dirty && e.preventDefault();
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        // With several sections open, only the changed ones are saved.
        if (dirty && !pending) save();
      }
    };
    window.addEventListener("beforeunload", onLeave);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("beforeunload", onLeave);
      window.removeEventListener("keydown", onKey);
    };
  }, [dirty, pending, save]);

  const publicHref = viewHref?.replace("{slug}", data.slug || "");
  // A part made of a single group shows that group's fields directly.
  const only = fields.length === 1 && fields[0].type === "group" ? fields[0] : null;
  // "Reset to default" is offered only for section order: resetting text would throw work away.
  const resettable = fields.every((f) => f.type === "sections");
  const reset = () =>
    change({ ...data, ...Object.fromEntries(fields.map((f) => [f.name, arrange([], f.options.map((o) => o.id))])) });

  const colours = fields.every((f) => f.type === "color");

  return (
    <div className="space-y-4">
      {colours && <ThemeColors fields={fields} data={data} change={change} />}
      {layout === "product" && <ProductLayout fields={fields} data={data} change={change} />}
      {only && (
        <section className={card}>
          <CardHead icon={plainHead(only.fields)[0]} title={plainHead(only.fields)[1]} />
          <FieldSet fields={only.fields} value={data[only.name] || {}} onChange={(v) => change({ ...data, [only.name]: v })} />
        </section>
      )}
      {!only &&
        !layout &&
        !colours &&
        toCards(fields).map(({ own, title: named, fields: group }) => {
          const [field] = group;
          const set = (v) => change({ ...data, [field.name]: v });
          if (!own) {
            const [icon, title] = named ? [CARD_ICONS[named] || PenLine, named] : plainHead(group);
            const Preview = cardPreviews[named];
            return (
              <section key={field.name} className={card}>
                <CardHead icon={icon} title={title} />
                {Preview && <Preview data={data} />}
                <FieldSet fields={group} value={data} onChange={change} />
              </section>
            );
          }
          const head = OWN[field.type];
          return (
            <section key={field.name} className={card}>
              {head && <CardHead icon={head[0]} title={field.label} pill={head[1]} />}
              {field.type === "group" ? (
                <FieldSet fields={field.fields} value={data[field.name] || {}} onChange={set} />
              ) : (
                <Control field={field} value={data[field.name]} onChange={set} />
              )}
            </section>
          );
        })}

      <div className="sticky bottom-2 z-30 flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-xl shadow-slate-400/30 sm:bottom-4 sm:gap-3 sm:px-4">
        <button type="button" onClick={save} disabled={pending} className={`${primaryBtn} sm:px-7`}>
          {pending ? <LoaderCircle size={18} className="animate-spin" /> : <Save size={18} />}
          {pending ? "Saving..." : "Save Changes"}
        </button>
        {resettable && (
          <button type="button" onClick={reset} disabled={pending} className={secondaryBtn}>
            <RefreshCw size={18} aria-hidden="true" />
            Reset to Default
          </button>
        )}
        {publicHref && !createBase && (
          <Link href={publicHref} target="_blank" className={secondaryBtn}>
            View on website
          </Link>
        )}
        <p role="status" className="flex flex-1 justify-end text-sm font-medium empty:hidden sm:min-w-40 sm:text-base">
          {status ? (
            <span className={`flex items-center gap-2 ${status.ok ? "text-emerald-700" : "text-red-600"}`}>
              {status.ok ? <CircleCheck size={18} /> : <CircleAlert size={18} />}
              {status.message}
            </span>
          ) : dirty ? (
            <span className="text-amber-600">You have unsaved changes.</span>
          ) : (
            <span className="hidden items-center gap-2 text-sm text-slate-600 sm:flex">
              <CircleCheck size={19} aria-hidden="true" className="shrink-0 fill-emerald-500 text-white" />
              Saved changes show on your website.
            </span>
          )}
        </p>
        {deleteAction && <ConfirmButton label="Delete" confirmLabel="Click again to delete for good" disabled={pending} onConfirm={remove} />}
      </div>
    </div>
  );
}
