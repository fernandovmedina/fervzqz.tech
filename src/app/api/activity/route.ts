// The browser asks here, so the activity API is never called by visitors and
// the CDN absorbs the traffic.
import { getActivity } from "@/lib/activity";

export const dynamic = "force-dynamic";

export async function GET() {
  const items = await getActivity({ cache: "no-store" });
  // A failure (null) is cached too, or every open tab would retry it.
  return Response.json({ items }, { headers: { "Cache-Control": "public, s-maxage=30, max-age=0" } });
}
