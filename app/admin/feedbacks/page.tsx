"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import AdminSidebar from "@/components/AdminSidebar";
import AdminHeader from "@/components/AdminHeader";
import { fetchAdminFeedbacks, UserFeedbackItem } from "@/lib/supabase";
import { MessageSquare, Star, User, Mail, Sparkles, Filter } from "lucide-react";

export default function AdminFeedbacksPage() {
  const router = useRouter();
  const [feedbacks, setFeedbacks] = useState<UserFeedbackItem[]>([]);
  const [selectedFilter, setSelectedFilter] = useState("All");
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
      const feedbackData = await fetchAdminFeedbacks();
      setFeedbacks(feedbackData);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (e) {
      console.error("Failed to load feedbacks:", e);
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
        <p className="text-sm font-extrabold text-cyan-700">Loading User Feedbacks...</p>
      </div>
    );
  }

  const filters = ["All", "General Feedback", "Feature Request", "Bug Report", "AI Quality & Speed"];

  const filteredFeedbacks =
    selectedFilter === "All"
      ? feedbacks
      : feedbacks.filter((f) => f.feedback_type === selectedFilter);

  const avgRating =
    feedbacks.length > 0
      ? (feedbacks.reduce((acc, f) => acc + f.rating, 0) / feedbacks.length).toFixed(1)
      : "5.0";

  return (
    <div className="h-screen flex flex-col lg:flex-row bg-slate-50 text-slate-900 font-sans selection:bg-cyan-500 selection:text-white relative overflow-hidden bg-grid-pattern">
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-400/15 rounded-full blur-[150px] pointer-events-none" />

      {/* Sidebar Navigation */}
      <AdminSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 w-full h-full overflow-y-auto z-10 scroll-smooth">
        <main className="max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-8 space-y-6 sm:space-y-8">
          <AdminHeader
            title="User Feedbacks & Star Ratings"
            subtitle="Customer reviews, feature requests, bug reports, and rating feedback submitted from the website."
            onRefresh={loadData}
            isRefreshing={isRefreshing}
            lastUpdated={lastUpdated}
          />

          {/* Feedback Statistics KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-200/50 flex items-center justify-between">
              <div>
                <span className="text-xs font-black uppercase text-slate-600 tracking-wider">
                  Total Reviews Received
                </span>
                <p className="text-3xl font-black text-slate-900">{feedbacks.length}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200">
                <MessageSquare className="w-6 h-6" />
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-200/50 flex items-center justify-between">
              <div>
                <span className="text-xs font-black uppercase text-slate-600 tracking-wider">
                  Average Rating Score
                </span>
                <p className="text-3xl font-black text-slate-900 flex items-center gap-1.5">
                  {avgRating} <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200">
                <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-200/50 flex items-center justify-between">
              <div>
                <span className="text-xs font-black uppercase text-slate-600 tracking-wider">
                  5-Star Rating Ratio
                </span>
                <p className="text-3xl font-black text-slate-900">
                  {feedbacks.length > 0
                    ? Math.round(
                        (feedbacks.filter((f) => f.rating === 5).length / feedbacks.length) * 100
                      )
                    : 100}
                  %
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200">
                <Sparkles className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <Filter className="w-4 h-4 text-slate-500 shrink-0 mr-1" />
            {filters.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                className={`px-4 py-2 rounded-2xl text-xs font-extrabold transition-all shrink-0 ${
                  selectedFilter === cat
                    ? "bg-cyan-600 text-white shadow-md shadow-cyan-500/20"
                    : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Feedback Items Grid */}
          {filteredFeedbacks.length === 0 ? (
            <div className="p-12 text-center text-xs font-semibold text-slate-500 bg-white rounded-3xl border border-slate-200 shadow-sm">
              No feedbacks found for this category.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredFeedbacks.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 rounded-3xl bg-white border border-slate-200 shadow-lg shadow-slate-200/40 space-y-4 hover:border-cyan-300 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="px-3 py-1 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 font-extrabold text-xs">
                        <User className="w-3.5 h-3.5 text-cyan-600 inline mr-1.5" />
                        {item.name || "Anonymous Visitor"}
                      </span>
                      {item.email && (
                        <span className="text-xs font-semibold text-slate-500 truncate max-w-[180px]">
                          {item.email}
                        </span>
                      )}
                    </div>
                    <span className="px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 text-xs font-extrabold">
                      {item.feedback_type}
                    </span>
                  </div>

                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${
                          item.rating >= s
                            ? "fill-amber-400 text-amber-400"
                            : "text-slate-300"
                        }`}
                      />
                    ))}
                    <span className="text-xs font-bold text-slate-700 ml-1.5">
                      {item.rating}.0 / 5.0 Rating
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-slate-800 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200">
                    "{item.message}"
                  </p>

                  <div className="text-[11px] font-bold text-slate-400 text-right">
                    Received: {new Date(item.created_at).toLocaleString()}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
