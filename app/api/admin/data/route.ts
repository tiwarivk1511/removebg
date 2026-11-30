import { NextResponse } from "next/server";
import { authorizeAdminRequest } from "@/lib/admin-auth";

export const dynamic = "force-static";

const resources = {
  feedbacks: { table: "user_feedback", orderBy: "created_at", limit: 50 },
  users: { table: "admin_users", orderBy: "created_at" },
  enquiries: { table: "admin_enquiries", orderBy: "created_at" },
  subscriptions: { table: "admin_subscriptions", orderBy: "created_at" },
  seo: { table: "seo_metrics", orderBy: "updated_at", limit: 1 },
} as const;

export async function GET(request: Request) {
  try {
    const authorization = await authorizeAdminRequest(request);
    if ("error" in authorization) return authorization.error;

    const resource = new URL(request.url).searchParams.get("resource");
    if (!resource || !(resource in resources)) {
      return NextResponse.json({ error: "Unsupported admin data resource" }, { status: 400 });
    }

    const config = resources[resource as keyof typeof resources];
    let query = authorization.client
      .from(config.table)
      .select("*")
      .order(config.orderBy, { ascending: false });
    if ("limit" in config) query = query.limit(config.limit);

    const { data, error } = await query;
    if (error) throw error;

    return NextResponse.json({ data: data || [] }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to load admin data";
    console.error("Admin data API error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
