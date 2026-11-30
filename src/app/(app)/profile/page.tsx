"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  MapPin,
  Camera,
  Edit3,
  Plus,
  X,
  Star,
  Briefcase,
  FolderKanban,
  Sparkles,
  FileText,
} from "lucide-react";
import { useLanguage } from "../../components/language-context";

type ProfileTab = "posts" | "portfolio" | "reviews" | "services";

type PortfolioItem = {
  id: number;
  title: string;
  category: string;
  image: string | null;
};

type ServiceItem = {
  id: number;
  title: string;
  price: string;
  delivery: string;
};

export default function ProfilePage() {
  const { lang } = useLanguage();

  // # USER PROFILE STATE (SYNCED WITH ONBOARDING / LOCALSTORAGE)
  const [profile, setProfile] = useState({
    name: "Kreator Karya",
    shortBio: "Independent Indonesian Creator & Builder",
    location: "Surabaya, Indonesia",
    about:
      "Passionate about crafting digital products, visual identities, and modern web experiences for Indonesian startups and global clients.",
    avatar: null as string | null,
    banner: null as string | null,
  });

  // # EDIT PROFILE MODAL STATE
  const [editOpen, setEditOpen] = useState(false);
  const [draft, setDraft] = useState(profile);

  // # 4 TABS: POSTS, PORTFOLIO, REVIEWS, SERVICES
  const [activeTab, setActiveTab] = useState<ProfileTab>("posts");
  const [posts, setPosts] = useState<{ id: number; text: string; time: string }[]>([]);
  const [showAllPosts, setShowAllPosts] = useState(false);

  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [showPortfolioModal, setShowPortfolioModal] = useState(false);
  const [newPortTitle, setNewPortTitle] = useState("");
  const [newPortCat, setNewPortCat] = useState("Web Development");

  const [reviews] = useState<{ id: number; author: string; rating: number; comment: string }[]>([]);

  const [services, setServices] = useState<ServiceItem[]>([]);
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [newSvcTitle, setNewSvcTitle] = useState("");
  const [newSvcPrice, setNewSvcPrice] = useState("");
  const [newSvcDelivery, setNewSvcDelivery] = useState("5 Days");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("karya_user") || "{}");
      const cleanName = saved.name
        ? saved.name.includes("@")
          ? saved.name.split("@").at(0) || saved.name
          : saved.name
        : "Kreator Karya";

      const loaded = {
        name: cleanName,
        shortBio:
          saved.bio || "Independent Indonesian Creator & Builder",
        location: saved.location || "Surabaya, Indonesia",
        about:
          saved.about ||
          "Passionate about crafting digital products, visual identities, and modern web experiences for Indonesian startups and global clients.",
        avatar: saved.avatar || null,
        banner: saved.banner || null,
      };
      setProfile(loaded);
      setDraft(loaded);
    } catch {}
  }, []);

  const handleImageFile = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: "avatar" | "banner"
  ) => {
    const file = e.target.files?.item(0);
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const res = reader.result as string;
      const updated = { ...profile, [field]: res };
      setProfile(updated);
      setDraft(updated);
      try {
        const existing = JSON.parse(localStorage.getItem("karya_user") || "{}");
        localStorage.setItem(
          "karya_user",
          JSON.stringify({ ...existing, [field]: res })
        );
        window.dispatchEvent(new Event("storage"));
      } catch {}
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile(draft);
    setEditOpen(false);
    try {
      const existing = JSON.parse(localStorage.getItem("karya_user") || "{}");
      localStorage.setItem(
        "karya_user",
        JSON.stringify({
          ...existing,
          name: draft.name,
          bio: draft.shortBio,
          location: draft.location,
          about: draft.about,
        })
      );
      window.dispatchEvent(new Event("storage"));
    } catch {}
  };

  const handleAddPortfolio = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPortTitle.trim()) return;
    setPortfolio([
      {
        id: Date.now(),
        title: newPortTitle.trim(),
        category: newPortCat,
        image: null,
      },
      ...portfolio,
    ]);
    setNewPortTitle("");
    setShowPortfolioModal(false);
  };

  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSvcTitle.trim() || !newSvcPrice.trim()) return;
    setServices([
      {
        id: Date.now(),
        title: newSvcTitle.trim(),
        price: newSvcPrice.trim(),
        delivery: newSvcDelivery,
      },
      ...services,
    ]);
    setNewSvcTitle("");
    setNewSvcPrice("");
    setShowServiceModal(false);
  };

  const visiblePosts = showAllPosts ? posts : posts.slice(0, 2);
  return (
    <div className="pb-16">
      {/* # 1. COVER BANNER (X + LINKEDIN STYLE WITH HOVER UPLOAD) */}
      <div className="relative h-44 sm:h-52 w-full bg-gradient-to-r from-zinc-800 via-zinc-700 to-orange-950 overflow-hidden group">
        {profile.banner && (
          <img
            src={profile.banner}
            alt="Profile cover"
            className="w-full h-full object-cover"
          />
        )}

        <label className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-zinc-800 shadow-md flex items-center justify-center cursor-pointer transition">
          <Camera className="w-4 h-4" />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleImageFile(e, "banner")}
            className="hidden"
          />
        </label>
      </div>

      {/* # 2. OVERLAPPING AVATAR + EDIT BUTTON + NAME / STATS / STACKED BIO & LOCATION */}
      <div className="px-5 sm:px-6 pb-5 border-b border-zinc-200/80">
        {/* # TOP ROW: OVERLAPPING AVATAR (LEFT) + SET UP / EDIT PROFILE BUTTON (RIGHT) */}
        <div className="flex items-end justify-between -mt-14 sm:-mt-16 mb-3">
          <label className="group relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-white bg-[#D3652B] text-white shadow-lg flex items-center justify-center text-2xl font-extrabold cursor-pointer">
            {profile.avatar ? (
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-full h-full object-cover"
              />
            ) : (
              profile.name.slice(0, 2).toUpperCase()
            )}
            <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
              <Camera className="w-6 h-6" />
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageFile(e, "avatar")}
              className="hidden"
            />
          </label>

          <button
            type="button"
            onClick={() => {
              setDraft(profile);
              setEditOpen(true);
            }}
            className="px-4 py-2 rounded-full border border-zinc-300 bg-white hover:bg-zinc-50 text-xs font-bold text-zinc-900 inline-flex items-center gap-1.5 shadow-2xs transition cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>{lang === "id" ? "Edit profil" : "Edit profile"}</span>
          </button>
        </div>

        {/* # NAME (LEFT) + HIRED / RATINGS / EARNED / FOLLOWERS (RIGHT) */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-zinc-900">
              {profile.name}
            </h1>

            {/* # STACKED SHORT BIO & LOCATION BELOW NAME & AVATAR */}
            <p className="text-sm text-zinc-700 leading-snug max-w-md">
              {profile.shortBio}
            </p>
            <p className="text-xs text-zinc-500 flex items-center gap-1 pt-0.5">
              <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
              <span>{profile.location}</span>
            </p>
          </div>

          {/* # RIGHT-SIDE 4 STATS: HIRED, RATINGS, EARNED, FOLLOWERS */}
          <div className="grid grid-cols-4 gap-2 sm:gap-3 p-3 rounded-2xl bg-zinc-50 border border-zinc-200/80 shrink-0">
            <div className="text-center px-2">
              <p className="text-sm font-extrabold text-zinc-900">12</p>
              <p className="text-[11px] font-medium text-zinc-500">
                {lang === "id" ? "Direkrut" : "Hired"}
              </p>
            </div>
            <div className="text-center px-2 border-l border-zinc-200/80">
              <p className="text-sm font-extrabold text-zinc-900 inline-flex items-center gap-0.5">
                5.0 <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
              </p>
              <p className="text-[11px] font-medium text-zinc-500">
                {lang === "id" ? "Rating" : "Ratings"}
              </p>
            </div>
            <div className="text-center px-2 border-l border-zinc-200/80">
              <p className="text-sm font-extrabold text-[#D3652B]">Rp 12.8jt</p>
              <p className="text-[11px] font-medium text-zinc-500">
                {lang === "id" ? "Pendapatan" : "Earned"}
              </p>
            </div>
            <div className="text-center px-2 border-l border-zinc-200/80">
              <p className="text-sm font-extrabold text-zinc-900">148</p>
              <p className="text-[11px] font-medium text-zinc-500">
                {lang === "id" ? "Pengikut" : "Followers"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* # 3. ABOUT SECTION BELOW HEADER */}
      <section className="px-5 sm:px-6 py-4 border-b border-zinc-200/80 space-y-1.5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
          {lang === "id" ? "Tentang" : "About"}
        </h2>
        <p className="text-sm text-zinc-700 leading-relaxed">{profile.about}</p>
      </section>
      {/* # 4. FOUR TABS: POSTS, PORTFOLIO, REVIEWS, SERVICES */}
      <div className="border-b border-zinc-200/80 grid grid-cols-4 text-center">
        {(
          [
            { id: "posts", label: lang === "id" ? "Postingan" : "Posts" },
            { id: "portfolio", label: lang === "id" ? "Portofolio" : "Portfolio" },
            { id: "reviews", label: lang === "id" ? "Ulasan" : "Reviews" },
            { id: "services", label: lang === "id" ? "Layanan" : "Services" },
          ] as { id: ProfileTab; label: string }[]
        ).map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`py-3.5 text-xs sm:text-sm font-bold transition relative cursor-pointer ${
                isActive
                  ? "text-zinc-900"
                  : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-700"
              }`}
            >
              <span>{tab.label}</span>
              {isActive && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 rounded-full bg-[#D3652B]" />
              )}
            </button>
          );
        })}
      </div>

      {/* # TAB CONTENT */}
      <div className="p-5 sm:p-6">
        {/* # TAB 1: POSTS (LIMITED WITH 'DISCOVER MORE' ONLY IF > 2 POSTS; EMPTY STATE PROMPT IF NONE) */}
        {activeTab === "posts" && (
          <div className="space-y-4">
            {posts.length === 0 ? (
              <div className="py-12 px-4 rounded-3xl border border-dashed border-zinc-200 text-center space-y-3">
                <FileText className="w-6 h-6 text-zinc-300 mx-auto" />
                <p className="text-sm font-semibold text-zinc-700">
                  {lang === "id" ? "Belum ada postingan" : "No posts yet"}
                </p>
                <p className="text-xs text-zinc-400">
                  {lang === "id"
                    ? "Bagikan progres karyamu ke linimasa Karya."
                    : "Share your latest work updates on the Karya feed."}
                </p>
                <Link
                  href="/home"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D3652B] text-white text-xs font-semibold hover:bg-[#B85420] transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{lang === "id" ? "Buat Postingan" : "Create a Post"}</span>
                </Link>
              </div>
            ) : (
              <>
                <div className="divide-y divide-zinc-200/80 border border-zinc-200/80 rounded-2xl overflow-hidden">
                  {visiblePosts.map((p) => (
                    <div key={p.id} className="p-4 space-y-1">
                      <p className="text-xs text-zinc-400">{p.time}</p>
                      <p className="text-sm text-zinc-800">{p.text}</p>
                    </div>
                  ))}
                </div>

                {posts.length > 2 && !showAllPosts && (
                  <div className="text-center pt-1">
                    <button
                      type="button"
                      onClick={() => setShowAllPosts(true)}
                      className="px-4 py-2 rounded-full border border-zinc-200 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 cursor-pointer"
                    >
                      {lang === "id" ? "Lihat lebih banyak" : "Discover more"}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* # TAB 2: PORTFOLIO (ASK TO ADD/POST IF NONE) */}
        {activeTab === "portfolio" && (
          <div className="space-y-4">
            {portfolio.length === 0 ? (
              <div className="py-12 px-4 rounded-3xl border border-dashed border-zinc-200 text-center space-y-3">
                <FolderKanban className="w-6 h-6 text-zinc-300 mx-auto" />
                <p className="text-sm font-semibold text-zinc-700">
                  {lang === "id"
                    ? "Belum ada proyek portofolio"
                    : "No portfolio projects yet"}
                </p>
                <p className="text-xs text-zinc-400">
                  {lang === "id"
                    ? "Tambahkan karya terbaikmu agar klien bisa melihat keahlianmu."
                    : "Add your best work so clients can explore what you build."}
                </p>
                <button
                  type="button"
                  onClick={() => setShowPortfolioModal(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D3652B] text-white text-xs font-semibold hover:bg-[#B85420] transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{lang === "id" ? "Tambah Portofolio" : "Add Portfolio"}</span>
                </button>
              </div>
            ) : (
              <>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setShowPortfolioModal(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-zinc-900 text-white text-xs font-semibold hover:bg-[#D3652B] transition cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{lang === "id" ? "Tambah Karya" : "Add Project"}</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {portfolio.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl border border-zinc-200/90 bg-zinc-50/60 space-y-1.5"
                    >
                      <span className="text-[11px] font-bold text-[#D3652B]">
                        {item.category}
                      </span>
                      <h3 className="text-sm font-bold text-zinc-900">
                        {item.title}
                      </h3>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
                {/* # TAB 3: REVIEWS (EMPTY STATE ONLY — NO ADD/POST PROMPT) */}
        {activeTab === "reviews" && (
          <div className="py-14 px-4 text-center space-y-2">
            <Star className="w-6 h-6 text-zinc-300 mx-auto" />
            <p className="text-sm font-semibold text-zinc-600">
              {lang === "id" ? "Belum ada ulasan" : "No reviews yet"}
            </p>
            <p className="text-xs text-zinc-400">
              {lang === "id"
                ? "Ulasan terverifikasi dari klien akan muncul di sini."
                : "Verified client reviews will appear here once projects conclude."}
            </p>
          </div>
        )}

        {/* # TAB 4: SERVICES (ASK TO ADD/POST IF NONE) */}
        {activeTab === "services" && (
          <div className="space-y-4">
            {services.length === 0 ? (
              <div className="py-12 px-4 rounded-3xl border border-dashed border-zinc-200 text-center space-y-3">
                <Briefcase className="w-6 h-6 text-zinc-300 mx-auto" />
                <p className="text-sm font-semibold text-zinc-700">
                  {lang === "id"
                    ? "Belum ada layanan yang ditawarkan"
                    : "No services listed yet"}
                </p>
                <p className="text-xs text-zinc-400">
                  {lang === "id"
                    ? "Buat paket layanan agar klien bisa langsung memesannya."
                    : "Post a service package so clients can hire you directly."}
                </p>
                <button
                  type="button"
                  onClick={() => setShowServiceModal(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D3652B] text-white text-xs font-semibold hover:bg-[#B85420] transition cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{lang === "id" ? "Tambah Layanan" : "Add Service"}</span>
                </button>
              </div>
            ) : (
              <>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setShowServiceModal(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-zinc-900 text-white text-xs font-semibold hover:bg-[#D3652B] transition cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{lang === "id" ? "Tambah Layanan" : "Add Service"}</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {services.map((svc) => (
                    <div
                      key={svc.id}
                      className="p-4 rounded-2xl border border-zinc-200/90 bg-white shadow-2xs flex items-center justify-between gap-3"
                    >
                      <div>
                        <h3 className="text-sm font-bold text-zinc-900">
                          {svc.title}
                        </h3>
                        <p className="text-xs text-zinc-500">{svc.delivery}</p>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-orange-50 text-xs font-extrabold text-[#D3652B]">
                        {svc.price}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
      {/* # MODAL 1: EDIT PROFILE */}
      {editOpen && (
        <div
          onClick={() => setEditOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveProfile}
            className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl border border-zinc-100 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-zinc-900">
                {lang === "id" ? "Edit Profil" : "Edit Profile"}
              </h2>
              <button
                type="button"
                onClick={() => setEditOpen(false)}
                className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <input
                type="text"
                required
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="Display Name"
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm focus:bg-white focus:outline-none focus:border-[#D3652B]"
              />
              <input
                type="text"
                value={draft.shortBio}
                onChange={(e) =>
                  setDraft({ ...draft, shortBio: e.target.value })
                }
                placeholder="Short Headline / Bio"
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm focus:bg-white focus:outline-none focus:border-[#D3652B]"
              />
              <input
                type="text"
                value={draft.location}
                onChange={(e) =>
                  setDraft({ ...draft, location: e.target.value })
                }
                placeholder="Location (e.g. Surabaya, Indonesia)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm focus:bg-white focus:outline-none focus:border-[#D3652B]"
              />
              <textarea
                rows={3}
                value={draft.about}
                onChange={(e) => setDraft({ ...draft, about: e.target.value })}
                placeholder="About you..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm focus:bg-white focus:outline-none focus:border-[#D3652B] resize-none"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditOpen(false)}
                className="px-4 py-2 rounded-full text-xs font-semibold text-zinc-500 cursor-pointer"
              >
                {lang === "id" ? "Batal" : "Cancel"}
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-[#D3652B] text-white text-xs font-bold hover:bg-[#B85420] cursor-pointer"
              >
                {lang === "id" ? "Simpan" : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* # MODAL 2: ADD PORTFOLIO */}
      {showPortfolioModal && (
        <div
          onClick={() => setShowPortfolioModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleAddPortfolio}
            className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl space-y-4"
          >
            <h2 className="text-base font-bold text-zinc-900">
              {lang === "id" ? "Tambah Portofolio" : "Add Portfolio Item"}
            </h2>
            <input
              type="text"
              required
              value={newPortTitle}
              onChange={(e) => setNewPortTitle(e.target.value)}
              placeholder="Project title"
              className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm focus:outline-none focus:border-[#D3652B]"
            />
            <input
              type="text"
              value={newPortCat}
              onChange={(e) => setNewPortCat(e.target.value)}
              placeholder="Category (e.g. UI/UX Designer)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm focus:outline-none focus:border-[#D3652B]"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowPortfolioModal(false)}
                className="px-4 py-2 rounded-full text-xs font-semibold text-zinc-500 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-[#D3652B] text-white text-xs font-bold cursor-pointer"
              >
                Add
              </button>
            </div>
          </form>
        </div>
      )}

      {/* # MODAL 3: ADD SERVICE */}
      {showServiceModal && (
        <div
          onClick={() => setShowServiceModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleAddService}
            className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl space-y-4"
          >
            <h2 className="text-base font-bold text-zinc-900">
              {lang === "id" ? "Tambah Layanan" : "Add Service"}
            </h2>
            <input
              type="text"
              required
              value={newSvcTitle}
              onChange={(e) => setNewSvcTitle(e.target.value)}
              placeholder="Service name (e.g. Landing Page Design)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm focus:outline-none focus:border-[#D3652B]"
            />
            <input
              type="text"
              required
              value={newSvcPrice}
              onChange={(e) => setNewSvcPrice(e.target.value)}
              placeholder="Price (e.g. Rp 2.500.000)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm focus:outline-none focus:border-[#D3652B]"
            />
            <input
              type="text"
              value={newSvcDelivery}
              onChange={(e) => setNewSvcDelivery(e.target.value)}
              placeholder="Delivery time (e.g. 5 Days)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm focus:outline-none focus:border-[#D3652B]"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowServiceModal(false)}
                className="px-4 py-2 rounded-full text-xs font-semibold text-zinc-500 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-[#D3652B] text-white text-xs font-bold cursor-pointer"
              >
                Add
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
