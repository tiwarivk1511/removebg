"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { LogOut, RefreshCw, KeyRound, ExternalLink, ShieldCheck } from "lucide-react";

interface AdminNavbarProps {
  onRefresh: () => void;
  isRefreshing: boolean;
}

export default function AdminNavbar({ onRefresh, isRefreshing }: AdminNavbarProps) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.error("Sign out error:", e);
    }
    localStorage.removeItem("removebg_admin_auth");
    router.push("/admin/login");
  };

  return (
    <header className="sticky top-0 z-[100] w-full backdrop-blur-2xl bg-white/95 border-b border-slate-200/90 shadow-md shadow-slate-200/50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Logo & Title Badge */}
        <div className="flex items-center space-x-3">
          <Link href="/" className="flex items-center group">
            <Image
              src="/removebg.png"
              alt="removebg logo"
              width={240}
              height={60}
              className="w-[160px] xs:w-[190px] sm:w-[240px] h-auto object-contain group-hover:scale-105 transition-transform duration-200"
              priority
            />
          </Link>
          <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-slate-200">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 text-xs font-black uppercase tracking-wider shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Admin Console
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-xs font-extrabold text-slate-800 transition-all shadow-sm active:scale-95"
            title="Refresh Telemetry Data"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-cyan-600 ${isRefreshing ? "animate-spin" : ""}`} />
            <span className="hidden sm:inline">Refresh Data</span>
          </button>

          <Link
            href="/admin/update-password"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-xs font-extrabold text-slate-800 transition-all shadow-sm"
          >
            <KeyRound className="w-3.5 h-3.5 text-cyan-600" />
            <span className="hidden sm:inline">Password</span>
          </Link>

          <a
            href="https://removebg2.web.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-xs font-extrabold text-slate-800 transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
            <span>View Site</span>
          </a>

          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-black transition-all shadow-sm active:scale-95"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  );
}
