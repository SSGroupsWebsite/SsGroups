import "server-only";
import { saveSection } from "@/app/admin/actions";
import { adminDb } from "./supabase";
import { getSection } from "@/lib/content/schema";
import { defaultContent } from "@/lib/content/defaults";

/** Fields, current values and save action for each part. Only call after requireAdmin. */
export async function loadParts(parts) {
  const keys = [...new Set(parts.map((p) => p.key))];
  const { data, error } = await adminDb().from("site_content").select("key, data").in("key", keys);
  // Never show the defaults after a failed load: saving them would overwrite real content.
  if (error) throw new Error("Could not load the content");
  const stored = Object.fromEntries(data.map((r) => [r.key, r.data]));

  return parts.map(({ id, title, help, key, names }) => {
    const all = getSection(key).fields;
    const fields = names ? all.filter((f) => names.includes(f.name)) : all;
    const values = { ...defaultContent[key], ...stored[key] };
    return {
      id,
      title,
      help,
      fields,
      initial: Object.fromEntries(fields.map((f) => [f.name, values[f.name]])),
      action: saveSection.bind(null, key, names),
    };
  });
}
