"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import { ChevronDown, ChevronUp, CircleAlert, Copy, Eye, EyeOff, ExternalLink, LayoutGrid, Package, Pencil, Search, Table2, Trash2 } from "lucide-react";
import { deleteProduct, duplicateProduct, setProductHome, setProductOrder, setProductPublished } from "@/app/admin/actions";
import CardHead from "./CardHead";
import ConfirmButton from "./ConfirmButton";
import Select from "./Select";
import { icons } from "@/lib/icons";
import { card, input, smallBtn, thumb } from "./ui";

/** Shows or hides one product on the website without opening it. */
function VisibilityButton({ id, name, published }) {
  const [pending, start] = useTransition();
  const [error, setError] = useState("");

  const toggle = () =>
    start(async () => {
      setError("");
      try {
        const result = await setProductPublished(id, !published);
        if (!result.ok) setError(result.message);
      } catch {
        setError("Could not reach the server.");
      }
    });

  const Icon = published ? Eye : EyeOff;
  return (
    <>
      <button
        type="button"
        disabled={pending}
        onClick={toggle}
        aria-label={`${name}: ${published ? "visible on the website, click to hide" : "hidden, click to show on the website"}`}
        title={published ? "Click to hide from website" : "Click to show on website"}
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold transition disabled:opacity-50 ${
          published ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200" : "bg-slate-200 text-slate-600 hover:bg-slate-300"
        }`}
      >
        <Icon size={15} aria-hidden="true" />
        {pending ? "Saving..." : published ? "Visible" : "Hidden"}
      </button>
      {error && (
        <span role="alert" className="mt-1 block text-sm font-medium text-red-600">
          {error}
        </span>
      )}
    </>
  );
}

/** On or off for the home page. A hidden product is not on the website at all. */
function HomeSwitch({ id, name, on, published }) {
  const [pending, start] = useTransition();
  const [error, setError] = useState("");

  const toggle = () =>
    start(async () => {
      setError("");
      try {
        const result = await setProductHome(id, !on);
        if (!result.ok) setError(result.message);
      } catch {
        setError("Could not reach the server.");
      }
    });

  return (
    <>
      <button type="button" role="switch" aria-checked={on} aria-label={`Show ${name} on the home page`} disabled={pending} onClick={toggle} className="flex items-center gap-2 disabled:opacity-50">
        <span className={`relative h-6 w-11 shrink-0 rounded-full transition ${on ? "bg-gold-500" : "bg-slate-300"}`}>
          <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? "left-[1.375rem]" : "left-0.5"}`} />
        </span>
        <span className="text-sm font-semibold text-navy-950">{pending ? "..." : on ? "On" : "Off"}</span>
      </button>
      {on && !published && <span className="mt-1 block text-xs font-medium text-amber-700">Product is hidden</span>}
      {error && (
        <span role="alert" className="mt-1 block text-sm font-medium text-red-600">
          {error}
        </span>
      )}
    </>
  );
}

/** The position on the website, saved when the box is left or Enter is pressed. */
function OrderInput({ id, name, value }) {
  const [pending, start] = useTransition();
  const [error, setError] = useState("");

  const save = (e) => {
    const box = e.currentTarget;
    const next = Number(box.value);
    if (box.value.trim() === "" || next === value) {
      box.value = value;
      return;
    }
    start(async () => {
      setError("");
      try {
        const result = await setProductOrder(id, next);
        if (!result.ok) setError(result.message);
      } catch {
        setError("Could not reach the server.");
      }
    });
  };

  return (
    <>
      <input
        key={value}
        type="number"
        min="1"
        step="1"
        defaultValue={value}
        disabled={pending}
        aria-label={`Position of ${name}`}
        onBlur={save}
        onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
        className="w-20 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-base text-navy-900 focus:border-gold-500 focus:outline-none focus:ring-4 focus:ring-gold-400/25 disabled:opacity-50"
      />
      {error && (
        <span role="alert" className="mt-1 block text-sm font-medium text-red-600">
          {error}
        </span>
      )}
    </>
  );
}

function RowActions({ p }) {
  const [pending, start] = useTransition();
  const [error, setError] = useState("");

  const run = (action) =>
    start(async () => {
      setError("");
      try {
        const result = await action(p.id);
        if (result && !result.ok) setError(result.message);
      } catch (e) {
        unstable_rethrow(e); // lets the redirect after deleting go through
        setError("Could not reach the server.");
      }
    });

  return (
    <div className="flex flex-col items-end gap-1">
      <div className="flex justify-end gap-2">
        <Link href={`/admin/products/${p.id}`} className={smallBtn}>
          <Pencil size={15} aria-hidden="true" /> Edit
        </Link>
        {p.published ? (
          <a href={`/products/${p.slug}`} target="_blank" className={smallBtn} aria-label={`View ${p.name} on the website`} title="View on website">
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        ) : (
          // Keeps the buttons lined up: a hidden product has no public page.
          <span aria-hidden="true" className={`${smallBtn} invisible`}>
            <ExternalLink size={15} />
          </span>
        )}
        <button type="button" disabled={pending} onClick={() => run(duplicateProduct)} className={smallBtn} aria-label={`Make a copy of ${p.name}`} title="Make a copy">
          <Copy size={15} aria-hidden="true" />
        </button>
        <ConfirmButton
          label={<Trash2 size={15} aria-hidden="true" />}
          ariaLabel={`Delete ${p.name}`}
          confirmLabel="Sure?"
          disabled={pending}
          onConfirm={() => run(deleteProduct)}
        />
      </div>
      {error && (
        <span role="alert" className="text-sm font-medium text-red-600">
          {error}
        </span>
      )}
    </div>
  );
}

function Table({ items, categories, sort, onSort }) {
  const groupName = Object.fromEntries(categories.map((c) => [c.key, c.name]));
  const th = "px-4 py-3 text-left text-sm font-semibold uppercase tracking-wider";
  const td = "px-4 py-2.5 align-middle";
  const heading = (key, label) => {
    const on = sort.key === key;
    const Icon = sort.down ? ChevronDown : ChevronUp;
    return (
      <th scope="col" className={th} aria-sort={on ? (sort.down ? "descending" : "ascending") : undefined}>
        <button type="button" onClick={() => onSort(key)} className={`flex items-center gap-1 uppercase tracking-wider hover:text-gold-400 ${on ? "text-gold-400" : ""}`}>
          {label}
          {on && <Icon size={15} aria-hidden="true" />}
        </button>
      </th>
    );
  };

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200/70 bg-white shadow-[0_6px_20px_rgba(15,40,90,0.08)]">
      <table className="w-full min-w-[60rem] border-collapse text-base">
        <thead className="bg-navy-950 text-white">
          <tr>
            {heading("name", "Product")}
            {heading("group_key", "Category")}
            <th scope="col" className={th}>Website</th>
            <th scope="col" className={th}>Home page</th>
            {heading("sort_order", "Order")}
            <th scope="col" className={th}>Missing</th>
            <th scope="col" className={`${th} text-right`}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((p) => (
            <tr key={p.id} className="border-t border-slate-100 transition hover:bg-slate-50">
              <td className={td}>
                <Link href={`/admin/products/${p.id}`} className="group flex items-center gap-3">
                  <span className="block h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                    {p.image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={thumb(p.image, 160)} alt="" loading="lazy" className="h-full w-full object-cover" />
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold text-navy-900 group-hover:text-gold-600">{p.name}</span>
                    <span className="block text-sm text-slate-400">/{p.slug}</span>
                  </span>
                </Link>
              </td>
              <td className={`${td} text-slate-700`}>{groupName[p.group_key] || p.group_key}</td>
              <td className={td}>
                <VisibilityButton id={p.id} name={p.name} published={p.published} />
              </td>
              <td className={td}>
                <HomeSwitch id={p.id} name={p.name} on={p.show_home} published={p.published} />
              </td>
              <td className={td}>
                <OrderInput id={p.id} name={p.name} value={p.position} />
              </td>
              <td className={`${td} text-sm`}>
                {p.missing.length ? (
                  <span className="font-medium text-amber-700">{p.missing.join(", ")}</span>
                ) : (
                  <span className="text-slate-400">Nothing</span>
                )}
              </td>
              <td className={td}>
                <RowActions p={p} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Grid({ items, categories, category }) {
  return (
    <div className="space-y-4">
      {categories
        .filter(({ key }) => !category || key === category)
        .map(({ key, name: label, icon }) => {
          const list = items.filter((p) => p.group_key === key);
          if (!list.length) return null;
          return (
            <section key={key} className={card}>
              <CardHead as="h2" icon={icons[icon] || Package} title={label} pill={`${list.length} ${list.length === 1 ? "product" : "products"}`} />
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(13rem,1fr))] sm:gap-4">
                {list.map((p) => (
                  <li key={p.id}>
                    <Link href={`/admin/products/${p.id}`} className="group block overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-gold-500 hover:shadow-lg">
                      <span className="relative block aspect-[4/3] bg-slate-100">
                        {p.image && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={thumb(p.image, 480)} alt="" loading="lazy" className="h-full w-full object-cover" />
                        )}
                        <span className={`absolute left-2 top-2 rounded-full px-2.5 py-0.5 text-xs font-bold shadow ${p.published ? "bg-emerald-500 text-white" : "bg-slate-700 text-white"}`}>
                          {p.published ? "Visible" : "Hidden"}
                        </span>
                      </span>
                      <span className="flex items-center justify-between gap-2 px-2.5 py-2.5 sm:px-3">
                        <span className="min-w-0">
                          <span className="block truncate font-semibold text-navy-900">{p.name}</span>
                          <span className="block truncate text-sm text-slate-400">/{p.slug}</span>
                        </span>
                        <span className="hidden rounded-md bg-slate-100 px-2.5 py-1 text-sm font-semibold text-navy-900 group-hover:bg-gold-400 sm:block">Edit</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
    </div>
  );
}

/** Product list with search and filters. A table on desktop and a grid on smaller screens, until one is picked. */
export default function ProductList({ products: saved, categories }) {
  // Numbered 1, 2, 3... in website order, even if a deleted product left a gap.
  const products = saved.map((p, i) => ({ ...p, position: i + 1 }));
  const [text, setText] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState({ key: "sort_order", down: false });
  const [view, setView] = useState("");

  const needle = text.trim().toLowerCase();
  const matches = {
    "": () => true,
    visible: (p) => p.published,
    hidden: (p) => !p.published,
    incomplete: (p) => p.missing.length > 0,
  };
  const items = products.filter(
    (p) => (!category || p.group_key === category) && matches[status](p) && (!needle || `${p.name} ${p.slug}`.toLowerCase().includes(needle)),
  );
  const rows = [...items].sort((a, b) => {
    const x = a[sort.key];
    const y = b[sort.key];
    const order = typeof x === "number" ? x - y : String(x).localeCompare(String(y));
    return sort.down ? -order : order;
  });
  const onSort = (key) => setSort((s) => ({ key, down: s.key === key && !s.down }));

  const stats = [
    ["", "All products", Package],
    ["visible", "Visible on website", Eye],
    ["hidden", "Hidden", EyeOff],
    ["incomplete", "Something missing", CircleAlert],
  ];

  const toggle = (name) => {
    const on = "bg-navy-950 text-white shadow";
    const off = "text-slate-600 hover:text-navy-950";
    let look = view === name ? on : off;
    // No choice yet: highlight whichever one this screen width is showing.
    if (!view) {
      look =
        name === "grid"
          ? `${on} xl:bg-transparent xl:text-slate-600 xl:shadow-none xl:hover:text-navy-950`
          : `${off} xl:bg-navy-950 xl:text-white xl:shadow xl:hover:text-white`;
    }
    return `flex items-center gap-2 rounded-lg px-4 py-2 text-base font-semibold transition ${look}`;
  };

  return (
    <div className="space-y-4">
      {/* The counts double as filters. */}
      <div role="group" aria-label="Website status" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(([key, label, Icon]) => {
          const on = status === key;
          return (
            <button
              key={label}
              type="button"
              aria-pressed={on}
              onClick={() => setStatus(key)}
              className={`flex items-center gap-3 rounded-2xl border bg-white p-3 text-left shadow-[0_6px_20px_rgba(15,40,90,0.08)] transition hover:border-gold-500 sm:p-4 ${
                on ? "border-gold-500 ring-2 ring-gold-400/40" : "border-slate-200/70"
              }`}
            >
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${on ? "bg-gold-gradient text-navy-950" : "bg-navy-950 text-gold-400"}`}>
                <Icon size={20} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-3xl font-bold leading-tight text-navy-950">{products.filter(matches[key]).length}</span>
                <span className="block text-sm text-slate-500">{label}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <label className="relative min-w-0 flex-1 basis-64">
          <span className="sr-only">Search products</span>
          <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="Search products..." className={`${input} !pl-11`} />
        </label>

        {/* A dropdown stays one line however many categories there are. */}
        <Select
          label="Category"
          value={category}
          onChange={setCategory}
          options={[
            { value: "", label: "All categories", count: products.length },
            ...categories.map((c) => ({ value: c.key, label: c.name, count: products.filter((p) => p.group_key === c.key).length })),
          ]}
          className="w-full sm:w-80"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p role="status" className="text-base text-slate-500">
          Showing {items.length} of {products.length} · {products.filter((p) => p.show_home && p.published).length} on home page
        </p>
        <div role="group" aria-label="View" className="flex gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
          <button type="button" aria-pressed={view === "grid"} onClick={() => setView("grid")} className={toggle("grid")}>
            <LayoutGrid size={17} aria-hidden="true" /> Grid
          </button>
          <button type="button" aria-pressed={view === "table"} onClick={() => setView("table")} className={toggle("table")}>
            <Table2 size={17} aria-hidden="true" /> Table
          </button>
        </div>
      </div>

      {items.length === 0 ? (
        <div className={`${card} py-12 text-center text-slate-500`}>{products.length ? "No products match this search." : "No products yet."}</div>
      ) : view === "table" ? (
        <Table items={rows} categories={categories} sort={sort} onSort={onSort} />
      ) : view === "grid" ? (
        <Grid items={items} categories={categories} category={category} />
      ) : (
        <>
          <div className="xl:hidden">
            <Grid items={items} categories={categories} category={category} />
          </div>
          <div className="hidden xl:block">
            <Table items={rows} categories={categories} sort={sort} onSort={onSort} />
          </div>
        </>
      )}
    </div>
  );
}
