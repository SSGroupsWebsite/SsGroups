import "server-only";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { env } from "./env";
import { cookieLifetime, SESSION_ONLY } from "./sessionCookies";

const noSession = { auth: { persistSession: false, autoRefreshToken: false } };

/** Read-only public client: row level security applies. */
export function publicDb() {
  if (!env.supabaseUrl || !env.supabasePublishableKey) return null;
  return createClient(env.supabaseUrl, env.supabasePublishableKey, noSession);
}

/** Full-access client. Only use after requireAdmin / getAdmin, or for the checked enquiry insert. */
export function adminDb() {
  if (!env.supabaseUrl || !env.supabaseSecretKey) throw new Error("Supabase is not configured");
  return createClient(env.supabaseUrl, env.supabaseSecretKey, noSession);
}

/** Client bound to the signed-in user's cookies. Session cookies are httpOnly. */
export async function sessionClient() {
  const store = await cookies();
  return createServerClient(env.supabaseUrl, env.supabasePublishableKey, {
    cookieOptions: {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    },
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          const sessionOnly = store.has(SESSION_ONLY);
          for (const { name, value, options } of list) store.set(name, value, cookieLifetime(value, options, sessionOnly));
        } catch {
          // Server Components cannot set cookies; proxy.js refreshes the session.
        }
      },
    },
  });
}
