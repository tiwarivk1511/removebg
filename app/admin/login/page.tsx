"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { supabase } from "@/lib/supabase";
import {
  Lock,
  Mail,
  ArrowRight,
  ShieldAlert,
  Eye,
  EyeOff,
  CheckCircle2,
  KeyRound,
  ShieldCheck,
} from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setErrorMsg(error.message);
      } else if (data.session) {
        localStorage.setItem("removebg_admin_auth", "true");
        router.push("/admin");
      }
    } catch (err: any) {
      setErrorMsg(err.message || "An unexpected login error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-900 p-4 relative overflow-hidden bg-grid-pattern selection:bg-cyan-500 selection:text-white font-sans">
      {/* Light Ambient Background Orbs */}
      <div className="absolute top-1/4 left-1/3 w-[550px] h-[550px] bg-cyan-400/15 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-[650px] h-[650px] bg-blue-500/10 rounded-full blur-[170px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 25, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[440px] relative z-10"
      >
        {/* Main White Glass Card */}
        <div className="glass-card rounded-[32px] p-8 sm:p-10 border border-slate-200 bg-white/95 shadow-2xl shadow-cyan-500/10 backdrop-blur-2xl space-y-7 relative overflow-hidden">
          {/* Top Decorative Gradient Accent Bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600" />

          {/* Header Brand */}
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
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-600" />
              <span>ADMIN CONSOLE PORTAL</span>
            </div>

            <p className="text-xs font-semibold text-slate-600 max-w-[280px] mx-auto leading-relaxed">
              Enterprise Control & Real-Time Telemetry Suite
            </p>
          </div>

          {/* Error Feedback */}
          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-extrabold flex items-center gap-2.5 shadow-sm"
            >
              <ShieldAlert className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase text-slate-700 tracking-wider flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-cyan-600" />
                <span>Admin Email</span>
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

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-black uppercase text-slate-700 tracking-wider flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-cyan-600" />
                  <span>Password</span>
                </label>
                <Link
                  href="/admin/forgot-password"
                  className="text-xs font-extrabold text-cyan-600 hover:text-cyan-700 transition-colors underline underline-offset-2"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full px-4 py-3.5 pr-11 rounded-2xl bg-slate-100/80 border border-slate-200 text-slate-900 font-bold text-sm placeholder-slate-400 focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-200 shadow-inner"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 px-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 disabled:opacity-50 text-white font-black text-sm shadow-xl shadow-cyan-500/25 flex items-center justify-center space-x-2 transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] mt-2 group"
            >
              <span>{loading ? "Authenticating Gateway..." : "Sign In to Dashboard"}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          {/* Footer Security Badge */}
          <div className="pt-4 border-t border-slate-100 text-center text-xs font-bold text-slate-600 flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>256-Bit SSL Encrypted • HyperLogics Control</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
