import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CurrentYear from "@/components/CurrentYear";
import { fetchLegalPolicy } from "@/lib/supabase";
import { Scale, RefreshCw } from "lucide-react";

export const metadata = {
  title: "Terms of Service | removebg - Powered by HyperLogics InfoTech",
  description: "Worldwide Legal Terms and Real-Time Non-Storage Conditions for removebg SaaS platform operated by HyperLogics InfoTech.",
};

const DEFAULT_TERMS_HTML = `<p>Welcome to <strong>removebg</strong> operated by <strong>HyperLogics InfoTech</strong> (<a href="https://hyperlogics.web.app/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 font-extrabold hover:underline">https://hyperlogics.web.app/</a>). By accessing or using our website, AI background removal tools, or bulk image processing API, you agree to be bound by the following Terms and Conditions:</p>

<h3 class="text-lg font-black text-slate-900 mt-6 mb-2">1. Your Photo Copyright & 100% User Responsibility</h3>
<ul class="list-disc list-inside space-y-2 pl-2 font-medium text-slate-700">
  <li><strong>You Own Your Photos:</strong> You retain 100% full copyright, ownership, and commercial rights over all photos you upload and all transparent PNG cutouts generated.</li>
  <li><strong>ZERO Server Storage:</strong> Your photos are NOT stored on any server disk or database. They are edited in real-time during your session and deleted immediately when you close or refresh the tab.</li>
  <li><strong>You Take 100% Legal Responsibility:</strong> You must own or have legal permission for every photo you upload. You are strictly prohibited from uploading copyrighted images without permission, illegal content, or non-consensual images.</li>
  <li><strong>Company Immunity:</strong> HyperLogics InfoTech acts strictly as an automated processing service. We take zero legal responsibility for what users upload.</li>
</ul>

<h3 class="text-lg font-black text-slate-900 mt-6 mb-2">2. "AS IS" Service & No Guarantee of Perfection</h3>
<ul class="list-disc list-inside space-y-2 pl-2 font-medium text-slate-700">
  <li><strong>Provided "AS IS":</strong> The AI background removal tool, server pipeline, and website are provided strictly on an "AS IS" and "AS AVAILABLE" basis.</li>
  <li><strong>No Perfection Guarantee:</strong> While our AI engine is highly accurate, result quality depends on photo contrast, lighting, and resolution.</li>
</ul>

<h3 class="text-lg font-black text-slate-900 mt-6 mb-2">3. Service Provider & Contact Info</h3>
<div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm space-y-1 mt-3">
  <span class="font-black text-slate-900 text-base">HyperLogics InfoTech</span><br />
  <span class="text-slate-700 font-semibold">SaaS Platform Operator for removebg</span><br />
  Official Portal: <a href="https://hyperlogics.web.app/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:underline font-extrabold">https://hyperlogics.web.app/</a>
</div>`;

export default async function TermsPage() {
  const publishedPolicy = await fetchLegalPolicy("terms");

  const title = publishedPolicy?.title || "Terms and Conditions & Commercial Usage License";
  const htmlContent = publishedPolicy?.content || DEFAULT_TERMS_HTML;
  const version = publishedPolicy?.version || "v1.2";
  const updatedAt = publishedPolicy?.updated_at
    ? new Date(publishedPolicy.updated_at).toLocaleDateString("en-US", { month: "long", year: "numeric", day: "numeric" })
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 relative overflow-hidden bg-grid-pattern">
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />

      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 z-10">
        {/* Header Title */}
        <div className="space-y-3 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 text-xs font-bold uppercase tracking-wider shadow-sm">
            <Scale className="w-4 h-4 text-cyan-600" /> Worldwide Legal Terms & Real-Time Storage Policy
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            {title}
          </h1>
          <p className="text-sm font-semibold text-slate-600">
            {updatedAt ? `Effective Date: ${updatedAt}` : <>Effective Date: March <CurrentYear fallback="2025" /></>} • Version {version} • Operating Entity:{" "}
            <a href="https://hyperlogics.web.app/" target="_blank" rel="noopener noreferrer" className="text-cyan-600 font-extrabold hover:underline">
              HyperLogics InfoTech
            </a>
          </p>
        </div>

        {/* Executive Real-Time Guarantee Box */}
        <div className="p-5 rounded-2xl bg-white border border-cyan-200 text-slate-800 text-sm space-y-2 shadow-lg shadow-cyan-500/10">
          <h3 className="font-black text-cyan-700 text-base flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-cyan-600" /> Real-Time Processing & ZERO Server Storage Rules
          </h3>
          <p className="leading-relaxed font-bold text-slate-900">
            Uploaded photos are NEVER stored or saved on any server disk or database. Editing happens in real-time in your browser session, and all image data is IMMEDIATELY REMOVED & DELETED as soon as you close the browser tab or refresh the page!
          </p>
        </div>

        {/* Main Terms Dynamic HTML Document Container */}
        <div className="glass-card bg-white/95 rounded-3xl p-6 sm:p-10 border border-slate-200 space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed shadow-xl">
          <div
            className="prose prose-slate max-w-none text-slate-800 leading-relaxed space-y-4 font-sans"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
