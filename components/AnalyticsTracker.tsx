"use client";

import { useEffect } from "react";
import { initClientTracker } from "@/lib/tracker";

export default function AnalyticsTracker() {
  useEffect(() => {
    return initClientTracker();
  }, []);

  return null;
}
