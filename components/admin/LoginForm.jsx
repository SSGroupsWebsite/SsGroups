"use client";

import { useActionState, useState } from "react";
import { ArrowRight, Eye, EyeOff, LoaderCircle, Lock, Mail } from "lucide-react";
import { login } from "@/app/admin/actions";

const box =
  "flex items-center gap-3 rounded-xl border border-white/20 bg-white/5 px-4 transition focus-within:border-gold-400 focus-within:bg-white/10 focus-within:shadow-[0_0_18px_rgba(217,169,60,0.25)]";
// The autofill classes stop the browser painting a pale background over the dark field.
const field =
  "min-w-0 flex-1 bg-transparent py-3.5 text-base text-white outline-none placeholder:text-white/55 autofill:[-webkit-text-fill-color:#fff] autofill:[transition:background-color_9999s]";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, {});
  const [visible, setVisible] = useState(false);

  return (
    <form action={action} className="mt-6 space-y-4 text-left">
      <div className={box}>
        <Mail size={22} strokeWidth={1.7} aria-hidden="true" className="shrink-0" />
        <label htmlFor="email" className="sr-only">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="username"
          placeholder="Enter your email"
          defaultValue={state.email || ""}
          className={field}
        />
      </div>

      <div className={box}>
        <Lock size={22} strokeWidth={1.7} aria-hidden="true" className="shrink-0" />
        <label htmlFor="password" className="sr-only">
          Password
        </label>
        <input
          id="password"
          name="password"
          type={visible ? "text" : "password"}
          required
          autoComplete="current-password"
          placeholder="Enter your password"
          className={field}
        />
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="-mr-1 shrink-0 rounded-lg p-1.5 text-white/80 hover:text-gold-400"
        >
          {visible ? <Eye size={21} aria-hidden="true" /> : <EyeOff size={21} aria-hidden="true" />}
        </button>
      </div>

      {state.message && (
        <p role="alert" className="rounded-xl border border-red-400/50 bg-red-500/15 px-4 py-3 text-base font-medium text-red-200">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="flex w-full items-center justify-center gap-3 rounded-xl bg-gold-gradient py-3.5 text-lg font-semibold text-navy-950 shadow-[0_0_28px_rgba(217,169,60,0.45)] transition hover:brightness-110 disabled:opacity-70"
      >
        {pending ? <LoaderCircle size={21} className="animate-spin" aria-hidden="true" /> : <Lock size={21} aria-hidden="true" />}
        {pending ? "Signing in..." : "Sign In"}
        {!pending && <ArrowRight size={21} aria-hidden="true" />}
      </button>
    </form>
  );
}
