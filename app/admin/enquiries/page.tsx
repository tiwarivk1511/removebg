"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import AdminSidebar from "@/components/AdminSidebar";
import AdminHeader from "@/components/AdminHeader";
import { fetchAdminEnquiries, updateEnquiryStatus, deleteEnquiry, AdminEnquiryItem } from "@/lib/supabase";
import { Mail, Search, Trash2, CheckCircle2, FileDown, Clock, Filter, Sparkles, MessageSquare } from "lucide-react";

export default function AdminEnquiriesPage() {
  const router = useRouter();
  const [enquiries, setEnquiries] = useState<AdminEnquiryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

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
      const data = await fetchAdminEnquiries();
      setEnquiries(data);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (e) {
      console.error("Failed to load enquiries:", e);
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

  const handleStatusChange = async (id: string, newStatus: string) => {
    await updateEnquiryStatus(id, newStatus);
    loadData();
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this enterprise enquiry?")) {
      await deleteEnquiry(id);
      loadData();
    }
  };

  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((e) => {
      const matchesSearch =
        e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.message.toLowerCase().includes(searchTerm.toLowerCase());

      if (statusFilter === "All") return matchesSearch;
      return matchesSearch && e.status === statusFilter;
    });
  }, [enquiries, searchTerm, statusFilter]);

  const handleExportCsv = () => {
    let csvContent = "data:text/csv;charset=utf-8,Name,Email,Subject,Status,Message,Date\n";
    filteredEnquiries.forEach((e) => {
      csvContent += `"${e.name}","${e.email}","${e.subject}","${e.status}","${e.message.replace(/"/g, '""')}","${new Date(e.created_at).toLocaleString()}"\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `enquiries_report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col items-center justify-center space-y-4 font-sans">
        <div className="w-12 h-12 rounded-full border-4 border-cyan-200 border-t-cyan-600 animate-spin" />
        <p className="text-sm font-extrabold text-cyan-700">Loading Enterprise Enquiries...</p>
      </div>
    );
  }

  const statuses = ["All", "New", "In Progress", "Contacted", "Resolved"];

  return (
    <div className="h-screen flex flex-col lg:flex-row bg-slate-50 text-slate-900 font-sans selection:bg-cyan-500 selection:text-white relative overflow-hidden bg-grid-pattern">
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-400/15 rounded-full blur-[150px] pointer-events-none" />

      {/* Sidebar Navigation */}
      <AdminSidebar />

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0 w-full h-full overflow-y-auto z-10 scroll-smooth">
        <main className="max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-8 space-y-6 sm:space-y-8">
          <AdminHeader
            title="Enquiries & Enterprise Leads"
            subtitle="Manage enterprise API custom quotes, support requests, and business lead inquiries."
            onRefresh={loadData}
            isRefreshing={isRefreshing}
            lastUpdated={lastUpdated}
          />

          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-3xl bg-white/95 border border-slate-200 shadow-lg shadow-slate-200/40 backdrop-blur-xl">
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search enquiry message or email..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-900 focus:bg-white focus:border-cyan-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 overflow-x-auto">
                {statuses.map((s) => (
                  <button
                    key={s}
                    onClick={() => setStatusFilter(s)}
                    className={`px-3 py-1 rounded-lg text-xs font-extrabold transition-all shrink-0 ${
                      statusFilter === s
                        ? "bg-cyan-600 text-white shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleExportCsv}
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 font-extrabold text-xs shadow-sm transition-all active:scale-95 shrink-0"
            >
              <FileDown className="w-4 h-4 text-emerald-600" />
              <span>Export CSV</span>
            </button>
          </div>

          {/* Enquiries Grid */}
          {filteredEnquiries.length === 0 ? (
            <div className="p-12 text-center text-xs font-semibold text-slate-500 bg-white rounded-3xl border border-slate-200 shadow-sm">
              No enquiries match the current filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredEnquiries.map((e) => (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 rounded-3xl bg-white border border-slate-200 shadow-lg shadow-slate-200/40 space-y-4 hover:border-cyan-300 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-black text-slate-900 text-sm block">{e.name}</span>
                      <span className="text-xs font-bold text-slate-500">{e.email}</span>
                    </div>

                    {/* Status Dropdown */}
                    <select
                      value={e.status}
                      onChange={(evt) => handleStatusChange(e.id, evt.target.value)}
                      className={`px-3 py-1 rounded-full text-xs font-extrabold border outline-none cursor-pointer ${
                        e.status === "New"
                          ? "bg-purple-50 text-purple-700 border-purple-200"
                          : e.status === "In Progress"
                          ? "bg-amber-50 text-amber-700 border-amber-200"
                          : "bg-emerald-50 text-emerald-700 border-emerald-200"
                      }`}
                    >
                      <option value="New">New</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs font-black text-cyan-700 uppercase tracking-wider block">
                      {e.subject}
                    </span>
                    <p className="text-xs font-semibold text-slate-800 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200">
                      "{e.message}"
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] font-bold text-slate-400">
                    <span>Date: {new Date(e.created_at).toLocaleString()}</span>
                    <button
                      onClick={() => handleDelete(e.id)}
                      className="p-1 rounded-lg hover:bg-rose-50 text-rose-600 transition-colors"
                      title="Delete Enquiry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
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
