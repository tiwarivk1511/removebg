"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CurrentYear from "@/components/CurrentYear";
import { fetchLegalPolicy, LegalPolicyItem } from "@/lib/supabase";
import { ShieldCheck, RefreshCw } from "lucide-react";

export default function PrivacyPage() {
  const [policy, setPolicy] = useState<LegalPolicyItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPublishedPrivacyPolicy() {
      try {
        const data = await fetchLegalPolicy("privacy");
        if (data) setPolicy(data);
      } catch (e) {
        console.error("Privacy Policy fetch error:", e);
      } finally {
        setLoading(false);
      }
    }
    void loadPublishedPrivacyPolicy();
  }, []);

  const title = policy?.title || "Privacy Policy & Zero Server Storage Guarantee";
  const htmlContent = policy?.content || "";
  const version = policy?.version || "v1.2";
  const updatedAt = policy?.updated_at
    ? new Date(policy.updated_at).toLocaleDateString("en-US", { month: "long", year: "numeric", day: "numeric" })
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 relative overflow-hidden bg-grid-pattern font-sans">
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-cyan-400/15 rounded-full blur-[140px] pointer-events-none" />

      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 z-10">
        {/* Header Title */}
        <div className="space-y-3 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 text-xs font-bold uppercase tracking-wider shadow-sm">
            <ShieldCheck className="w-4 h-4 text-cyan-600" /> Zero Server Storage & Real-Time Privacy Guarantee
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            {title}
          </h1>
          <p className="text-sm font-semibold text-slate-600">
            {updatedAt ? `Last Published: ${updatedAt}` : <>Last Updated: March <CurrentYear fallback="2025" /></>} • Version {version} • Operating Entity:{" "}
            <a href="https://hyperlogics.web.app/" target="_blank" rel="noopener noreferrer" className="text-cyan-600 font-extrabold hover:underline">
              HyperLogics InfoTech
            </a>
          </p>
        </div>

        {/* Executive Real-Time Guarantee Banner */}
        <div className="p-6 rounded-2xl bg-white border border-cyan-200 text-slate-800 text-sm space-y-3 shadow-lg shadow-cyan-500/10">
          <h3 className="font-black text-cyan-700 text-base flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-cyan-600" /> Real-Time Processing & Instant Tab Close Deletion
          </h3>
          <p className="leading-relaxed font-bold text-slate-900">
            Your uploaded photos are NEVER stored or saved on any server disk or database. Photos are edited in real-time during your session and are IMMEDIATELY REMOVED & DELETED the moment you close the browser tab or refresh the page!
          </p>
        </div>

        {/* Glassmorphism Dynamic Server HTML Legal Document Container */}
        <div className="glass-card bg-white/95 rounded-3xl p-6 sm:p-10 border border-slate-200 space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed shadow-xl">
          {loading ? (
            <div className="p-12 text-center text-slate-500 space-y-3">
              <div className="w-8 h-8 border-4 border-cyan-200 border-t-cyan-600 rounded-full animate-spin mx-auto" />
              <p className="text-xs font-black text-cyan-700">Fetching published Privacy Policy from server...</p>
            </div>
          ) : htmlContent ? (
            <div
              className="prose prose-slate max-w-none text-slate-800 leading-relaxed space-y-4 font-sans [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:my-1"
              dangerouslySetInnerHTML={{ __html: htmlContent }}
            />
          ) : (
            <div className="p-8 text-center text-slate-500 font-extrabold text-xs">
              No Privacy Policy content has been published yet. Please configure and publish it in the Admin Legal CMS.
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
