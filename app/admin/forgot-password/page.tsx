"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { supabase } from "@/lib/supabase";
import { KeyRound, Mail, ArrowLeft, CheckCircle2, ShieldAlert, Send } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleResetRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg(null);
    setErrorMsg(null);

    try {
      const redirectUrl = typeof window !== "undefined"
        ? `${window.location.origin}/admin/update-password`
        : "https://removebg2.web.app/admin/update-password";

      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: redirectUrl,
      });

      if (error) {
        setErrorMsg(error.message);
      } else {
        setSuccessMsg(`Password reset link sent to ${email}! Check your email inbox.`);
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to dispatch password recovery email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-900 p-4 relative overflow-hidden bg-grid-pattern selection:bg-cyan-500 selection:text-white font-sans">
      <div className="absolute top-1/4 left-1/3 w-[550px] h-[550px] bg-cyan-400/15 rounded-full blur-[150px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 25, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[440px] relative z-10"
      >
        <div className="glass-card rounded-[32px] p-8 sm:p-10 border border-slate-200 bg-white/95 shadow-2xl shadow-cyan-500/10 backdrop-blur-2xl space-y-7 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600" />

          <div className="text-center space-y-3 pt-2">
            <Link href="/" className="inline-block group">
              <Image
                src="/removebg.png"
                alt="removebg logo"
                width={240}
                height={60}
                className="w-[200px] h-auto object-contain mx-auto group-hover:scale-105 transition-transform duration-200"
                priority
              />
            </Link>

            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 text-xs font-black tracking-wide uppercase shadow-sm">
              <KeyRound className="w-3.5 h-3.5 text-cyan-600" />
              <span>RESET PASSWORD</span>
            </div>

            <p className="text-xs font-semibold text-slate-600 max-w-[280px] mx-auto leading-relaxed">
              Enter your registered admin email to receive a secure recovery link.
            </p>
          </div>

          {errorMsg && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-extrabold flex items-center gap-2.5 shadow-sm">
              <ShieldAlert className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold flex items-center gap-2.5 shadow-sm">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleResetRequest} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase text-slate-700 tracking-wider flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-cyan-600" />
                <span>Registered Email</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@hyperlogics.com"
                className="w-full px-4 py-3.5 rounded-2xl bg-slate-100/80 border border-slate-200 text-slate-900 font-bold text-sm placeholder-slate-400 focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-200 shadow-inner"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 px-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 disabled:opacity-50 text-white font-black text-sm shadow-xl shadow-cyan-500/25 flex items-center justify-center space-x-2 transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]"
            >
              <span>{loading ? "Dispatching..." : "Send Password Reset Link"}</span>
              <Send className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-600">
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1.5 text-cyan-600 hover:text-cyan-700 font-extrabold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Login</span>
            </Link>
            <span>HyperLogics Security</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
