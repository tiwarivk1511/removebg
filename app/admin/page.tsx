"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "motion/react";
import AdminSidebar from "@/components/AdminSidebar";
import AdminHeader from "@/components/AdminHeader";
import {
  fetchAdminStats,
  fetchSeoMetricsData,
  fetchAdminFeedbacks,
  fetchAdminUsers,
  fetchAdminEnquiries,
  fetchAdminSubscriptions,
  AdminApiError,
  AnalyticsStats,
  SeoMetricsData,
  UserFeedbackItem,
  AdminTeamUser,
  AdminEnquiryItem,
  AdminSubscriptionItem,
} from "@/lib/supabase";
import {
  Users,
  Activity,
  Download,
  FolderArchive,
  Search,
  CheckCircle2,
  TrendingUp,
  Sparkles,
  Flame,
  MessageSquare,
  Star,
  ArrowRight,
  BarChart3,
  Mail,
  CreditCard,
  Settings,
  ShieldCheck,
  UserPlus,
  Compass,
  FileDown,
  Globe,
  Zap,
} from "lucide-react";

export default function AdminOverviewPage() {
  const router = useRouter();
  const [stats, setStats] = useState<AnalyticsStats | null>(null);
  const [seo, setSeo] = useState<SeoMetricsData | null>(null);
  const [feedbacks, setFeedbacks] = useState<UserFeedbackItem[]>([]);
  const [users, setUsers] = useState<AdminTeamUser[]>([]);
  const [enquiries, setEnquiries] = useState<AdminEnquiryItem[]>([]);
  const [subscriptions, setSubscriptions] = useState<AdminSubscriptionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string>("");

  const checkAuth = useCallback(() => {
    if (typeof window !== "undefined") {
      const isAuth = localStorage.getItem("removebg_admin_auth");
      if (!isAuth) {
        router.push("/admin/login");
        return false;
      }
    }
    return true;
  }, [router]);

  const loadData = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const [statsData, seoData, feedbackData, userData, enquiryData, subData] = await Promise.all([
        fetchAdminStats(),
        fetchSeoMetricsData(),
        fetchAdminFeedbacks(),
        fetchAdminUsers(),
        fetchAdminEnquiries(),
        fetchAdminSubscriptions(),
      ]);

      setStats(statsData);
      setSeo(seoData);
      setFeedbacks(feedbackData);
      setUsers(userData);
      setEnquiries(enquiryData);
      setSubscriptions(subData);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (e: any) {
      if (e && typeof e === "object" && "status" in e && (e.status === 401 || e.status === 403)) {
        localStorage.removeItem("removebg_admin_auth");
        router.replace("/admin/login");
        return;
      }
      console.error("Failed to load admin stats:", e);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, [router]);

  useEffect(() => {
    if (!checkAuth()) return;

    const initialLoad = window.setTimeout(() => {
      void loadData();
    }, 0);
    const interval = window.setInterval(() => {
      if (!document.hidden) void loadData();
    }, 8000);

    return () => {
      window.clearTimeout(initialLoad);
      window.clearInterval(interval);
    };
  }, [checkAuth, loadData]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col items-center justify-center space-y-4 font-sans">
        <div className="w-12 h-12 rounded-full border-4 border-cyan-200 border-t-cyan-600 animate-spin" />
        <p className="text-sm font-extrabold text-cyan-700">Loading Executive Command Center...</p>
      </div>
    );
  }

  const avgRating =
    feedbacks.length > 0
      ? (feedbacks.reduce((acc, f) => acc + f.rating, 0) / feedbacks.length).toFixed(1)
      : "5.0";

  const newEnquiriesCount = enquiries.filter((e) => e.status === "New").length;
  const topSource = stats?.trafficSourcesBreakdown?.[0]?.name || "Direct Traffic";
  const topDevice = stats?.deviceTypeBreakdown?.[0]?.name || "Desktop";

  return (
    <div className="h-screen flex flex-col lg:flex-row bg-slate-50 text-slate-900 font-sans selection:bg-cyan-500 selection:text-white relative overflow-hidden bg-grid-pattern">
      {/* Light Background Ambient Orbs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-400/15 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[700px] h-[700px] bg-blue-500/10 rounded-full blur-[170px] pointer-events-none" />

      {/* Sidebar Navigation */}
      <AdminSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 w-full h-full overflow-y-auto z-10 scroll-smooth">
        <main className="max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-8 space-y-6 sm:space-y-8">
          {/* Top Header */}
          <AdminHeader
            title="Executive Dashboard Overview"
            subtitle="Central command overview of active sessions, processing events, team users, business enquiries, and SEO rankings."
            onRefresh={loadData}
            isRefreshing={isRefreshing}
            lastUpdated={lastUpdated}
            liveActiveUsers={stats?.liveActiveUsers ?? 0}
          />

          {/* KPI CARDS STRIP */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* 1. Live Active Users */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-6 rounded-3xl border border-cyan-300 bg-gradient-to-br from-cyan-50/80 via-white to-white shadow-xl shadow-cyan-500/10 relative overflow-hidden group hover:border-cyan-400 transition-all duration-300"
            >
              <div className="flex items-center justify-between pb-4">
                <span className="text-xs font-black uppercase text-cyan-700 tracking-wider">
                  Live Active Users
                </span>
                <div className="p-2.5 rounded-2xl bg-cyan-100 text-cyan-600 border border-cyan-200">
                  <Flame className="w-5 h-5 animate-pulse text-cyan-600" />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-slate-900 tracking-tight">
                    {stats?.liveActiveUsers ?? 0}
                  </span>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center">
                    <span className="relative flex h-2 w-2 mr-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    Online
                  </span>
                </div>
                <p className="text-[11px] font-semibold text-slate-500">Active online presence</p>
              </div>
            </motion.div>

            {/* 2. Total Visitors */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="glass-card p-6 rounded-3xl border border-slate-200 bg-white/95 shadow-xl shadow-slate-200/50 relative overflow-hidden group hover:border-slate-300 transition-all duration-300"
            >
              <div className="flex items-center justify-between pb-4">
                <span className="text-xs font-black uppercase text-slate-600 tracking-wider">
                  Total Unique Users
                </span>
                <div className="p-2.5 rounded-2xl bg-blue-50 text-blue-600 border border-blue-200">
                  <Users className="w-5 h-5" />
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-4xl font-black text-slate-900 tracking-tight">
                  {stats?.totalUsersTillNow ?? 0}
                </span>
                <p className="text-[11px] font-semibold text-slate-500">Distinct devices seen</p>
              </div>
            </motion.div>

            {/* 3. Single Studio Cutouts */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-6 rounded-3xl border border-slate-200 bg-white/95 shadow-xl shadow-slate-200/50 relative overflow-hidden group hover:border-slate-300 transition-all duration-300"
            >
              <div className="flex items-center justify-between pb-4">
                <span className="text-xs font-black uppercase text-slate-600 tracking-wider">
                  Single BG Removals
                </span>
                <div className="p-2.5 rounded-2xl bg-purple-50 text-purple-600 border border-purple-200">
                  <Sparkles className="w-5 h-5" />
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-4xl font-black text-slate-900 tracking-tight">
                  {stats?.singleBgRemovedCount || 0}
                </span>
                <p className="text-[11px] font-semibold text-slate-500">Sub-pixel AI Cutouts</p>
              </div>
            </motion.div>

            {/* 4. Conversion Rate */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="glass-card p-6 rounded-3xl border border-slate-200 bg-white/95 shadow-xl shadow-slate-200/50 relative overflow-hidden group hover:border-slate-300 transition-all duration-300"
            >
              <div className="flex items-center justify-between pb-4">
                <span className="text-xs font-black uppercase text-slate-600 tracking-wider">
                  Funnel Conversion
                </span>
                <div className="p-2.5 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200">
                  <Zap className="w-5 h-5" />
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-4xl font-black text-slate-900 tracking-tight">
                  {stats?.conversionRate || "0.0%"}
                </span>
                <p className="text-[11px] font-semibold text-slate-500">Visitor to Cutout conversion</p>
              </div>
            </motion.div>
          </div>

          {/* ALL MODULE OVERVIEW GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 1. Telemetry Analytics Overview */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-200/40 space-y-4 flex flex-col justify-between hover:border-cyan-300 transition-all group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-cyan-50 border border-cyan-200 text-cyan-600">
                    <BarChart3 className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-cyan-50 text-cyan-700 border border-cyan-200 text-[10px] font-extrabold uppercase">
                    Telemetry
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900">Event Telemetry & Traffic</h3>
                  <p className="text-xs font-semibold text-slate-600">
                    Acquisition channels, 24-hr activity velocity, device/OS market share.
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 space-y-1">
                  <div className="flex justify-between">
                    <span>Top Traffic Source:</span>
                    <strong className="text-cyan-700">{topSource}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Primary Device:</span>
                    <strong className="text-slate-900">{topDevice}</strong>
                  </div>
                </div>
              </div>

              <Link
                href="/admin/analytics"
                className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-extrabold flex items-center justify-between group-hover:bg-cyan-600 group-hover:text-white transition-all shadow-sm"
              >
                <span>Open Analytics Portal</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* 2. Team & Users RBAC Overview */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-200/40 space-y-4 flex flex-col justify-between hover:border-purple-300 transition-all group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-purple-50 border border-purple-200 text-purple-600">
                    <Users className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-200 text-[10px] font-extrabold uppercase">
                    RBAC Users
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900">Admin Team Members</h3>
                  <p className="text-xs font-semibold text-slate-600">
                    Administrative team directory, role privileges, and active access controls.
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 space-y-1">
                  <div className="flex justify-between">
                    <span>Active Team Members:</span>
                    <strong className="text-purple-700">{users.length} Members</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Super Admin:</span>
                    <strong className="text-slate-900">1 Verified</strong>
                  </div>
                </div>
              </div>

              <Link
                href="/admin/users"
                className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-extrabold flex items-center justify-between group-hover:bg-purple-600 group-hover:text-white transition-all shadow-sm"
              >
                <span>Manage Team & Roles</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* 3. Enquiries & Enterprise Leads Overview */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-200/40 space-y-4 flex flex-col justify-between hover:border-sky-300 transition-all group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-sky-50 border border-sky-200 text-sky-600">
                    <Mail className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200 text-[10px] font-extrabold uppercase">
                    {newEnquiriesCount} New
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900">Enterprise Enquiries</h3>
                  <p className="text-xs font-semibold text-slate-600">
                    Custom API pricing quotes, enterprise inquiries, and support leads.
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 space-y-1">
                  <div className="flex justify-between">
                    <span>Total Inquiries:</span>
                    <strong className="text-slate-900">{enquiries.length} Messages</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>New Unresolved:</span>
                    <strong className="text-purple-700">{newEnquiriesCount} Pending</strong>
                  </div>
                </div>
              </div>

              <Link
                href="/admin/enquiries"
                className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-extrabold flex items-center justify-between group-hover:bg-sky-600 group-hover:text-white transition-all shadow-sm"
              >
                <span>View Enquiries Directory</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* 4. User Feedbacks & Ratings Overview */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-200/40 space-y-4 flex flex-col justify-between hover:border-amber-300 transition-all group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-extrabold flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {avgRating} Rating
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900">User Feedbacks & Reviews</h3>
                  <p className="text-xs font-semibold text-slate-600">
                    Star ratings, customer experience reviews, and feature requests.
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 space-y-1">
                  <div className="flex justify-between">
                    <span>Total Reviews:</span>
                    <strong className="text-slate-900">{feedbacks.length} Reviews</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Average Rating:</span>
                    <strong className="text-amber-700">{avgRating} / 5.0 ⭐</strong>
                  </div>
                </div>
              </div>

              <Link
                href="/admin/feedbacks"
                className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-extrabold flex items-center justify-between group-hover:bg-amber-600 group-hover:text-white transition-all shadow-sm"
              >
                <span>Review Customer Feedbacks</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* 5. Enterprise Subscriptions Overview */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-200/40 space-y-4 flex flex-col justify-between hover:border-emerald-300 transition-all group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600">
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-extrabold uppercase">
                    Active
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900">Subscriptions & API Quotas</h3>
                  <p className="text-xs font-semibold text-slate-600">
                    Enterprise bulk plans, monthly cutout consumption, and status.
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 space-y-1">
                  <div className="flex justify-between">
                    <span>Active Accounts:</span>
                    <strong className="text-slate-900">{subscriptions.length || 1} Accounts</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Monthly Quota:</span>
                    <strong className="text-emerald-700">50,000 / mo</strong>
                  </div>
                </div>
              </div>

              <Link
                href="/admin/subscriptions"
                className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-extrabold flex items-center justify-between group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-sm"
              >
                <span>Manage Subscriptions</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* 6. Live SEO & Rankings Overview */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-200/40 space-y-4 flex flex-col justify-between hover:border-blue-300 transition-all group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-blue-50 border border-blue-200 text-blue-600">
                    <Search className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-extrabold uppercase">
                    SERP Score
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900">SEO & Search Engine Index</h3>
                  <p className="text-xs font-semibold text-slate-600">
                    Organic score, indexed pages, Googlebot crawler audit, and keyword positions.
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 space-y-1">
                  <div className="flex justify-between">
                    <span>Organic Score:</span>
                    <strong className="text-cyan-700">{seo?.organic_score ?? 0}%</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Indexed Pages:</span>
                    <strong className="text-slate-900">{seo?.indexed_pages ?? 0} Pages</strong>
                  </div>
                </div>
              </div>

              <Link
                href="/admin/seo"
                className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-extrabold flex items-center justify-between group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm"
              >
                <span>Check SERP Telemetry</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}
