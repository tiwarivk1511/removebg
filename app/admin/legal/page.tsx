"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import AdminSidebar from "@/components/AdminSidebar";
import AdminHeader from "@/components/AdminHeader";
import { fetchLegalPolicy, saveLegalPolicyInDb, LegalPolicyItem } from "@/lib/supabase";
import {
  FileText,
  ShieldCheck,
  CheckCircle2,
  Save,
  RotateCcw,
  Eye,
  Edit3,
  Clock,
  Sparkles,
  Zap,
  Globe,
  Lock,
  FileCheck,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  List,
  ListOrdered,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Link2,
  Quote,
  Code,
  Heading1,
  Heading2,
  Heading3,
  Code2,
  X,
  ExternalLink,
} from "lucide-react";

const DEFAULT_PRIVACY_HTML = `<p>At <strong>removebg</strong> (operated by <strong>HyperLogics InfoTech</strong> - <a href="https://hyperlogics.web.app/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 font-extrabold hover:underline">https://hyperlogics.web.app/</a>), we guarantee complete privacy over your visual media:</p>

<h3 class="text-lg font-black text-slate-900 mt-6 mb-2">1. ZERO Server Storage & Instant Tab-Close Auto-Deletion</h3>
<ul class="list-disc list-inside space-y-2 pl-2 font-medium text-slate-700">
  <li><strong>NO Server Disk Storage:</strong> Your uploaded photos are NEVER saved or stored on any server hard drive, database, or cloud disk.</li>
  <li><strong>Real-Time Live Editing:</strong> Background removal occurs strictly in real time in your active browser session.</li>
  <li><strong>Instant Tab-Close / Refresh Deletion:</strong> As soon as you close the browser tab or refresh the page, all image data, previews, and memory buffers are immediately and permanently deleted from the portal.</li>
  <li><strong>NO AI Model Training:</strong> Your images are NEVER used to train public AI models, machine learning datasets, or third-party algorithms.</li>
  <li><strong>NO Search Engine Indexing:</strong> Your images remain 100% private and are NEVER indexed, crawled, or made visible to web search engines.</li>
</ul>

<h3 class="text-lg font-black text-slate-900 mt-6 mb-2">2. You Retain 100% Ownership & Copyright</h3>
<p>You retain <strong>100% full copyright and ownership</strong> over all original images you upload, as well as the processed transparent PNG cutouts you download. You are completely free to use your exported cutouts for commercial, personal, e-commerce, or marketing projects.</p>

<h3 class="text-lg font-black text-slate-900 mt-6 mb-2">3. Advertising Cookies & Analytics (GDPR / CCPA)</h3>
<p>To keep removebg 100% free for users worldwide, we display non-intrusive banner advertisements and measure site performance:</p>
<ul class="list-disc list-inside space-y-2 pl-2 font-medium text-slate-700">
  <li><strong>Google AdSense & Cookies:</strong> Third-party ad networks (like Google AdSense) may use cookies to serve relevant ads based on general website traffic.</li>
  <li><strong>Opt-Out Standards:</strong> Users in the EU (GDPR) and California (CCPA) can manage or opt out of personalized ad tracking anytime via Google's official Ad Settings page.</li>
</ul>

<h3 class="text-lg font-black text-slate-900 mt-6 mb-2">4. Service Provider & Contact Info</h3>
<div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm space-y-1 mt-3">
  <span class="font-black text-slate-900 text-base">HyperLogics InfoTech</span><br />
  <span class="text-slate-700 font-semibold">SaaS Platform Operator for removebg</span><br />
  Official Portal: <a href="https://hyperlogics.web.app/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:underline font-extrabold">https://hyperlogics.web.app/</a>
</div>`;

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

export default function AdminLegalCmsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"privacy" | "terms">("privacy");
  const [privacyPolicy, setPrivacyPolicy] = useState<LegalPolicyItem>({
    policy_type: "privacy",
    title: "Privacy Policy & Zero Server Storage Guarantee",
    content: DEFAULT_PRIVACY_HTML,
    version: "v1.2",
    updated_at: new Date().toISOString(),
  });

  const [termsPolicy, setTermsPolicy] = useState<LegalPolicyItem>({
    policy_type: "terms",
    title: "Terms and Conditions & Commercial Usage License",
    content: DEFAULT_TERMS_HTML,
    version: "v1.2",
    updated_at: new Date().toISOString(),
  });

  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [sourceCodeMode, setSourceCodeMode] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const [saveToast, setSaveToast] = useState<string | null>(null);

  // Custom Hyperlink Modal States
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [linkUrl, setLinkUrl] = useState("https://");
  const [linkText, setLinkText] = useState("");
  const [linkTargetBlank, setLinkTargetBlank] = useState(true);

  const editorRef = useRef<HTMLDivElement | null>(null);
  const savedSelectionRange = useRef<Range | null>(null);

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

  const loadPolicies = useCallback(async () => {
    setLoading(true);
    try {
      const [privData, termsData] = await Promise.all([
        fetchLegalPolicy("privacy"),
        fetchLegalPolicy("terms"),
      ]);

      if (privData) setPrivacyPolicy(privData);
      if (termsData) setTermsPolicy(termsData);
    } catch (e) {
      console.error("Failed to load legal policies:", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!checkAuth()) return;
    void loadPolicies();
  }, [checkAuth, loadPolicies]);

  const activePolicy = activeTab === "privacy" ? privacyPolicy : termsPolicy;

  // Sync ContentEditable Div with activePolicy content
  useEffect(() => {
    if (editorRef.current && !sourceCodeMode && !previewMode) {
      if (editorRef.current.innerHTML !== activePolicy.content) {
        editorRef.current.innerHTML = activePolicy.content;
      }
    }
  }, [activePolicy.content, activeTab, sourceCodeMode, previewMode]);

  const handleTextChange = (field: keyof LegalPolicyItem, value: string) => {
    if (activeTab === "privacy") {
      setPrivacyPolicy((prev) => ({ ...prev, [field]: value }));
    } else {
      setTermsPolicy((prev) => ({ ...prev, [field]: value }));
    }
  };

  const handleEditorInput = () => {
    if (editorRef.current) {
      handleTextChange("content", editorRef.current.innerHTML);
    }
  };

  // WYSIWYG Executive Formatting Commands
  const formatCmd = (command: string, value: string | undefined = undefined) => {
    if (editorRef.current) {
      editorRef.current.focus();
    }
    document.execCommand(command, false, value);
    handleEditorInput();
  };

  // Open Custom Hyperlink Modal
  const openLinkModal = () => {
    if (typeof window !== "undefined") {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0) {
        savedSelectionRange.current = sel.getRangeAt(0).cloneRange();
        const selectedText = sel.toString();
        if (selectedText) setLinkText(selectedText);
      }
    }
    setShowLinkModal(true);
  };

  // Apply Custom Link from Modal
  const applyCustomLink = () => {
    if (!linkUrl || linkUrl.trim() === "" || linkUrl === "https://") {
      alert("Please enter a valid URL (e.g. https://hyperlogics.web.app/)");
      return;
    }

    if (editorRef.current) {
      editorRef.current.focus();

      // Restore saved text selection range
      if (savedSelectionRange.current && typeof window !== "undefined") {
        const sel = window.getSelection();
        if (sel) {
          sel.removeAllRanges();
          sel.addRange(savedSelectionRange.current);
        }
      }

      const targetAttr = linkTargetBlank ? 'target="_blank" rel="noopener noreferrer"' : '';
      const anchorHtml = `<a href="${linkUrl.trim()}" ${targetAttr} class="text-cyan-600 font-extrabold hover:underline">${linkText.trim() || linkUrl.trim()}</a>`;

      document.execCommand("insertHTML", false, anchorHtml);
      handleEditorInput();
    }

    setShowLinkModal(false);
    setLinkUrl("https://");
    setLinkText("");
  };

  const handlePublish = async () => {
    setIsSaving(true);
    try {
      const res = await saveLegalPolicyInDb({
        policy_type: activeTab,
        title: activePolicy.title,
        content: activePolicy.content,
        version: activePolicy.version,
      });

      if (res.success) {
        setSaveToast(`${activeTab === "privacy" ? "Privacy Policy" : "Terms & Conditions"} Published Successfully to Live Website! 🚀`);
        setTimeout(() => setSaveToast(null), 4000);
      }
    } catch (e: any) {
      alert(`Publish error: ${e.message}`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleResetDefault = () => {
    if (confirm("Reset this legal document content to default template?")) {
      if (activeTab === "privacy") {
        setPrivacyPolicy((prev) => ({ ...prev, content: DEFAULT_PRIVACY_HTML }));
      } else {
        setTermsPolicy((prev) => ({ ...prev, content: DEFAULT_TERMS_HTML }));
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col items-center justify-center space-y-4 font-sans">
        <div className="w-12 h-12 rounded-full border-4 border-cyan-200 border-t-cyan-600 animate-spin" />
        <p className="text-sm font-extrabold text-cyan-700">Loading Professional Legal HTML Editor...</p>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col lg:flex-row bg-slate-50 text-slate-900 font-sans selection:bg-cyan-500 selection:text-white relative overflow-hidden bg-grid-pattern">
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-400/15 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[700px] h-[700px] bg-blue-500/10 rounded-full blur-[170px] pointer-events-none" />

      {/* Sidebar Navigation */}
      <AdminSidebar />

      {/* Main Single Page Area */}
      <div className="flex-1 flex flex-col min-w-0 w-full h-full overflow-y-auto z-10 scroll-smooth">
        <main className="max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-8 space-y-6 sm:space-y-8">
          {/* Header */}
          <AdminHeader
            title="Legal CMS & HTML Policy Editor"
            subtitle="Professional WYSIWYG HTML editor to compose, format, and publish live Privacy Policies and Terms & Conditions."
            onRefresh={loadPolicies}
          />

          {/* Toast Notification */}
          <AnimatePresence>
            {saveToast && (
              <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="p-4 rounded-2xl bg-emerald-500 text-white font-extrabold text-xs shadow-xl flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-100 shrink-0" />
                  <span>{saveToast}</span>
                </div>
                <button onClick={() => setSaveToast(null)} className="text-emerald-100 hover:text-white font-black text-sm">
                  ✕
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Policy Selector Tabs Bar (Sticky Top Navigation Bar) */}
          <div className="sticky top-0 z-40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-3xl bg-white/95 border border-slate-200 shadow-xl shadow-slate-200/40 backdrop-blur-xl transition-all">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab("privacy")}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black transition-all ${
                  activeTab === "privacy"
                    ? "bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white shadow-md shadow-cyan-500/20"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200"
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Privacy Policy CMS</span>
              </button>

              <button
                onClick={() => setActiveTab("terms")}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black transition-all ${
                  activeTab === "terms"
                    ? "bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white shadow-md shadow-cyan-500/20"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200"
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Terms & Conditions CMS</span>
              </button>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setSourceCodeMode(!sourceCodeMode)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-extrabold border transition-all ${
                  sourceCodeMode ? "bg-purple-50 text-purple-700 border-purple-300" : "bg-slate-100 text-slate-700 border-slate-200"
                }`}
              >
                <Code2 className="w-4 h-4" />
                <span>{sourceCodeMode ? "Visual Editor" : "HTML Source"}</span>
              </button>

              <button
                onClick={() => setPreviewMode(!previewMode)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-extrabold border transition-all ${
                  previewMode ? "bg-cyan-50 text-cyan-700 border-cyan-300" : "bg-slate-100 text-slate-700 border-slate-200"
                }`}
              >
                <Eye className="w-4 h-4" />
                <span>{previewMode ? "Edit Mode" : "Preview Mode"}</span>
              </button>

              <button
                onClick={handleResetDefault}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold border border-slate-200 transition-all"
              >
                <RotateCcw className="w-4 h-4 text-slate-500" />
                <span>Reset Default</span>
              </button>

              <button
                onClick={handlePublish}
                disabled={isSaving}
                className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-md shadow-emerald-600/20 transition-all active:scale-95 disabled:opacity-50"
              >
                <Save className={`w-4 h-4 ${isSaving ? "animate-spin" : ""}`} />
                <span>{isSaving ? "Publishing..." : "Publish to Live Site"}</span>
              </button>
            </div>
          </div>

          {/* Legal Editor Panel */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white/95 border border-slate-200 shadow-xl shadow-slate-200/50 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 space-y-1.5">
                <label className="text-xs font-black text-slate-700 uppercase tracking-wider block">Document Title</label>
                <input
                  type="text"
                  value={activePolicy.title}
                  onChange={(e) => handleTextChange("title", e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-black text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/30"
                  placeholder="e.g. Privacy Policy & Zero Server Storage Guarantee"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-700 uppercase tracking-wider block">Document Version</label>
                <input
                  type="text"
                  value={activePolicy.version}
                  onChange={(e) => handleTextChange("version", e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-black text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/30"
                  placeholder="e.g. v1.2"
                />
              </div>
            </div>

            {/* WYSIWYG PROFESSIONAL TOOLBAR (Sticky Toolbar) */}
            {!sourceCodeMode && !previewMode && (
              <div className="sticky top-16 sm:top-20 z-30 p-2.5 rounded-2xl bg-white/95 border border-slate-200/90 flex flex-wrap items-center gap-1.5 shadow-md backdrop-blur-xl transition-all">
                {/* Headings Dropdown */}
                <select
                  onMouseDown={(e) => e.stopPropagation()}
                  onChange={(e) => formatCmd("formatBlock", e.target.value)}
                  className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-black text-slate-700 focus:outline-none"
                >
                  <option value="p">Paragraph</option>
                  <option value="h1">Heading 1 (H1)</option>
                  <option value="h2">Heading 2 (H2)</option>
                  <option value="h3">Heading 3 (H3)</option>
                </select>

                <div className="w-px h-6 bg-slate-300 mx-1" />

                {/* Text Formatting */}
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => formatCmd("bold")}
                  className="p-2 rounded-xl bg-white hover:bg-slate-200 text-slate-700 font-extrabold border border-slate-200 transition-all active:scale-95"
                  title="Bold (Ctrl+B)"
                >
                  <Bold className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => formatCmd("italic")}
                  className="p-2 rounded-xl bg-white hover:bg-slate-200 text-slate-700 font-extrabold border border-slate-200 transition-all active:scale-95"
                  title="Italic (Ctrl+I)"
                >
                  <Italic className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => formatCmd("underline")}
                  className="p-2 rounded-xl bg-white hover:bg-slate-200 text-slate-700 font-extrabold border border-slate-200 transition-all active:scale-95"
                  title="Underline (Ctrl+U)"
                >
                  <Underline className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => formatCmd("strikeThrough")}
                  className="p-2 rounded-xl bg-white hover:bg-slate-200 text-slate-700 font-extrabold border border-slate-200 transition-all active:scale-95"
                  title="Strikethrough"
                >
                  <Strikethrough className="w-4 h-4" />
                </button>

                <div className="w-px h-6 bg-slate-300 mx-1" />

                {/* Lists */}
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => formatCmd("insertUnorderedList")}
                  className="p-2 rounded-xl bg-white hover:bg-slate-200 text-slate-700 font-extrabold border border-slate-200 transition-all active:scale-95"
                  title="Bullet List"
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => formatCmd("insertOrderedList")}
                  className="p-2 rounded-xl bg-white hover:bg-slate-200 text-slate-700 font-extrabold border border-slate-200 transition-all active:scale-95"
                  title="Numbered List"
                >
                  <ListOrdered className="w-4 h-4" />
                </button>

                <div className="w-px h-6 bg-slate-300 mx-1" />

                {/* Alignment */}
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => formatCmd("justifyLeft")}
                  className="p-2 rounded-xl bg-white hover:bg-slate-200 text-slate-700 font-extrabold border border-slate-200 transition-all active:scale-95"
                  title="Align Left"
                >
                  <AlignLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => formatCmd("justifyCenter")}
                  className="p-2 rounded-xl bg-white hover:bg-slate-200 text-slate-700 font-extrabold border border-slate-200 transition-all active:scale-95"
                  title="Align Center"
                >
                  <AlignCenter className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => formatCmd("justifyRight")}
                  className="p-2 rounded-xl bg-white hover:bg-slate-200 text-slate-700 font-extrabold border border-slate-200 transition-all active:scale-95"
                  title="Align Right"
                >
                  <AlignRight className="w-4 h-4" />
                </button>

                <div className="w-px h-6 bg-slate-300 mx-1" />

                {/* Link Modal Button */}
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={openLinkModal}
                  className="p-2 rounded-xl bg-white hover:bg-slate-200 text-slate-700 font-extrabold border border-slate-200 transition-all active:scale-95"
                  title="Insert Custom Hyperlink"
                >
                  <Link2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => formatCmd("formatBlock", "blockquote")}
                  className="p-2 rounded-xl bg-white hover:bg-slate-200 text-slate-700 font-extrabold border border-slate-200 transition-all active:scale-95"
                  title="Insert Blockquote"
                >
                  <Quote className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Content Canvas / Textarea / Live HTML Preview */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-black text-slate-700 uppercase tracking-wider flex items-center gap-2">
                  <Edit3 className="w-4 h-4 text-cyan-600" />
                  <span>
                    {sourceCodeMode
                      ? "HTML Source Code Editor"
                      : previewMode
                      ? "Live Document Preview"
                      : "WYSIWYG Rich Text Canvas"}
                  </span>
                </label>
                <span className="text-[11px] font-bold text-slate-500">
                  Last Updated: {new Date(activePolicy.updated_at).toLocaleString()}
                </span>
              </div>

              {previewMode ? (
                <div className="p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200 text-sm text-slate-800 leading-relaxed space-y-4 font-sans max-h-[500px] overflow-y-auto">
                  <div className="p-4 rounded-2xl bg-cyan-50 border border-cyan-200 text-cyan-800 font-extrabold text-xs mb-4">
                    🔍 Live Preview Mode: This is how your HTML document will render on the live public website.
                  </div>
                  <h1 className="text-2xl font-black text-slate-900 border-b border-slate-200 pb-2">{activePolicy.title}</h1>
                  <div className="prose prose-slate max-w-none font-medium leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:my-1" dangerouslySetInnerHTML={{ __html: activePolicy.content }} />
                </div>
              ) : sourceCodeMode ? (
                <textarea
                  rows={18}
                  value={activePolicy.content}
                  onChange={(e) => handleTextChange("content", e.target.value)}
                  className="w-full p-5 rounded-3xl bg-slate-900 text-cyan-300 border border-slate-800 text-xs font-mono font-bold leading-relaxed focus:outline-none focus:ring-2 focus:ring-cyan-500/30 resize-y shadow-2xl"
                  placeholder="Enter policy terms in raw HTML..."
                />
              ) : (
                <div
                  ref={editorRef}
                  contentEditable
                  onInput={handleEditorInput}
                  className="w-full min-h-[400px] p-6 rounded-3xl bg-slate-50 border border-slate-200 text-sm text-slate-900 leading-relaxed font-sans focus:outline-none focus:ring-2 focus:ring-cyan-500/30 overflow-y-auto prose prose-slate max-w-none shadow-inner [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:my-1"
                />
              )}
            </div>
          </div>
        </main>
      </div>

      {/* CUSTOM GLASSMORPHIC HYPERLINK MODAL */}
      <AnimatePresence>
        {showLinkModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLinkModal(false)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-md"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xl space-y-6 z-10 font-sans"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-cyan-50 text-cyan-600 border border-cyan-200">
                    <Link2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900">Insert Hyperlink</h3>
                    <p className="text-xs font-semibold text-slate-500">Configure custom URL and link label</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowLinkModal(false)}
                  className="p-2 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-700 uppercase tracking-wider block">Target URL Address</label>
                  <input
                    type="url"
                    value={linkUrl}
                    onChange={(e) => setLinkUrl(e.target.value)}
                    placeholder="https://hyperlogics.web.app/"
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/30"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-700 uppercase tracking-wider block">Link Display Text</label>
                  <input
                    type="text"
                    value={linkText}
                    onChange={(e) => setLinkText(e.target.value)}
                    placeholder="e.g. HyperLogics Official Website"
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/30"
                  />
                </div>

                <label className="flex items-center gap-2.5 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={linkTargetBlank}
                    onChange={(e) => setLinkTargetBlank(e.target.checked)}
                    className="w-4 h-4 rounded text-cyan-600 focus:ring-cyan-500"
                  />
                  <span className="text-xs font-extrabold text-slate-700">Open link in a new tab (<code className="font-mono text-cyan-700">target="_blank"</code>)</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowLinkModal(false)}
                  className="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={applyCustomLink}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-black text-xs shadow-md shadow-cyan-500/20 transition-all active:scale-95"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Insert Link</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
