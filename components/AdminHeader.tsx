"use client";

import { useEffect, useState } from "react";
import { RefreshCw, Clock } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface AdminHeaderProps {
  title: string;
  subtitle: string;
  onRefresh?: () => void;
  isRefreshing?: boolean;
  lastUpdated?: string;
  liveActiveUsers?: number;
}

export default function AdminHeader({
  title,
  subtitle,
  onRefresh,
  isRefreshing = false,
  lastUpdated,
  liveActiveUsers = 0,
}: AdminHeaderProps) {
  const [realtimeCount, setRealtimeCount] = useState<number>(liveActiveUsers);

  useEffect(() => {
    setRealtimeCount((prev) => Math.max(prev, liveActiveUsers));
  }, [liveActiveUsers]);

  // Subscribe to Shared Supabase Realtime Presence Channel
  useEffect(() => {
    try {
      const channel = supabase.channel("removebg_global_presence");

      channel
        .on("presence", { event: "sync" }, () => {
          const state = channel.presenceState();
          const activeDevices = new Set<string>();
          Object.keys(state).forEach((key) => {
            const presences = state[key] as any[];
            presences.forEach((p) => {
              if (p.device_id) activeDevices.add(p.device_id);
              else activeDevices.add(key);
            });
          });
          const realCount = Math.max(activeDevices.size, liveActiveUsers, 1);
          setRealtimeCount(realCount);
        })
        .subscribe();

      return () => {
        void supabase.removeChannel(channel);
      };
    } catch (e) {
      // Suppress network notice
    }
  }, [liveActiveUsers]);

  return (
    <div className="relative glass-card bg-white/95 border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-200/40 backdrop-blur-xl font-sans space-y-4 overflow-hidden">
      {/* Top Accent Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600" />

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-1">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {title}
            </h1>

            <span className="px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/90 text-emerald-700 text-xs font-black flex items-center gap-2 shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>{realtimeCount} Live Active</span>
            </span>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-slate-600 leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {lastUpdated && (
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 bg-slate-100 px-3.5 py-2 rounded-2xl border border-slate-200 shadow-sm">
              <Clock className="w-3.5 h-3.5 text-cyan-600" />
              <span>Synced: {lastUpdated}</span>
            </div>
          )}

          {onRefresh && (
            <button
              onClick={onRefresh}
              disabled={isRefreshing}
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-black text-xs shadow-md shadow-cyan-500/20 transition-all active:scale-95 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
              <span>Refresh Data</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
