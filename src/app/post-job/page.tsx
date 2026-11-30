"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Lock,
  Plus,
  X,
  Sparkles,
  Search,
} from "lucide-react";
import { useLanguage } from "../components/language-context";

const LISTED_TAGS = [
  "Web Development",
  "UI/UX Designer",
  "Graphic Designer",
  "Animation",
  "Video Editor",
  "Content Creator",
  "3D Artist",
  "Brand Identity",
  "Illustration",
  "Copywriting",
  "Mobile App",
  "Frontend Developer",
  "Backend Developer",
  "Fullstack Developer",
  "Motion Graphics",
  "Logo Design",
  "Social Media",
  "Photography",
  "Voice Over",
  "Sound Design",
  "Pitch Deck",
  "SEO & Growth",
];

function PostJobFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { lang } = useLanguage();

  const [step, setStep] = useState<1 | 2>(1);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");

  // # JOB BRIEF FIELDS (NO FIXED LIMITS — JUST MIN <= MAX)
  const [title, setTitle] = useState("");
  const [minBudget, setMinBudget] = useState("");
  const [maxBudget, setMaxBudget] = useState("");
  const [budgetError, setBudgetError] = useState("");
  const [timeline, setTimeline] = useState("1–2 Weeks");
  const [selectedTags, setSelectedTags] = useState<string[]>([
    "Web Development",
  ]);
  const [tagSearch, setTagSearch] = useState("");
  const [description, setDescription] = useState("");
  const [showAuthNotice, setShowAuthNotice] = useState(false);

  useEffect(() => {
    const initialTitle = searchParams.get("title");
    if (initialTitle) setTitle(initialTitle);

    try {
      const saved = JSON.parse(localStorage.getItem("karya_user") || "{}");
      if (saved.name) {
        setIsLoggedIn(true);
        setUserName(saved.name.split("@").at(0) || saved.name);
      }
    } catch {}
  }, [searchParams]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const formatRupiah = (num: number) => `Rp ${num.toLocaleString("id-ID")}`;

  const getFormattedBudgetRange = () => {
    const minVal = Number(minBudget);
    const maxVal = Number(maxBudget);
    if (minVal && maxVal && maxVal > minVal) {
      return `${formatRupiah(minVal)} – ${formatRupiah(maxVal)}`;
    }
    if (minVal) {
      return `${lang === "id" ? "Mulai" : "From"} ${formatRupiah(minVal)}`;
    }
    return lang === "id" ? "Negosiasi" : "Negotiable";
  };

  const handleGoToReview = (e: React.FormEvent) => {
    e.preventDefault();
    setBudgetError("");

    const minVal = Number(minBudget);
    const maxVal = maxBudget ? Number(maxBudget) : null;

    if (!title.trim()) return;
    if (!minBudget || minVal <= 0) {
      setBudgetError(
        lang === "id"
          ? "Masukkan anggaran minimum."
          : "Please enter a minimum budget."
      );
      return;
    }
    if (maxVal !== null && maxVal < minVal) {
      setBudgetError(
        lang === "id"
          ? "Anggaran maksimum harus lebih besar atau sama dengan minimum."
          : "Maximum budget must be greater than or equal to minimum."
      );
      return;
    }

    setStep(2);
  };

  const handleFinalPublish = () => {
    if (!isLoggedIn) {
      setShowAuthNotice(true);
      return;
    }

    const newJob = {
      id: Date.now(),
      title: title.trim(),
      company: userName || "Karya Hirer",
      budget: getFormattedBudgetRange(),
      tags: selectedTags.length > 0 ? selectedTags : ["Web Development"],
      description: `${description.trim()}${
        timeline
          ? ` (${lang === "id" ? "Estimasi" : "Timeline"}: ${timeline})`
          : ""
      }`,
      posted: lang === "id" ? "Baru saja" : "Just now",
      applied: false,
    };

    try {
      const existing = JSON.parse(localStorage.getItem("karya_jobs") || "[]");
      localStorage.setItem("karya_jobs", JSON.stringify([newJob, ...existing]));
    } catch {}

    router.push("/jobs");
  };

  const filteredTags = LISTED_TAGS.filter((t) =>
    t.toLowerCase().includes(tagSearch.toLowerCase())
  );
  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans py-10 px-4">
      <div className="max-w-xl mx-auto space-y-6">
        {/* # TOP BACK BAR */}
        <div className="flex items-center justify-between">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-500 hover:text-zinc-900 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              {lang === "id" ? "Kembali ke Lowongan" : "Back to Job Board"}
            </span>
          </Link>
          <span className="text-xs font-bold text-[#D3652B]">
            {lang === "id" ? `Langkah ${step} dari 2` : `Step ${step} of 2`}
          </span>
        </div>

        {/* # CENTERED BOX WITH DEEP SHADOW */}
        <div className="rounded-3xl bg-white border border-zinc-200/90 shadow-xl shadow-zinc-200/70 p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
              {step === 1
                ? lang === "id"
                  ? "Detail Brief Proyek"
                  : "Project Brief Details"
                : lang === "id"
                ? "Tinjau & Terbitkan"
                : "Review & Publish"}
            </h1>
            <p className="text-xs text-zinc-500">
              {lang === "id"
                ? "0% komisi platform — terhubung langsung dengan kreator Indonesia."
                : "0% platform fee — connect directly with independent Indonesian creators."}
            </p>
          </div>

          {step === 1 ? (
            <form onSubmit={handleGoToReview} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-700">
                  {lang === "id" ? "Judul Proyek *" : "Project Title *"}
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Next.js Landing Page & Branding"
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm focus:bg-white focus:outline-none focus:border-[#D3652B]"
                />
              </div>

              {/* # MIN & MAX BUDGET INPUTS (MIN <= MAX, NO FIXED CAPS) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-700">
                    {lang === "id" ? "Min Budget (IDR) *" : "Min Budget (IDR) *"}
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={minBudget}
                    onChange={(e) => setMinBudget(e.target.value)}
                    placeholder="e.g. 500000"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm focus:bg-white focus:outline-none focus:border-[#D3652B]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-700">
                    {lang === "id"
                      ? "Max Budget (Opsional)"
                      : "Max Budget (Optional)"}
                  </label>
                  <input
                    type="number"
                    min={Number(minBudget) || 1}
                    value={maxBudget}
                    onChange={(e) => setMaxBudget(e.target.value)}
                    placeholder="e.g. 2000000"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm focus:bg-white focus:outline-none focus:border-[#D3652B]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-700">
                    {lang === "id" ? "Estimasi Waktu" : "Timeline"}
                  </label>
                  <input
                    type="text"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    placeholder="e.g. 2 Weeks"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm focus:bg-white focus:outline-none focus:border-[#D3652B]"
                  />
                </div>
              </div>

              {budgetError && (
                <p className="text-xs font-semibold text-rose-600">
                  {budgetError}
                </p>
              )}

              {/* # SEARCHABLE LISTED-ONLY SKILL TAGS PICKER */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-zinc-700">
                    {lang === "id"
                      ? "Tag Keahlian (Pilih dari Daftar)"
                      : "Skill Tags (Listed Only)"}
                  </label>
                  <span className="text-[11px] text-zinc-400">
                    {selectedTags.length}{" "}
                    {lang === "id" ? "dipilih" : "selected"}
                  </span>
                </div>

                <div className="relative flex items-center">
                  <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3.5 pointer-events-none" />
                  <input
                    type="text"
                    value={tagSearch}
                    onChange={(e) => setTagSearch(e.target.value)}
                    placeholder={
                      lang === "id"
                        ? "Cari tag keahlian yang tersedia..."
                        : "Search listed skill tags..."
                    }
                    className="w-full pl-9 pr-8 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:border-[#D3652B]"
                  />
                  {tagSearch && (
                    <button
                      type="button"
                      onClick={() => setTagSearch("")}
                      className="w-4 h-4 rounded-full bg-zinc-300 text-white flex items-center justify-center absolute right-3 cursor-pointer"
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto p-1">
                  {filteredTags.length > 0 ? (
                    filteredTags.map((tag) => {
                      const active = selectedTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => toggleTag(tag)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer inline-flex items-center gap-1 ${
                            active
                              ? "bg-[#D3652B] text-white shadow-2xs"
                              : "bg-zinc-100 text-zinc-600 hover:bg-orange-50 hover:text-[#D3652B]"
                          }`}
                        >
                          {active ? (
                            <X className="w-3 h-3" />
                          ) : (
                            <Plus className="w-3 h-3" />
                          )}
                          <span>{tag}</span>
                        </button>
                      );
                    })
                  ) : (
                    <p className="text-xs text-zinc-400 py-2 px-1">
                      {lang === "id"
                        ? "Tag tidak ditemukan dalam daftar."
                        : "No matching listed tag found."}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-700">
                  {lang === "id"
                    ? "Deskripsi Deliverables"
                    : "Deliverables & Scope"}
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={
                    lang === "id"
                      ? "Jelaskan hasil akhir yang kamu butuhkan..."
                      : "Describe what you need built or designed..."
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm focus:bg-white focus:outline-none focus:border-[#D3652B] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-zinc-900 text-white text-xs font-bold hover:bg-[#D3652B] transition cursor-pointer"
              >
                {lang === "id" ? "Lanjut ke Tinjauan →" : "Continue to Review →"}
              </button>
            </form>
          ) : (
            /* # STEP 2: CHECKUP & LOGIN VERIFICATION BEFORE POSTING */
            <div className="space-y-5">
              <div className="p-5 rounded-2xl bg-zinc-50 border border-zinc-200/80 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-zinc-500">
                      {isLoggedIn
                        ? userName
                        : lang === "id"
                        ? "Tamu (Belum Masuk)"
                        : "Guest (Not Logged In)"}
                    </p>
                    <h2 className="text-lg font-bold text-zinc-900 mt-0.5">
                      {title}
                    </h2>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-xs font-extrabold text-[#D3652B] shrink-0">
                    {getFormattedBudgetRange()}
                  </span>
                </div>

                {description && (
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    {description}
                  </p>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {selectedTags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded-full bg-white border border-zinc-200 text-[11px] font-semibold text-zinc-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* # LOGIN STATUS CHECK */}
              {isLoggedIn ? (
                <div className="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-center gap-2.5 text-xs text-emerald-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    {lang === "id"
                      ? `Masuk sebagai ${userName} — siap diterbitkan ke Lowongan Kerja.`
                      : `Signed in as ${userName} — ready to publish to Job Board.`}
                  </span>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                    <Lock className="w-4 h-4 text-amber-600" />
                    <span>
                      {lang === "id"
                        ? "Login diperlukan sebelum menerbitkan lowongan"
                        : "Login required before publishing"}
                    </span>
                  </div>
                  <p className="text-xs text-amber-800">
                    {lang === "id"
                      ? "Silakan masuk atau daftar akun Karya terlebih dahulu agar pelamar bisa menghubungimu."
                      : "Please sign in or create your Karya account first so creators can message you."}
                  </p>
                  <Link
                    href="/onboarding"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D3652B] text-white text-xs font-bold hover:bg-[#B85420] transition"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>
                      {lang === "id"
                        ? "Daftar / Masuk Sekarang"
                        : "Sign Up / Login Now"}
                    </span>
                  </Link>
                </div>
              )}

              {showAuthNotice && !isLoggedIn && (
                <p className="text-xs font-semibold text-rose-600 text-center">
                  {lang === "id"
                    ? "Kamu harus login terlebih dahulu sebelum memposting proyek."
                    : "You must be logged in before posting a job."}
                </p>
              )}

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-5 py-3 rounded-full border border-zinc-200 text-xs font-bold text-zinc-700 hover:bg-zinc-50 transition cursor-pointer"
                >
                  {lang === "id" ? "← Ubah Detail" : "← Edit Details"}
                </button>
                <button
                  type="button"
                  onClick={handleFinalPublish}
                  className="flex-1 py-3 rounded-full bg-[#D3652B] text-white text-xs font-bold hover:bg-[#B85420] shadow-md shadow-[#D3652B]/25 transition cursor-pointer"
                >
                  {lang === "id"
                    ? "Terbitkan Lowongan Sekarang"
                    : "Publish Job Now"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function PostJobPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <PostJobFormContent />
    </Suspense>
  );
}

