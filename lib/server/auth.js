import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { adminDb, sessionClient } from "./supabase";

/** The signed-in user, only if they are listed in the admins table. */
export const getAdmin = cache(async () => {
  // Outside the try block so Next.js knows this is a per-request page.
  await cookies();
  try {
    const supabase = await sessionClient();
    // getUser() verifies the token with Supabase (cookies alone are not trusted).
    const { data, error } = await supabase.auth.getUser();
    if (error || !data?.user) return null;

    const { data: row } = await adminDb()
      .from("admins")
      .select("user_id")
      .eq("user_id", data.user.id)
      .maybeSingle();

    return row ? data.user : null;
  } catch (e) {
    console.error("admin check failed:", e?.message);
    return null;
  }
});

export async function requireAdmin() {
  const user = await getAdmin();
  if (!user) redirect("/admin/login");
  return user;
}
