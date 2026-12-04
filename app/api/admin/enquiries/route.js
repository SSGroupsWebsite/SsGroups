// CSV download of enquiries. Admin only: this is visitors' personal data.
import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/server/auth";
import { cleanSearch, cleanShow, filterEnquiries } from "@/lib/server/enquiries";
import { adminDb } from "@/lib/server/supabase";

const COLUMNS = [
  ["created_at", "Received"],
  ["name", "Name"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["company", "Company"],
  ["country", "Country"],
  ["product", "Product"],
  ["message", "Message"],
  ["channel", "Sent by"],
  ["is_read", "Read"],
];
const BATCH = 1000;
const MAX_ROWS = 10000;

const reply = (message, status) => NextResponse.json({ error: message }, { status });

/**
 * Visitors type these values. A leading = + - @ would run as a formula in a spreadsheet,
 * so such cells get an apostrophe in front.
 */
function cell(value) {
  let text = String(value ?? "");
  if (/^[\s]*[=+\-@]/.test(text) || /^[\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replaceAll('"', '""')}"`;
}

const shown = (row, key) => {
  if (key === "created_at") return new Date(row[key]).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
  if (key === "is_read") return row[key] ? "Yes" : "No";
  return row[key];
};

export async function GET(request) {
  if (!(await getAdmin())) return reply("Please sign in again.", 401);

  const params = request.nextUrl.searchParams;
  const filters = { show: cleanShow(params.get("show")), q: cleanSearch(params.get("q")) };

  try {
    const rows = [];
    while (rows.length < MAX_ROWS) {
      const query = adminDb()
        .from("enquiries")
        .select(COLUMNS.map(([key]) => key).join(", "))
        .order("created_at", { ascending: false })
        .order("id")
        .range(rows.length, rows.length + BATCH - 1);
      const { data, error } = await filterEnquiries(query, filters);
      if (error && error.code !== "PGRST103") throw error;
      if (!data?.length) break;
      rows.push(...data);
    }

    const lines = [COLUMNS.map(([, title]) => cell(title)), ...rows.map((row) => COLUMNS.map(([key]) => cell(shown(row, key))))];
    // The leading mark makes Excel read the file as UTF-8.
    const csv = `\uFEFF${lines.map((line) => line.join(",")).join("\r\n")}`;

    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="enquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (e) {
    console.error("enquiry export failed:", e?.message);
    return reply("Could not export. Please try again.", 502);
  }
}
