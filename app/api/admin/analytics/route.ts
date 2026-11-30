import { NextResponse } from "next/server";
import { fetchAdminStats, fetchSeoMetricsData } from "@/lib/supabase";

export const dynamic = "force-static";

export async function GET(request: Request) {
  try {
    const timeRange = new URL(request.url).searchParams.get("timeRange") || "All Time";
    const [stats, seo] = await Promise.all([
      fetchAdminStats(timeRange),
      fetchSeoMetricsData(),
    ]);

    return NextResponse.json({
      stats,
      seo,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to load admin analytics";
    console.error("Admin analytics API error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
