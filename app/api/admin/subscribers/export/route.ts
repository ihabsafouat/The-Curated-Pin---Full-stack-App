import { getNewsletterSubscribers } from "../../../../../db/data";
import { getCurrentUser, roleAtLeast } from "../../../../security/auth";

function csvCell(value: string) { return `"${value.replaceAll('"','""')}"`; }

export async function GET() {
  const user = await getCurrentUser();
  if (!user || !roleAtLeast(user, "editor")) return new Response("Unauthorized", { status: 401 });
  const rows = await getNewsletterSubscribers();
  const csv = ["email,source,subscribed_at", ...rows.map(row => [row.email,row.source,row.created_at].map(csvCell).join(","))].join("\n");
  return new Response(csv, { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": "attachment; filename=the-curated-pin-subscribers.csv", "cache-control": "private, no-store" } });
}
