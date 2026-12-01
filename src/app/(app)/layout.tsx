"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  Briefcase,
  Bell,
  MessageSquare,
  Wallet,
  Settings,
  Search,
  ArrowUpRight,
  X,
  Globe,
  LogOut,
  FolderKanban,
  User,
  ChevronUp,
} from "lucide-react";
import { useLanguage } from "../components/language-context";

export default function AppShellLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF9F6]" />}>
      <AppShellContent>{children}</AppShellContent>
    </Suspense>
  );
}

function AppShellContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, setLang } = useLanguage();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [user, setUser] = useState({
    name: "Kreator Karya",
    avatar: null as string | null,
  });


  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("karya_user") || "{}");
      if (saved.name) {
        setUser({ name: saved.name, avatar: saved.avatar || null });
      }
    } catch {}
  }, []);

  const navItems = [
    {
      href: "/home",
      label: lang === "id" ? "Beranda" : "Home",
      icon: <Home className="w-5 h-5" />,
    },
    {
      href: "/jobs",
      label: lang === "id" ? "Daftar Proyek" : "Job Board",
      icon: <Briefcase className="w-5 h-5" />,
    },
    {
      href: "/notifications",
      label: lang === "id" ? "Notifikasi" : "Notifications",
      icon: <Bell className="w-5 h-5" />,
      badge: 0,
    },
    {
      href: "/messages",
      label: lang === "id" ? "Pesan" : "Messages",
      icon: <MessageSquare className="w-5 h-5" />,
      badge: 0,
    },
    {
      href: "/payment",
      label: lang === "id" ? "Pembayaran" : "Payment",
      icon: <Wallet className="w-5 h-5" />,
    },
  ];

  const userHandle = `@${user.name.toLowerCase().replace(/\s+/g, "")}`;

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans">
        <div className="w-full pr-4 sm:pr-6 flex justify-between gap-6">
        {/* # 1. LEFT SIDEBAR WITH ELEVATED DEPTH */}
        <aside className="sticky top-0 h-screen w-20 lg:w-64 shrink-0 bg-white border-r border-zinc-200/90 shadow-[4px_0_24px_-12px_rgba(0,0,0,0.08)] py-5 px-3 flex flex-col justify-between">
          <div className="space-y-3">
            <Link href="/home" className="flex items-center px-2">
              <img
                src="/logo.jpg"
                alt="Karya Logo"
                className="h-16 w-auto object-contain mix-blend-multiply"
              />
            </Link>

            <nav className="space-y-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`w-full flex items-center justify-center lg:justify-between px-3.5 py-2.5 rounded-full text-sm transition ${
                      isActive
                        ? "bg-orange-50 text-[#D3652B] font-bold border border-orange-200/70 shadow-2xs"
                        : "text-zinc-700 hover:bg-zinc-100/80 font-medium"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      {item.icon}
                      <span className="hidden lg:inline">{item.label}</span>
                    </div>
                    {(item.badge ?? 0) > 0 && (
                      <span className="hidden lg:inline-flex px-2 py-0.5 rounded-full bg-[#D3652B] text-white text-[11px] font-bold shadow-xs">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* # SETTINGS + PROFILE CARD WITH DROP-UP MENU */}
          <div className="space-y-2 pt-3 border-t border-zinc-100">
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="w-full flex items-center justify-center lg:justify-start gap-3.5 px-3.5 py-2 rounded-full text-sm text-zinc-700 hover:bg-zinc-100 font-medium transition cursor-pointer"
            >
              <Settings className="w-5 h-5" />
              <span className="hidden lg:inline">
                {lang === "id" ? "Pengaturan" : "Settings"}
              </span>
            </button>

            <div className="relative">
              {profileMenuOpen && (
                <>
                  <div
                    onClick={() => setProfileMenuOpen(false)}
                    className="fixed inset-0 z-30"
                  />
                  <div className="absolute bottom-full left-0 right-0 mb-2 z-40 rounded-2xl bg-white border border-zinc-200/90 shadow-xl shadow-zinc-200/70 p-1.5 space-y-1">
                    <Link
                      href="/projects"
                      onClick={() => setProfileMenuOpen(false)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition ${
                        pathname === "/projects"
                          ? "bg-orange-50 text-[#D3652B]"
                          : "text-zinc-700 hover:bg-zinc-100"
                      }`}
                    >
                      <FolderKanban className="w-4 h-4 text-[#D3652B] shrink-0" />
                      <span>{lang === "id" ? "Proyek" : "Project"}</span>
                    </Link>

                    <Link
                      href="/profile"
                      onClick={() => setProfileMenuOpen(false)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition ${
                        pathname === "/profile"
                          ? "bg-orange-50 text-[#D3652B]"
                          : "text-zinc-700 hover:bg-zinc-100"
                      }`}
                    >
                      <User className="w-4 h-4 text-zinc-600 shrink-0" />
                      <span>{lang === "id" ? "Profil" : "Profile"}</span>
                    </Link>
                  </div>
                </>
              )}

              <button
                type="button"
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                className={`w-full p-2.5 rounded-2xl flex items-center justify-center lg:justify-between gap-3 transition border shadow-xs cursor-pointer ${
                  pathname === "/profile" || pathname === "/projects"
                    ? "border-[#D3652B] bg-orange-50/70"
                    : "border-zinc-200/80 bg-zinc-50/80 hover:bg-white"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full overflow-hidden bg-[#D3652B] text-white flex items-center justify-center font-bold text-xs shrink-0 ring-2 ring-white shadow-xs">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      (user.name.includes("@")
                        ? user.name.split("@").at(0) || "KR"
                        : user.name
                      )
                        .slice(0, 2)
                        .toUpperCase()
                    )}
                  </div>
                  <div className="hidden lg:block text-left truncate">
                    <p className="text-sm font-bold text-zinc-900 truncate">
                      {user.name.includes("@")
                        ? user.name.split("@").at(0)
                        : user.name}
                    </p>
                  </div>
                </div>

                <ChevronUp
                  className={`hidden lg:block w-4 h-4 text-zinc-400 transition-transform shrink-0 ${
                    profileMenuOpen ? "rotate-180 text-[#D3652B]" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </aside>

        {/* # 2. CENTER PAGE CONTENT (SWAPS CLEANLY PER ROUTE) */}
        <main
          className={`flex-1 min-w-0 ${
            pathname === "/profile" || pathname.startsWith("/projects")
              ? "max-w-5xl"
              : "max-w-2xl"
          } mx-auto bg-white border-x border-zinc-200/80 shadow-xs min-h-screen`}
        >
          {children}
        </main>

        {/* # 3. RIGHT SIDEBAR */}
        {pathname !== "/profile" && !pathname.startsWith("/projects") && (
          <aside className="hidden xl:block sticky top-0 self-start w-80 shrink-0 py-4 space-y-6">
                    {/* # SEARCH BAR WITH X-STYLE FLOATING LOADING DROPDOWN */}
          <div className="relative">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-zinc-400 absolute left-4 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 150)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === "id"
                    ? "Cari kreator, tag, lowongan..."
                    : "Search creators, tags, jobs..."
                }
                className="w-full pl-10 pr-9 py-2.5 rounded-full bg-white border border-zinc-200/90 shadow-xs text-xs text-zinc-900 focus:outline-none focus:border-[#D3652B] focus:ring-4 focus:ring-[#D3652B]/10 transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setSearchQuery("");
                  }}
                  aria-label="Clear search"
                  className="w-5 h-5 rounded-full bg-zinc-200 hover:bg-zinc-300 text-zinc-600 flex items-center justify-center absolute right-3 cursor-pointer transition"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* # FLOATING LOADING DROPDOWN */}
            {searchFocused && (
              <div className="absolute left-0 right-0 mt-2 z-40 rounded-3xl bg-white border border-zinc-200/90 shadow-xl shadow-zinc-200/70 p-4 space-y-4">
                <div className="flex items-center gap-2.5 text-xs text-zinc-500">
                  <span className="w-4 h-4 rounded-full border-2 border-[#D3652B] border-t-transparent animate-spin shrink-0" />
                  <span className="truncate">
                    {searchQuery
                      ? lang === "id"
                        ? `Mencari "${searchQuery}"...`
                        : `Searching for "${searchQuery}"...`
                      : lang === "id"
                      ? "Memuat pencarian..."
                      : "Loading search..."}
                  </span>
                </div>

                {/* # SHIMMER SKELETON ROWS */}
                <div className="space-y-3 animate-pulse">
                  {[1, 2, 3].map((row) => (
                    <div key={row} className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-zinc-200/80 shrink-0" />
                      <div className="flex-1 space-y-1.5">
                        <div className="h-2.5 w-2/3 rounded-full bg-zinc-200/80" />
                        <div className="h-2 w-1/3 rounded-full bg-zinc-100" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

            <div className="p-5 rounded-3xl bg-white border border-zinc-200/80 shadow-xs space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
              {lang === "id" ? "Berita Hari Ini" : "Today's News"}
            </h2>
            {[
              {
                title:
                  lang === "id"
                    ? "Karya.id Resmi Diluncurkan!"
                    : "Karya.id Official Launch!",
                desc:
                  lang === "id"
                    ? "Jaringan kreator independen Indonesia kini dibuka."
                    : "Indonesia’s independent creative network is now live.",
              },
              {
                title:
                  lang === "id"
                    ? "0% Biaya Platform Selamanya"
                    : "0% Platform Fees Forever",
                desc:
                  lang === "id"
                    ? "Simpan 100% penghasilan dari setiap proyekmu."
                    : "Keep 100% of every payout directly from clients.",
              },
              {
                title:
                  lang === "id"
                    ? "Papan Lowongan & Portofolio Dibuka"
                    : "Job Board & Showcase Now Open",
                desc:
                  lang === "id"
                    ? "Bagikan karyamu atau rekrut talenta lokal sekarang."
                    : "Share your latest craft or hire local talent today.",
              },
            ].map((news, idx) => (
              <div
                key={idx}
                className="space-y-1 pb-3 last:pb-0 border-b last:border-b-0 border-zinc-100"
              >
                <p className="text-sm font-bold text-zinc-900 leading-snug">
                  {news.title}
                </p>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  {news.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="p-5 rounded-3xl border border-zinc-200/80 space-y-3.5">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                {lang === "id" ? "Proyek Terbaru" : "Latest Briefs"}
              </h2>
              <Link
                href="/jobs"
                className="text-xs font-bold text-[#D3652B] hover:underline"
              >
                {lang === "id" ? "Lihat semua" : "View all"}
              </Link>
            </div>
              <p className="text-xs text-zinc-400 py-2">
              {lang === "id"
                ? "Belum ada proyek terbaru."
                : "No recent briefs yet."}
            </p>
          </div>
        </aside>
        )}
      </div>

      {/* # SETTINGS POPUP MODAL (LANGUAGE + LOG OUT) */}
      {settingsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="relative w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl border border-zinc-100 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-zinc-900">
                {lang === "id" ? "Pengaturan" : "Settings"}
              </h2>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* # LANGUAGE SWITCHER (EN / ID) */}
            <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/80 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[#D3652B]" />
                <div>
                  <p className="text-xs font-bold text-zinc-900">
                    {lang === "id" ? "Bahasa" : "Language"}
                  </p>
                  <p className="text-[11px] text-zinc-500">
                    English / Indonesia
                  </p>
                </div>
              </div>

              <div className="inline-flex rounded-full border border-zinc-200 bg-white p-0.5 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={`px-2.5 py-1 rounded-full transition cursor-pointer ${
                    lang === "en"
                      ? "bg-[#D3652B] text-white"
                      : "text-zinc-500 hover:text-zinc-900"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang("id")}
                  className={`px-2.5 py-1 rounded-full transition cursor-pointer ${
                    lang === "id"
                      ? "bg-[#D3652B] text-white"
                      : "text-zinc-500 hover:text-zinc-900"
                  }`}
                >
                  ID
                </button>
              </div>
            </div>

            {/* # LOG OUT BUTTON */}
            <button
              type="button"
              onClick={() => {
                setSettingsOpen(false);
                router.push("/");
              }}
              className="w-full py-2.5 px-4 rounded-full border border-rose-200 bg-rose-50/70 text-rose-600 text-xs font-bold hover:bg-rose-100 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>{lang === "id" ? "Keluar" : "Log out"}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
