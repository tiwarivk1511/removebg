import { registerSessionInDb, sendHeartbeatToDb, logEventToDb, supabase } from "@/lib/supabase";

const SESSION_KEY = "removebg_tab_session_id";
const DEVICE_KEY = "removebg_device_fingerprint_id";

export function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return "server-side";

  // Use sessionStorage so every browser tab/window gets a distinct session ID
  let sessionId = sessionStorage.getItem(SESSION_KEY);
  if (!sessionId) {
    sessionId = "sess_" + Math.random().toString(36).substring(2, 10) + "_" + Date.now().toString(36);
    sessionStorage.setItem(SESSION_KEY, sessionId);
  }
  return sessionId;
}

export function getOrCreateDeviceId(): string {
  if (typeof window === "undefined") return "server-device";

  let deviceId = localStorage.getItem(DEVICE_KEY);
  if (!deviceId) {
    deviceId = "dev_" + Date.now().toString(36) + "_" + Math.random().toString(36).substring(2, 10);
    localStorage.setItem(DEVICE_KEY, deviceId);
  }
  return deviceId;
}

export function detectCountryFromBrowser(): { country: string; code: string } {
  if (typeof window === "undefined") return { country: "India", code: "IN" };

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toUpperCase();

    if (tz.includes("Kolkata") || lang.endsWith("IN")) return { country: "India", code: "IN" };
    if (tz.includes("New_York") || tz.includes("Chicago") || tz.includes("Los_Angeles") || lang.endsWith("US")) return { country: "United States", code: "US" };
    if (tz.includes("London") || lang.endsWith("GB")) return { country: "United Kingdom", code: "GB" };
    if (tz.includes("Seoul") || lang.endsWith("KR")) return { country: "South Korea", code: "KR" };
    if (tz.includes("Tokyo") || lang.endsWith("JP")) return { country: "Japan", code: "JP" };
    if (tz.includes("Berlin") || lang.endsWith("DE")) return { country: "Germany", code: "DE" };
    if (tz.includes("Paris") || lang.endsWith("FR")) return { country: "France", code: "FR" };
    if (tz.includes("Sydney") || tz.includes("Melbourne") || lang.endsWith("AU")) return { country: "Australia", code: "AU" };
    if (tz.includes("Toronto") || tz.includes("Vancouver") || lang.endsWith("CA")) return { country: "Canada", code: "CA" };
    if (tz.includes("Sao_Paulo") || lang.endsWith("BR")) return { country: "Brazil", code: "BR" };
    if (tz.includes("Dubai") || lang.endsWith("AE")) return { country: "United Arab Emirates", code: "AE" };
  } catch (e) {}

  return { country: "India", code: "IN" };
}

export function detectDeviceDetails() {
  if (typeof window === "undefined") {
    return {
      deviceType: "Desktop",
      browser: "Chrome",
      os: "Windows",
      trafficSource: "Direct Traffic",
      referrerDomain: "Direct",
      country: "India",
      countryCode: "IN",
    };
  }

  const ua = navigator.userAgent;
  const ref = document.referrer;
  const locationInfo = detectCountryFromBrowser();

  // 1. Device Type
  let deviceType = "Desktop";
  if (/mobile/i.test(ua)) deviceType = "Mobile";
  if (/tablet|ipad/i.test(ua)) deviceType = "Tablet";

  // 2. Browser (Check Edge, Opera, Brave FIRST because Chromium browsers include "Chrome" in user agent)
  let browser = "Chrome";
  if (/edg|edga|edgios|edge/i.test(ua)) browser = "Edge";
  else if (/opr|opera/i.test(ua)) browser = "Opera";
  else if (/brave/i.test(ua) || (typeof navigator !== "undefined" && (navigator as any).brave)) browser = "Brave";
  else if (/vivaldi/i.test(ua)) browser = "Vivaldi";
  else if (/chrome|crios|crmo/i.test(ua)) browser = "Chrome";
  else if (/safari/i.test(ua)) browser = "Safari";
  else if (/firefox|fxios/i.test(ua)) browser = "Firefox";

  // 3. Operating System
  let os = "Windows";
  if (/win/i.test(ua)) os = "Windows";
  else if (/mac/i.test(ua) && !/iphone|ipad|ipod/i.test(ua)) os = "macOS";
  else if (/iphone|ipad|ipod/i.test(ua)) os = "iOS";
  else if (/android/i.test(ua)) os = "Android";
  else if (/linux/i.test(ua)) os = "Linux";

  // 4. Traffic Source & Referrer
  let trafficSource = "Direct Traffic";
  let referrerDomain = "Direct";

  if (ref) {
    try {
      const url = new URL(ref);
      referrerDomain = url.hostname;

      if (/google\./i.test(ref)) trafficSource = "Google Organic Search";
      else if (/bing\./i.test(ref)) trafficSource = "Bing Search";
      else if (/naver\./i.test(ref)) trafficSource = "Naver Search";
      else if (/yahoo\./i.test(ref)) trafficSource = "Yahoo Search";
      else if (/facebook\.com|fb\.me/i.test(ref)) trafficSource = "Facebook";
      else if (/t\.co|twitter\.com|x\.com/i.test(ref)) trafficSource = "Twitter/X";
      else if (/instagram\.com/i.test(ref)) trafficSource = "Instagram";
      else if (/linkedin\.com/i.test(ref)) trafficSource = "LinkedIn";
      else if (/reddit\.com/i.test(ref)) trafficSource = "Reddit";
      else trafficSource = `Referral (${url.hostname})`;
    } catch (e) {
      trafficSource = "Referral Link";
    }
  }

  return { deviceType, browser, os, trafficSource, referrerDomain, country: locationInfo.country, countryCode: locationInfo.code };
}

let heartbeatInterval: NodeJS.Timeout | null = null;

export function initClientTracker() {
  if (typeof window === "undefined") return;

  const sessionId = getOrCreateSessionId();
  const deviceId = getOrCreateDeviceId();
  const userAgent = navigator.userAgent;
  const pagePath = window.location.pathname;
  const details = detectDeviceDetails();

  // 1. Instant Keep-Alive Beacon / Track Dispatch on Main Website Open
  try {
    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        session_id: sessionId,
        device_id: deviceId,
        user_agent: userAgent,
        page_path: pagePath,
        details,
      }),
      keepalive: true,
    }).catch(() => {});
  } catch (e) {
    // Suppress network error
  }

  // 2. Register Session & Send Heartbeat in Supabase
  registerSessionInDb(sessionId, userAgent, details, deviceId);
  sendHeartbeatToDb(sessionId, pagePath, deviceId);

  // 3. Connect Shared Supabase Realtime WebSocket Presence Channel
  try {
    const channel = supabase.channel("removebg_global_presence", {
      config: {
        presence: {
          key: sessionId,
        },
      },
    });

    channel.subscribe(async (status) => {
      if (status === "SUBSCRIBED") {
        await channel.track({
          session_id: sessionId,
          device_id: deviceId,
          page_path: pagePath,
          online_at: new Date().toISOString(),
          ...details,
        });
      }
    });
  } catch (err) {
    console.warn("WebSocket Presence init notice:", err);
  }

  // 4. Periodic 10-second Heartbeat Loop for active presence
  if (heartbeatInterval) clearInterval(heartbeatInterval);
  heartbeatInterval = setInterval(() => {
    sendHeartbeatToDb(sessionId, window.location.pathname, deviceId);
  }, 10000);

  // 5. Send heartbeat on tab focus / visibility change
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      sendHeartbeatToDb(sessionId, window.location.pathname, deviceId);
    }
  });
}

export function logUserEvent(eventType: string, payload: Record<string, any> = {}) {
  if (typeof window === "undefined") return;

  const sessionId = getOrCreateSessionId();
  const deviceId = getOrCreateDeviceId();
  const details = detectDeviceDetails();

  logEventToDb(sessionId, eventType, {
    ...payload,
    ...details,
    device_id: deviceId,
  });
}
