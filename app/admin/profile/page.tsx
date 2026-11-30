"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "motion/react";
import AdminSidebar from "@/components/AdminSidebar";
import AdminHeader from "@/components/AdminHeader";
import { supabase } from "@/lib/supabase";
import { UserCheck, ShieldCheck, Mail, Lock, CheckCircle2, ArrowRight, Building2, KeyRound } from "lucide-react";

export default function AdminProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [adminEmail, setAdminEmail] = useState("hyperlogicsinfotech@gmail.com");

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
        <p className="text-sm font-extrabold text-cyan-700">Loading Profile Portal...</p>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col lg:flex-row bg-slate-50 text-slate-900 font-sans selection:bg-cyan-500 selection:text-white relative overflow-hidden bg-grid-pattern">
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-400/15 rounded-full blur-[150px] pointer-events-none" />

      {/* Sidebar Navigation */}
      <AdminSidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 w-full h-full overflow-y-auto z-10 scroll-smooth">
        <main className="max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-8 space-y-6 sm:space-y-8">
          <AdminHeader
            title="Admin Profile & Security Credentials"
            subtitle="View administrative profile privileges, security roles, and account settings."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left Profile Summary Card */}
            <div className="md:col-span-1 glass-card p-6 sm:p-8 rounded-3xl border border-slate-200 bg-white/95 shadow-xl shadow-slate-200/50 space-y-6 text-center">
              <div className="w-20 h-20 rounded-full bg-cyan-100 border-2 border-cyan-400 text-cyan-700 flex items-center justify-center font-black text-2xl mx-auto shadow-md">
                H
              </div>

              <div className="space-y-1">
                <h3 className="text-xl font-black text-slate-900">HyperLogics Super Admin</h3>
                <p className="text-xs font-semibold text-slate-500">{adminEmail}</p>
              </div>

              <div className="flex items-center justify-center gap-2">
                <span className="px-3 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-200 text-xs font-extrabold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-purple-600" /> Super Admin
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-extrabold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Verified
                </span>
              </div>

              <div className="pt-4 border-t border-slate-100 text-xs font-semibold text-slate-600 space-y-2 text-left">
                <div className="flex justify-between">
                  <span>Organization:</span>
                  <strong className="text-slate-900">HyperLogics InfoTech</strong>
                </div>
                <div className="flex justify-between">
                  <span>Access Level:</span>
                  <strong className="text-cyan-700">Full Enterprise Privilege</strong>
                </div>
              </div>
            </div>

            {/* Right Account Settings Actions Card */}
            <div className="md:col-span-2 glass-card p-6 sm:p-8 rounded-3xl border border-slate-200 bg-white/95 shadow-xl shadow-slate-200/50 space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-lg font-black text-slate-900">Security Credentials & Password</h3>
                <p className="text-xs font-semibold text-slate-500">
                  Update your account password or request a security recovery link.
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="text-xs font-black uppercase text-slate-700 tracking-wider">
                      Account Password
                    </h4>
                    <p className="text-xs font-semibold text-slate-500">
                      Regular password updates ensure maximum protection for admin data.
                    </p>
                  </div>
                  <Link
                    href="/admin/update-password"
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white font-extrabold text-xs shadow-sm flex items-center gap-1.5 shrink-0"
                  >
                    <KeyRound className="w-4 h-4" />
                    <span>Change Password</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
