"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { supabase } from "@/lib/supabase";
import {
  LayoutDashboard,
  BarChart3,
  Users,
  Mail,
  MessageSquare,
  CreditCard,
  Search,
  FileText,
  Settings,
  LogOut,
  ExternalLink,
  ChevronRight,
  User,
  Menu,
  X,
  ShieldCheck,
} from "lucide-react";

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.error("Sign out error:", e);
    }
    localStorage.removeItem("removebg_admin_auth");
    router.push("/admin/login");
  };

  const navItems = [
    { label: "Overview", href: "/admin", icon: LayoutDashboard },
    { label: "Event Analytics", href: "/admin/analytics", icon: BarChart3 },
    { label: "Team & Users", href: "/admin/users", icon: Users },
    { label: "Enquiries & Leads", href: "/admin/enquiries", icon: Mail },
    { label: "User Feedbacks", href: "/admin/feedbacks", icon: MessageSquare },
    { label: "Subscriptions", href: "/admin/subscriptions", icon: CreditCard },
    { label: "SEO & Rankings", href: "/admin/seo", icon: Search },
    { label: "Legal Policies", href: "/admin/legal", icon: FileText },
    { label: "Security & Settings", href: "/admin/settings", icon: Settings },
  ];

  return (
    <>
      {/* 📱 MOBILE & TABLET TOP HEADER BAR (lg:hidden) */}
      <div className="lg:hidden sticky top-0 z-40 w-full bg-white/95 backdrop-blur-xl border-b border-slate-200/90 px-4 h-16 flex items-center justify-between shadow-sm">
        <Link href="/admin" className="flex items-center space-x-2">
          <Image
            src="/removebg.png"
            alt="removebg logo"
            width={140}
            height={36}
            className="w-[130px] h-auto object-contain"
            priority
          />
          <span className="px-2 py-0.5 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 text-[9px] font-black uppercase">
            Admin
          </span>
        </Link>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 transition-colors"
          aria-label="Toggle admin navigation menu"
        >
          {mobileOpen ? <X className="w-5 h-5 text-slate-800" /> : <Menu className="w-5 h-5 text-slate-800" />}
        </button>
      </div>

      {/* 🖥️ DESKTOP DOCKED SIDEBAR (Hidden on Mobile, Visible on lg+) */}
      <aside className="hidden lg:flex w-64 h-screen sticky top-0 bg-white/95 border-r border-slate-200/90 backdrop-blur-2xl flex-col justify-between shrink-0 shadow-xl shadow-slate-200/40 z-30 overflow-y-auto font-sans">
        <div className="p-5 space-y-6">
          {/* Brand Header */}
          <div className="space-y-3">
            <Link href="/" className="flex items-center group">
              <Image
                src="/removebg.png"
                alt="removebg logo"
                width={200}
                height={50}
                className="w-[175px] h-auto object-contain group-hover:scale-105 transition-transform duration-200"
                priority
              />
            </Link>
            <div className="flex items-center justify-between px-3.5 py-2 rounded-full bg-cyan-50/80 border border-cyan-200/80 text-cyan-800 text-[10px] font-black uppercase tracking-wider shadow-sm">
              <span className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Admin Console</span>
              </span>
              <span className="text-[9px] font-bold text-slate-500">v1.2</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1 relative">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);

              return (
                <motion.div
                  key={item.href}
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  <Link
                    href={item.href}
                    className={`group relative flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs font-extrabold transition-all duration-200 overflow-hidden ${
                      isActive
                        ? "text-white shadow-md shadow-cyan-500/20"
                        : "text-slate-700 hover:bg-slate-100/80 hover:text-cyan-700"
                    }`}
                  >
                    {/* Active Gradient Motion Background */}
                    {isActive && (
                      <motion.div
                        layoutId="activeSideNavPill"
                        className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 rounded-2xl -z-10"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}

                    <div className="flex items-center space-x-3 z-10">
                      <Icon
                        className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                          isActive ? "text-white" : "text-slate-500 group-hover:text-cyan-600"
                        }`}
                      />
                      <span className="tracking-tight">{item.label}</span>
                    </div>

                    <ChevronRight
                      className={`w-4 h-4 transition-transform z-10 ${
                        isActive ? "text-white opacity-100" : "text-slate-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1"
                      }`}
                    />
                  </Link>
                </motion.div>
              );
            })}
          </nav>
        </div>

        {/* Bottom Profile & Footer Actions */}
        <div className="p-4 border-t border-slate-100 space-y-3 bg-slate-50/50">
          <Link
            href="/admin/profile"
            className="flex items-center justify-between p-3 rounded-2xl bg-white border border-slate-200/90 hover:border-cyan-300 hover:shadow-md transition-all group"
          >
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-white font-black text-xs flex items-center justify-center shadow-md shadow-cyan-500/20">
                H
              </div>
              <div className="truncate">
                <span className="text-xs font-black text-slate-900 block truncate">Super Admin</span>
                <span className="text-[10px] font-bold text-slate-500 block truncate">HyperLogics</span>
              </div>
            </div>
            <ShieldCheck className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform" />
          </Link>

          <div className="flex items-center gap-2">
            <a
              href="https://removebg2.web.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-slate-700 text-xs font-bold transition-all shadow-sm"
            >
              <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              <span>Live Site</span>
            </a>

            <button
              onClick={handleLogout}
              className="flex items-center justify-center p-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 transition-all shadow-sm active:scale-95"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* 📱 MOBILE SLIDE-IN DRAWER OVERLAY */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-md"
            />

            {/* Slide-in Drawer Container */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-4/5 max-w-xs bg-white h-full shadow-2xl flex flex-col justify-between p-5 z-10 overflow-y-auto font-sans"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <Image
                    src="/removebg.png"
                    alt="removebg logo"
                    width={150}
                    height={40}
                    className="w-[140px] h-auto object-contain"
                  />
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:text-slate-900"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="space-y-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive =
                      item.href === "/admin"
                        ? pathname === "/admin"
                        : pathname.startsWith(item.href);

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs font-extrabold transition-all ${
                          isActive
                            ? "bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white shadow-md"
                            : "text-slate-700 hover:bg-slate-100"
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-500"}`} />
                          <span>{item.label}</span>
                        </div>
                        <ChevronRight className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-400"}`} />
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-3">
                <Link
                  href="/admin/profile"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-white font-black text-xs flex items-center justify-center">
                      H
                    </div>
                    <div>
                      <span className="text-xs font-black text-slate-900 block">Super Admin</span>
                      <span className="text-[10px] text-slate-500 font-bold block">HyperLogics</span>
                    </div>
                  </div>
                </Link>

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-rose-50 text-rose-700 font-extrabold text-xs border border-rose-200"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
