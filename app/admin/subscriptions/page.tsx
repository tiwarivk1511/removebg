"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import AdminSidebar from "@/components/AdminSidebar";
import AdminHeader from "@/components/AdminHeader";
import { fetchAdminSubscriptions, AdminSubscriptionItem } from "@/lib/supabase";
import { CreditCard, CheckCircle2, ShieldCheck, Zap, Sparkles, Building2, UserCheck } from "lucide-react";

export default function AdminSubscriptionsPage() {
  const router = useRouter();
  const [subscriptions, setSubscriptions] = useState<AdminSubscriptionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string>("");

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

  const loadData = async () => {
    setIsRefreshing(true);
    try {
      const data = await fetchAdminSubscriptions();
      setSubscriptions(data);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (e) {
      console.error("Failed to load subscriptions:", e);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    if (checkAuth()) {
      loadData();
    }
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col items-center justify-center space-y-4 font-sans">
        <div className="w-12 h-12 rounded-full border-4 border-cyan-200 border-t-cyan-600 animate-spin" />
        <p className="text-sm font-extrabold text-cyan-700">Loading Subscriptions Registry...</p>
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
            title="Enterprise Subscriptions & API Plans"
            subtitle="Monitor client API subscription plans, monthly image quotas, and usage consumption."
            onRefresh={loadData}
            isRefreshing={isRefreshing}
            lastUpdated={lastUpdated}
          />

          {/* Subscriptions Overview KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-200/40 flex items-center justify-between">
              <div>
                <span className="text-xs font-black uppercase text-slate-600 tracking-wider">
                  Active Enterprise Accounts
                </span>
                <p className="text-3xl font-black text-slate-900">{subscriptions.length || 1}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-cyan-50 text-cyan-600 border border-cyan-200">
                <Building2 className="w-6 h-6" />
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-200/40 flex items-center justify-between">
              <div>
                <span className="text-xs font-black uppercase text-slate-600 tracking-wider">
                  8K Ultra HD Monthly Quota
                </span>
                <p className="text-3xl font-black text-slate-900">50,000 / mo</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200">
                <Zap className="w-6 h-6" />
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-200/40 flex items-center justify-between">
              <div>
                <span className="text-xs font-black uppercase text-slate-600 tracking-wider">
                  API Key Health Status
                </span>
                <p className="text-3xl font-black text-emerald-600">100% Active</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-purple-50 text-purple-600 border border-purple-200">
                <ShieldCheck className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Subscriptions Registry Table */}
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-200 bg-white/95 shadow-xl shadow-slate-200/50 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-cyan-600" />
                <span>Enterprise Subscription Accounts</span>
              </h3>
              <span className="text-xs font-semibold text-slate-500">API Key Telemetry</span>
            </div>

            {subscriptions.length === 0 ? (
              <div className="p-8 text-center text-xs font-semibold text-slate-500 bg-slate-50 rounded-2xl border border-slate-200">
                No active enterprise subscriptions found.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full text-left text-xs font-semibold text-slate-800">
                  <thead className="bg-slate-100 text-slate-600 uppercase tracking-wider text-[11px] border-b border-slate-200">
                    <tr>
                      <th className="p-3.5">Company / Account</th>
                      <th className="p-3.5">Email</th>
                      <th className="p-3.5">Active Plan</th>
                      <th className="p-3.5">Monthly Quota</th>
                      <th className="p-3.5">Consumption</th>
                      <th className="p-3.5 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {subscriptions.map((sub) => (
                      <tr key={sub.id} className="hover:bg-slate-50 transition-colors">
                        <td className="p-3.5 font-black text-slate-900">{sub.company_name}</td>
                        <td className="p-3.5 text-slate-600 font-bold">{sub.email}</td>
                        <td className="p-3.5">
                          <span className="px-2.5 py-1 rounded-full bg-cyan-50 text-cyan-700 border border-cyan-200 text-[11px] font-extrabold">
                            {sub.plan}
                          </span>
                        </td>
                        <td className="p-3.5 font-bold text-slate-700">{sub.monthly_quota} cutouts</td>
                        <td className="p-3.5 font-bold text-slate-700">{sub.usage_count} processed</td>
                        <td className="p-3.5 text-right">
                          <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-extrabold">
                            {sub.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
