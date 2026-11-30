"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Plus,
  X,
  Briefcase,
  Clock,
  Check,
  Tag,
  Search,
  Send,
  UserCheck,
} from "lucide-react";
import { useLanguage } from "../../components/language-context";

type ApplicantPitch = {
  id: number;
  name: string;
  handle: string;
  avatar: string | null;
  message: string;
  time: string;
};

type JobItem = {
  id: number;
  title: string;
  company: string;
  avatar: string | null;
  budget: string;
  tags: string[];
  description: string;
  posted: string;
  isMine?: boolean;
  applied: boolean;
  applicants: ApplicantPitch[];
};

const AVAILABLE_TAGS = [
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
];

const INITIAL_OPEN_JOBS: JobItem[] = [
  {
    id: 1,
    title: "Next.js Storefront & Brand Identity",
    company: "Kopi Nusantara Studio",
    avatar: "",
    budget: "Rp 3.500.000 – Rp 5.000.000",
    tags: ["Web Development", "UI/UX Designer", "Brand Identity"],
    description:
      "Looking for an Indonesian web developer & designer to craft a fast, responsive landing page and clean visual identity for our specialty coffee launch.",
    posted: "Dec 1",
    isMine: false,
    applied: false,
    applicants: [
      {
        id: 101,
        name: "Raka Pratama",
        handle: "@rakapratama",
        avatar: null,
        message:
          "Hi! I'm a Surabaya-based Next.js & UI designer with 4 years of F&B storefront experience. Happy to share my Figma & live links!",
        time: "1h ago",
      },
    ],
  },
];

export default function JobBoardPage() {
  const { lang } = useLanguage();
  const [currentUser, setCurrentUser] = useState({
    name: "Kreator Karya",
    avatar: null as string | null,
  });

  const [jobs, setJobs] = useState<JobItem[]>(INITIAL_OPEN_JOBS);
  const [activeJobId, setActiveJobId] = useState<number | null>(null);
  const [pitchText, setPitchText] = useState("");

  // # FILTERS: TOGGLEABLE 'ALL', 'MY POSTS', & SKILL TAGS
  const [allActive, setAllActive] = useState(true);
  const [myPostsOnly, setMyPostsOnly] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [tagModalOpen, setTagModalOpen] = useState(false);
  const [tagSearch, setTagSearch] = useState("");

  useEffect(() => {
    try {
      const savedUser = JSON.parse(localStorage.getItem("karya_user") || "{}");
      const cleanName = savedUser.name
        ? savedUser.name.split("@").at(0) || savedUser.name
        : "Kreator Karya";
      if (savedUser.name) {
        setCurrentUser({
          name: cleanName,
          avatar: savedUser.avatar || null,
        });
      }

      const savedJobs = JSON.parse(localStorage.getItem("karya_jobs") || "[]");
      if (Array.isArray(savedJobs) && savedJobs.length > 0) {
        const normalized = savedJobs.map((j: JobItem) => ({
          ...j,
          avatar: j.avatar || savedUser.avatar || "/logo.png",
          isMine: j.company === cleanName,
          applicants: Array.isArray(j.applicants) ? j.applicants : [],
        }));
        setJobs([...normalized, ...INITIAL_OPEN_JOBS]);
      }
    } catch {}
  }, []);

  const handleToggleAll = () => {
    if (allActive) {
      setAllActive(false);
    } else {
      setAllActive(true);
      setMyPostsOnly(false);
      setSelectedTags([]);
    }
  };

  const handleToggleMyPosts = () => {
    const next = !myPostsOnly;
    setMyPostsOnly(next);
    if (next) setAllActive(false);
    else if (selectedTags.length === 0) setAllActive(true);
  };

  const handleToggleTag = (tag: string) => {
    setAllActive(false);
    if (selectedTags.includes(tag)) {
      const remaining = selectedTags.filter((t) => t !== tag);
      setSelectedTags(remaining);
      if (remaining.length === 0 && !myPostsOnly) setAllActive(true);
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  // # ONE-TIME APPLICATION CHAT PITCH
  const handleSendPitch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeJobId || !pitchText.trim()) return;

    const targetJob = jobs.find((j) => j.id === activeJobId);
    if (!targetJob || targetJob.applied) return;

    const newPitch: ApplicantPitch = {
      id: Date.now(),
      name: currentUser.name,
      handle: `@${currentUser.name.toLowerCase().replace(/\s+/g, "")}`,
      avatar: currentUser.avatar,
      message: pitchText.trim(),
      time: lang === "id" ? "Baru saja" : "Just now",
    };

    setJobs(
      jobs.map((j) =>
        j.id === activeJobId
          ? {
              ...j,
              applied: true,
              applicants: [...j.applicants, newPitch],
            }
          : j
      )
    );
    setPitchText("");
  };

  const filteredJobs = jobs.filter((job) => {
    if (myPostsOnly && !job.isMine) return false;
    if (!allActive && selectedTags.length > 0) {
      return job.tags.some((t) => selectedTags.includes(t));
    }
    return true;
  });

  const activeJob = jobs.find((j) => j.id === activeJobId) || null;
  return (
    <div>
      {/* # TOP HEADER: '+ POST A JOB' ON TOP, 'MY POSTS' FILTER RIGHT BELOW */}
      <div className="p-5 bg-zinc-50/60 border-b border-zinc-200/80 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-lg font-bold tracking-tight text-zinc-900">
              {lang === "id" ? "Lowongan Kerja" : "Job Board"}
            </h1>
            <p className="text-xs text-zinc-500">
              {lang === "id"
                ? "Klik kartu proyek untuk melihat pelamar & mengirim perkenalan."
                : "Click any job card to view applicants & send your one-time intro."}
            </p>
          </div>

          <div className="flex flex-col items-end gap-2 shrink-0">
            <Link
              href="/post-job"
              className="px-4 py-2 rounded-full bg-[#D3652B] text-white text-xs font-semibold hover:bg-[#B85420] shadow-sm shadow-[#D3652B]/25 transition inline-flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{lang === "id" ? "Pasang Lowongan" : "Post a Job"}</span>
            </Link>

            <button
              type="button"
              onClick={handleToggleMyPosts}
              className={`px-3.5 py-1 rounded-full text-[11px] font-semibold border transition cursor-pointer ${
                myPostsOnly
                  ? "bg-zinc-900 text-white border-zinc-900"
                  : "bg-white text-zinc-600 border-zinc-200/90 hover:border-zinc-300"
              }`}
            >
              {lang === "id" ? "Lowongan Saya" : "My Posts"}
            </button>
          </div>
        </div>

        {/* # INTERACTIVE TAG BAR: TOGGLEABLE 'ALL' + SELECTED TAGS + '+' PICKER */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleAll}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
              allActive
                ? "bg-zinc-900 text-white shadow-2xs"
                : "bg-white text-zinc-600 border border-zinc-200/90 hover:border-zinc-300"
            }`}
          >
            {lang === "id" ? "Semua" : "All"}
          </button>

          {selectedTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => handleToggleTag(tag)}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#D3652B] text-white shadow-2xs inline-flex items-center gap-1.5 hover:bg-[#B85420] transition cursor-pointer"
            >
              <span>{tag}</span>
              <X className="w-3 h-3 opacity-80" />
            </button>
          ))}

          <button
            type="button"
            onClick={() => setTagModalOpen(true)}
            aria-label="Add filter tag"
            className="w-8 h-8 rounded-full bg-white border border-dashed border-zinc-300 hover:border-[#D3652B] hover:text-[#D3652B] text-zinc-600 flex items-center justify-center transition cursor-pointer shadow-2xs"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* # CLICKABLE JOB CARDS (ALWAYS LEFT AVATAR, NO SEPARATE APPLY BUTTON) */}
      {filteredJobs.length === 0 ? (
        <div className="py-20 px-6 text-center space-y-2">
          <Briefcase className="w-6 h-6 text-zinc-300 mx-auto" />
          <p className="text-sm text-zinc-400">
            {lang === "id"
              ? "Belum ada lowongan yang cocok dengan filter ini."
              : "No open jobs matching this filter yet."}
          </p>
        </div>
      ) : (
        <div className="divide-y divide-zinc-200/80">
          {filteredJobs.map((job) => (
            <article
              key={job.id}
              onClick={() => {
                setActiveJobId(job.id);
                setPitchText("");
              }}
              className="px-5 py-4 flex gap-3.5 hover:bg-zinc-50/80 transition cursor-pointer group"
            >
              {/* # LEFT CIRCULAR AVATAR (ALWAYS SHOWN) */}
              <div className="w-11 h-11 rounded-full overflow-hidden bg-orange-50 border border-orange-200/80 text-[#D3652B] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                {job.avatar ? (
                  <img
                    src={job.avatar}
                    alt={job.company}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  job.company.slice(0, 2).toUpperCase()
                )}
              </div>

              {/* # RIGHT JOB CONTENT */}
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                      <span className="font-semibold text-zinc-700 truncate">
                        {job.company}
                      </span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1 shrink-0">
                        <Clock className="w-3 h-3" />
                        {job.posted}
                      </span>
                      {job.applied && (
                        <span className="ml-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                          {lang === "id" ? "Dilamar ✓" : "Applied ✓"}
                        </span>
                      )}
                    </div>
                    <h2 className="text-[15px] font-bold text-zinc-900 group-hover:text-[#D3652B] transition mt-0.5">
                      {job.title}
                    </h2>
                  </div>

                  <span className="px-3 py-1 rounded-full bg-orange-50 border border-orange-200/70 text-xs font-extrabold text-[#D3652B] shrink-0">
                    {job.budget}
                  </span>
                </div>

                {job.description && (
                  <p className="text-xs text-zinc-600 leading-relaxed line-clamp-2">
                    {job.description}
                  </p>
                )}

                <div className="flex items-center justify-between pt-0.5">
                  <div className="flex flex-wrap gap-1.5">
                    {job.tags.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full bg-zinc-100 text-zinc-700 text-[11px] font-semibold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <span className="text-[11px] font-semibold text-zinc-400 shrink-0 ml-2">
                    {job.applicants.length}{" "}
                    {lang === "id" ? "pelamar" : "applicants"}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
      {/* # POPUP 1: JOB DETAIL + PUBLIC APPLICANT THREAD + ONE-TIME PITCH INPUT */}
      {activeJob && (
        <div
          onClick={() => setActiveJobId(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-white shadow-2xl border border-zinc-100 overflow-hidden flex flex-col max-h-[85vh]"
          >
            {/* # MODAL HEADER */}
            <div className="p-5 border-b border-zinc-100 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full overflow-hidden bg-orange-50 border border-orange-200/80 text-[#D3652B] flex items-center justify-center font-bold text-xs shrink-0">
                  {activeJob.avatar ? (
                    <img
                      src={activeJob.avatar}
                      alt={activeJob.company}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    activeJob.company.slice(0, 2).toUpperCase()
                  )}
                </div>
                <div>
                  <p className="text-xs font-semibold text-zinc-500">
                    {activeJob.company} · {activeJob.posted}
                  </p>
                  <h3 className="text-base font-bold text-zinc-900">
                    {activeJob.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveJobId(null)}
                className="w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-600 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* # SCROLLABLE BODY: BRIEF + APPLICANTS CHAT THREAD */}
            <div className="p-5 overflow-y-auto space-y-5 flex-1">
              <div className="space-y-2.5">
                <span className="px-3 py-1 rounded-full bg-orange-50 border border-orange-200/70 text-xs font-extrabold text-[#D3652B] inline-block">
                  {activeJob.budget}
                </span>
                {activeJob.description && (
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    {activeJob.description}
                  </p>
                )}
                <div className="flex flex-wrap gap-1.5">
                  {activeJob.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-zinc-100 text-zinc-700 text-xs font-semibold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* # OTHER APPLICANTS PITCHES */}
              <div className="space-y-3 pt-3 border-t border-zinc-100">
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  {lang === "id"
                    ? `Perkenalan Pelamar (${activeJob.applicants.length})`
                    : `Applicant Pitches (${activeJob.applicants.length})`}
                </p>

                {activeJob.applicants.length === 0 ? (
                  <p className="text-xs text-zinc-400 py-3">
                    {lang === "id"
                      ? "Belum ada pelamar. Jadilah yang pertama memperkenalkan dirimu di bawah!"
                      : "No applicants yet. Be the first to introduce yourself below!"}
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {activeJob.applicants.map((app) => (
                      <div
                        key={app.id}
                        className="p-3.5 rounded-2xl bg-zinc-50 border border-zinc-200/70 flex gap-3"
                      >
                        <div className="w-8 h-8 rounded-full overflow-hidden bg-[#D3652B] text-white flex items-center justify-center font-bold text-[11px] shrink-0">
                          {app.avatar ? (
                            <img
                              src={app.avatar}
                              alt={app.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            app.name.slice(0, 2).toUpperCase()
                          )}
                        </div>
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-zinc-900 truncate">
                              {app.name}{" "}
                              <span className="font-normal text-zinc-400">
                                {app.handle}
                              </span>
                            </span>
                            <span className="text-[11px] text-zinc-400 shrink-0">
                              {app.time}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-700 leading-relaxed">
                            {app.message}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* # BOTTOM ONE-TIME APPLICATION CHAT BOX */}
            <div className="p-4 bg-zinc-50 border-t border-zinc-200/80">
              {activeJob.applied ? (
                <div className="py-2 px-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold flex items-center justify-center gap-2">
                  <UserCheck className="w-4 h-4" />
                  <span>
                    {lang === "id"
                      ? "Perkenalan terkirim! Kamu hanya dapat melamar sekali pada proyek ini."
                      : "Intro submitted! You can only apply once to this project."}
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSendPitch} className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={pitchText}
                    onChange={(e) => setPitchText(e.target.value)}
                    placeholder={
                      lang === "id"
                        ? "Perkenalkan dirimu & portofoliomu (1x kirim)..."
                        : "Introduce yourself & your craft (one-time pitch)..."
                    }
                    className="flex-1 px-4 py-2.5 rounded-full bg-white border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#D3652B]"
                  />
                  <button
                    type="submit"
                    disabled={!pitchText.trim()}
                    className="px-4 py-2.5 rounded-full bg-[#D3652B] text-white text-xs font-bold hover:bg-[#B85420] disabled:opacity-40 inline-flex items-center gap-1.5 transition cursor-pointer shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{lang === "id" ? "Lamar" : "Apply"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
      {/* # POPUP 2: SKILL TAGS FILTER PICKER */}
      {tagModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl border border-zinc-100 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-[#D3652B]" />
                <h2 className="text-base font-bold text-zinc-900">
                  {lang === "id" ? "Pilih Tag Keahlian" : "Select Skill Tags"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setTagModalOpen(false);
                  setTagSearch("");
                }}
                className="w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {AVAILABLE_TAGS.filter((t) =>
                t.toLowerCase().includes(tagSearch.toLowerCase())
              ).map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleToggleTag(tag)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition inline-flex items-center gap-1.5 cursor-pointer ${
                      isSelected
                        ? "bg-[#D3652B] text-white shadow-xs"
                        : "bg-zinc-100 text-zinc-700 hover:bg-orange-50 hover:text-[#D3652B]"
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5" />}
                    <span>{tag}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative flex items-center">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                value={tagSearch}
                onChange={(e) => setTagSearch(e.target.value)}
                placeholder={
                  lang === "id"
                    ? "Cari tag keahlian lainnya..."
                    : "Search more skill tags..."
                }
                className="w-full pl-9 pr-8 py-2 rounded-full bg-zinc-100 text-xs text-zinc-900 placeholder:text-zinc-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D3652B]/25 border border-zinc-200/80 transition"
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

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => {
                  setTagModalOpen(false);
                  setTagSearch("");
                }}
                className="px-5 py-2 rounded-full bg-zinc-900 text-white text-xs font-semibold hover:bg-[#D3652B] transition cursor-pointer"
              >
                {lang === "id" ? "Selesai" : "Done"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
