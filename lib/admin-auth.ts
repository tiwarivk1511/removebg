import "server-only";

import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export async function authorizeAdminRequest(request: Request) {
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) {
    return {
      error: NextResponse.json({ error: "Admin authentication required" }, { status: 401 }),
    };
  }

  const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey =
    process.env.SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error("Supabase authentication is not configured.");
  }

  const authClient = createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: authData, error: authError } = await authClient.auth.getUser(token);
  if (authError || !authData.user?.email) {
    return {
      error: NextResponse.json({ error: "Admin session is invalid" }, { status: 401 }),
    };
  }

  const client = getSupabaseAdmin();
  const { data: adminUser, error: adminUserError } = await client
    .from("admin_users")
    .select("active")
    .eq("email", authData.user.email)
    .maybeSingle();
  if (adminUserError) throw adminUserError;
  if (!adminUser?.active) {
    return {
      error: NextResponse.json({ error: "Admin access is required" }, { status: 403 }),
    };
  }

  return { client };
}
