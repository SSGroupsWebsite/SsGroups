"use client";

import { primaryBtn } from "@/components/admin/ui";

export default function AdminError({ reset }) {
  return (
    <div className="rounded-2xl border border-red-200 bg-white p-8 text-center">
      <h1 className="text-3xl font-bold text-navy-900">Something went wrong</h1>
      <p className="mt-2 text-slate-500">Could not load this page. Check the internet connection and try again.</p>
      <button type="button" onClick={reset} className={`${primaryBtn} mt-5`}>
        Try again
      </button>
    </div>
  );
}
