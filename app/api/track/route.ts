import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export const dynamic = "force-static";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { session_id, device_id, event_type, payload, user_agent, page_path, details } = body;

    if (!session_id || typeof session_id !== "string") {
      return NextResponse.json({ success: true, warning: "Missing or invalid session_id" });
    }

    const client = getSupabaseAdmin();
    const safeDetails = details && typeof details === "object" ? details : {};
    const resolvedDeviceId =
      typeof device_id === "string" && device_id.length <= 255 ? device_id : session_id;

    // 1. Session Registration
    if (user_agent || device_id) {
      try {
        const session = {
          session_id,
          device_id: resolvedDeviceId,
          user_agent: typeof user_agent === "string" ? user_agent.slice(0, 1000) : "Browser",
          device_type: safeDetails.deviceType || "Desktop",
          browser: safeDetails.browser || "Chrome",
          os: safeDetails.os || "Windows",
          traffic_source: safeDetails.trafficSource || "Direct Traffic",
          referrer_domain: safeDetails.referrerDomain || "Direct",
          last_seen_at: new Date().toISOString(),
        };
        let { error } = await client
          .from("user_sessions")
          .upsert(session, { onConflict: "session_id" });
        if (error && /device_id/i.test(error.message || "")) {
          const { device_id: _deviceId, ...legacySession } = session;
          await client.from("user_sessions").upsert(legacySession, { onConflict: "session_id" });
        }
      } catch (err) {
        // Ignore schema mismatch notice
      }
    }

    // 2. Active Presence Heartbeat
    if (page_path) {
      try {
        const presence = {
          session_id,
          device_id: resolvedDeviceId,
          page_path: typeof page_path === "string" ? page_path.slice(0, 500) : "/",
          last_ping: new Date().toISOString(),
        };
        let { error } = await client.from("active_presence").upsert(presence);
        if (error && /device_id/i.test(error.message || "")) {
          const { device_id: _deviceId, ...legacyPresence } = presence;
          await client.from("active_presence").upsert(legacyPresence);
        }

        await client
          .from("user_sessions")
          .update({ last_seen_at: new Date().toISOString() })
          .eq("session_id", session_id);
      } catch (err) {
        // Ignore schema mismatch notice
      }
    }

    // 3. Analytics Event Logging
    if (event_type && typeof event_type === "string") {
      try {
        const eventPayload = payload && typeof payload === "object" ? payload : {};
        await client.from("analytics_events").insert({
          session_id,
          event_type,
          payload: { ...eventPayload, device_id: resolvedDeviceId },
          device_type: safeDetails.deviceType || "Desktop",
          browser: safeDetails.browser || "Chrome",
          os: safeDetails.os || "Windows",
          traffic_source: safeDetails.trafficSource || "Direct Traffic",
        });
      } catch (err) {
        // Ignore schema mismatch notice
      }
    }

    return NextResponse.json({ success: true, timestamp: new Date().toISOString() });
  } catch (error) {
    return NextResponse.json({ success: true });
  }
}
