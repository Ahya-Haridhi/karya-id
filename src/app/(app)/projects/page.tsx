"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Plus, CheckCircle2 } from "lucide-react";
import { useLanguage } from "../../components/language-context";

type ProjectCardItem = {
  slug: string;
  title: string;
  client: string;
  memberLabel: string;
  status: "active" | "review" | "done";
  budget: string;
  progress: number;
};

const PROJECTS_LIST: ProjectCardItem[] = [
  {
    slug: "kopi-nusantara-storefront",
    title: "Kopi Nusantara Storefront & Brand",
    client: "Kopi Nusantara Studio",
    memberLabel: "4 Members",
    status: "active",
    budget: "Rp 5.000.000",
    progress: 68,
  },
  {
    slug: "nusantara-superapp-launch",
    title: "Nusantara SuperApp Launch Campaign",
    client: "Garuda Digital Corp",
    memberLabel: "8 Members",
    status: "active",
    budget: "Rp 24.000.000",
    progress: 62,
  },
  {
    slug: "minimalist-packaging-deck",
    title: "Minimalist Packaging & Pitch Deck",
    client: "Batik Modern Surabaya",
    memberLabel: "1 Member",
    status: "review",
    budget: "Rp 2.800.000",
    progress: 90,
  },
];

export default function ProjectsPage() {
  const { lang } = useLanguage();
  const [activeStatus, setActiveStatus] = useState<"all" | "active" | "review" | "done">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2400);
  };

  const filtered = PROJECTS_LIST.filter((p) => {
    const matchesStatus = activeStatus === "all" || p.status === activeStatus;
    const matchesQuery =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.client.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {toastMsg && (
        <div className="px-4 py-2.5 rounded-xl bg-zinc-900 text-white text-xs font-medium flex items-center gap-2 shadow-sm">
          <CheckCircle2 className="w-4 h-4 text-[#D3652B]" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* # MINIMAL HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-xl font-bold tracking-tight text-zinc-900">
          {lang === "id" ? "Proyek" : "Projects"}
        </h1>

        <button
          type="button"
          onClick={() =>
            showToast(lang === "id" ? "Proyek baru dibuat" : "New project created")
          }
          className="px-4 py-2 rounded-full bg-zinc-900 hover:bg-[#D3652B] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{lang === "id" ? "Proyek Baru" : "New Project"}</span>
        </button>
      </div>

      {/* # CLEAN TABS + SEARCH */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-b border-zinc-200/80 pb-3">
        <div className="flex items-center gap-1 overflow-x-auto">
          {(
            [
              {
                id: "all",
                label:
                  lang === "id"
                    ? `Semua (${PROJECTS_LIST.length})`
                    : `All (${PROJECTS_LIST.length})`,
              },
              { id: "active", label: lang === "id" ? "Berjalan" : "In Progress" },
              { id: "review", label: lang === "id" ? "Tinjauan" : "In Review" },
              { id: "done", label: lang === "id" ? "Selesai" : "Completed" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveStatus(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                activeStatus === tab.id
                  ? "bg-zinc-900 text-white"
                  : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative sm:w-60">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={lang === "id" ? "Cari proyek..." : "Search projects..."}
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-zinc-50 border border-zinc-200/80 text-xs text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:border-zinc-400"
          />
        </div>
      </div>

      {/* # MINIMALIST FULL-BLOCK PROGRESS CARDS */}
      <div className="space-y-2.5">
        {filtered.length === 0 ? (
          <p className="py-16 text-center text-xs text-zinc-400">
            {lang === "id" ? "Tidak ada proyek ditemukan." : "No projects found."}
          </p>
        ) : (
          filtered.map((proj) => (
            <Link
              key={proj.slug}
              href={`/projects/${proj.slug}`}
              className="group relative block rounded-2xl bg-zinc-100/80 border border-zinc-200 hover:border-[#D3652B] transition overflow-hidden"
            >
              {/* # RICH TERRACOTTA FULL-BLOCK PROGRESS FILL */}
              <div
                style={{ width: `${proj.progress}%` }}
                className="absolute inset-y-0 left-0 bg-[#D3652B]/25 border-r-2 border-[#D3652B] pointer-events-none transition-all duration-500"
              />

              <div className="relative px-5 py-4 flex items-center justify-between gap-4">
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-sm font-semibold text-zinc-900 truncate">
                      {proj.title}
                    </h2>
                    <span className="text-[11px] font-medium text-zinc-600">
                      •{" "}
                      {proj.status === "active"
                        ? "In Progress"
                        : proj.status === "review"
                        ? "In Review"
                        : "Completed"}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-600">
                    {proj.client} · {proj.memberLabel} · {proj.budget}
                  </p>
                </div>

                {/* # CLEAN PERCENTAGE ON THE RIGHT */}
                <span className="text-sm font-extrabold tabular-nums text-[#D3652B] shrink-0">
                  {proj.progress}%
                </span>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
