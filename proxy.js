// Keeps the admin's Supabase session fresh. Access control itself happens in the
// pages, server actions and API routes (see lib/server/auth.js).
import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";
import { cookieLifetime, SESSION_ONLY } from "./lib/server/sessionCookies";

export async function proxy(request) {
  let response = NextResponse.next({ request });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_Publishable_key;
  if (!url || !key) return response;

  const supabase = createServerClient(url, key, {
    cookieOptions: {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    },
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list, headers) => {
        for (const { name, value } of list) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        const sessionOnly = request.cookies.has(SESSION_ONLY);
        for (const { name, value, options } of list) response.cookies.set(name, value, cookieLifetime(value, options, sessionOnly));
        for (const [k, v] of Object.entries(headers || {})) response.headers.set(k, v);
      },
    },
  });

  try {
    await supabase.auth.getUser();
  } catch (e) {
    console.error("session refresh failed:", e?.message);
  }
  return response;
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
