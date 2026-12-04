"use server";
// Public on purpose: visitors are not signed in. Everything from the browser is re-checked
// here, and the database function applies the spam limits.
import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { cleanEnquiry, enquiryErrors } from "@/lib/content/enquiry";
import { env } from "@/lib/server/env";
import { adminDb } from "@/lib/server/supabase";

const RECEIVED = { ok: true, message: "Thank you. We have received your enquiry." };
const NOT_SAVED = {
  ok: false,
  message: "We could not record your enquiry. Please try again later or contact us directly.",
};

/** A keyed fingerprint of the sender's address for rate limiting. The address is not stored. */
async function senderHash() {
  const h = await headers();
  const ip = h.get("x-real-ip") || h.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  return createHmac("sha256", env.supabaseSecretKey).update(ip).digest("hex").slice(0, 32);
}

export async function submitEnquiry(input) {
  // Hidden field that people never see; bots fill it in. Pretend it worked.
  if (input?.hp_field) return RECEIVED;

  const v = cleanEnquiry(input);
  if (Object.keys(enquiryErrors(v)).length) return NOT_SAVED;

  try {
    const { data, error } = await adminDb().rpc("submit_enquiry", {
      p_name: v.name,
      p_email: v.email,
      p_phone: v.phone,
      p_company: v.company,
      p_country: v.country,
      p_product: v.product,
      p_message: v.message,
      p_channel: "form",
      p_sender: await senderHash(),
    });
    if (error) throw error;
    return data === "limited" ? NOT_SAVED : RECEIVED;
  } catch (e) {
    console.error("enquiry save failed:", e?.message);
    return NOT_SAVED;
  }
}
