"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "motion/react";
import AdminSidebar from "@/components/AdminSidebar";
import AdminHeader from "@/components/AdminHeader";
import { supabase } from "@/lib/supabase";
import { Settings, KeyRound, ShieldCheck, CheckCircle2, Lock, Cpu, Server, ArrowRight } from "lucide-react";

export default function AdminSettingsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  const checkAuth = () => {
    if (typeof window !== "undefined") {
      const isAuth = localStorage.getItem("removebg_admin_auth");
      if (!isAuth) {
        router.push("/admin/login");
        return false;
      }
    }
    return true;
  };

  useEffect(() => {
    if (checkAuth()) {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col items-center justify-center space-y-4 font-sans">
        <div className="w-12 h-12 rounded-full border-4 border-cyan-200 border-t-cyan-600 animate-spin" />
        <p className="text-sm font-extrabold text-cyan-700">Loading Settings Portal...</p>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col lg:flex-row bg-slate-50 text-slate-900 font-sans selection:bg-cyan-500 selection:text-white relative overflow-hidden bg-grid-pattern">
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-400/15 rounded-full blur-[150px] pointer-events-none" />

      {/* Sidebar Navigation */}
      <AdminSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 w-full h-full overflow-y-auto z-10 scroll-smooth">
        <main className="max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-8 space-y-6 sm:space-y-8">
          <AdminHeader
            title="Security & System Settings"
            subtitle="Manage password credentials, authentication controls, and Edge Telemetry node status."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Account Credentials Card */}
            <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-200 bg-white/95 shadow-xl shadow-slate-200/50 space-y-5">
              <div className="flex items-center space-x-3 border-b border-slate-100 pb-4">
                <div className="p-3 rounded-2xl bg-cyan-50 border border-cyan-200 text-cyan-600">
                  <KeyRound className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900">Admin Security Credentials</h3>
                  <p className="text-xs font-semibold text-slate-500">Update account password</p>
                </div>
              </div>

              <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                Regularly update your admin password to maintain high security standards across your enterprise dashboard.
              </p>

              <Link
                href="/admin/update-password"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white text-xs font-black shadow-md shadow-cyan-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Lock className="w-4 h-4" />
                <span>Change Password Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Edge Node System Health Card */}
            <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-200 bg-white/95 shadow-xl shadow-slate-200/50 space-y-5">
              <div className="flex items-center space-x-3 border-b border-slate-100 pb-4">
                <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600">
                  <Cpu className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900">Edge System Health</h3>
                  <p className="text-xs font-semibold text-slate-500">Telemetry Node Diagnostics</p>
                </div>
              </div>

              <div className="space-y-3 text-xs font-semibold text-slate-700">
                <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200">
                  <span>Edge Telemetry Engine:</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-black text-[11px] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Operational
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200">
                  <span>SSL Encryption Protocol:</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 font-black text-[11px]">
                    256-Bit Active
                  </span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
