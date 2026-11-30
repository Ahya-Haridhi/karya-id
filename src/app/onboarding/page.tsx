"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  Briefcase,
  ArrowRight,
  CheckCircle2,
  Plus,
  User,
} from "lucide-react";

export default function OnboardingRolePage() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<"freelancer" | "hirer" | null>(
    null
  );
  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  useEffect(() => {
    try {
      const existing = JSON.parse(localStorage.getItem("karya_user") || "{}");
      if (existing.name && !existing.name.includes("@")) {
        setDisplayName(existing.name);
      }
      if (existing.role === "freelancer" || existing.role === "hirer") {
        setSelectedRole(existing.role);
      }
    } catch {}
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.item(0);
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatarPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole || !displayName.trim() || !avatarPreview) return;

    try {
      const existing = JSON.parse(localStorage.getItem("karya_user") || "{}");
      localStorage.setItem(
        "karya_user",
        JSON.stringify({
          ...existing,
          name: displayName.trim(),
          bio:
            bio.trim() ||
            (selectedRole === "freelancer"
              ? "Independent Indonesian creator on Karya."
              : "Building great projects with Indonesian creative talent."),
          avatar: avatarPreview,
          role: selectedRole,
        })
      );
    } catch {}

    router.push(`/home`);
  };
  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans flex flex-col justify-between px-4 sm:px-6 py-8">
      {/* # TOP LOGO */}
      <div className="max-w-3xl w-full mx-auto flex items-center justify-between">
        <a href="/" className="flex items-center">
          <img
            src="/logo.png"
            alt="Karya Logo"
            className="h-20 w-auto object-contain mix-blend-multiply"
          />
        </a>
        <span className="inline-block px-3.5 py-1 rounded-full bg-[#D3652B]/10 text-[#D3652B] text-xs font-bold">
          Welcome to Karya
        </span>
      </div>

      {/* # CENTER CLEAN ONBOARDING FORM */}
      <main className="max-w-3xl w-full mx-auto my-auto py-8">
        <form onSubmit={handleContinue} className="space-y-6">
          {/* # ROLE CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            <button
              type="button"
              onClick={() => setSelectedRole("freelancer")}
              className={`relative p-5 rounded-3xl border-2 transition cursor-pointer ${
                selectedRole === "freelancer"
                  ? "border-[#D3652B] bg-orange-50/60 shadow-md shadow-[#D3652B]/10"
                  : "border-zinc-200 hover:border-zinc-300 bg-white"
              }`}
            >
              {selectedRole === "freelancer" && (
                <CheckCircle2 className="w-5 h-5 text-[#D3652B] absolute top-5 right-5" />
              )}
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#D3652B] text-white flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-zinc-900">Get Paid</h2>
                  <p className="text-xs text-zinc-500">
                    I’m a Freelancer / Creator
                  </p>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setSelectedRole("hirer")}
              className={`relative p-5 rounded-3xl border-2 transition cursor-pointer ${
                selectedRole === "hirer"
                  ? "border-[#D3652B] bg-orange-50/60 shadow-md shadow-[#D3652B]/10"
                  : "border-zinc-200 hover:border-zinc-300 bg-white"
              }`}
            >
              {selectedRole === "hirer" && (
                <CheckCircle2 className="w-5 h-5 text-[#D3652B] absolute top-5 right-5" />
              )}
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-zinc-900 text-white flex items-center justify-center shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-zinc-900">
                    Find Freelancer
                  </h2>
                  <p className="text-xs text-zinc-500">
                    I’m hiring creative talent
                  </p>
                </div>
              </div>
            </button>
          </div>

          {/* # PUBLIC PROFILE CARD: REQUIRED AVATAR (+ HOVER), NAME & BIO */}
          <div className="p-6 sm:p-8 rounded-3xl border border-zinc-200/90 bg-zinc-50/50 space-y-6">
            {/* # CENTERED REQUIRED PROFILE PICTURE WITH + HOVER */}
            <div className="flex flex-col items-center">
              <label className="group relative w-24 h-24 rounded-full overflow-hidden border-2 border-dashed border-[#D3652B]/60 bg-orange-50/70 flex items-center justify-center cursor-pointer shadow-sm transition hover:border-[#D3652B]">
                {avatarPreview ? (
                  <>
                    <img
                      src={avatarPreview}
                      alt="Profile preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                      <Plus className="w-7 h-7" />
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center text-[#D3652B] group-hover:scale-110 transition-transform">
                    <Plus className="w-7 h-7" />
                  </div>
                )}

                <input
                  type="file"
                  accept="image/*"
                  required
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
              <span className="mt-2 text-xs font-medium text-zinc-500">
                Profile Photo <span className="text-[#D3652B]">*</span>
              </span>
            </div>

            {/* # PROFILE NAME & BIO INPUTS */}
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Profile Name <span className="text-[#D3652B]">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="e.g. Arya Pratama or Studio Nusantara"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-zinc-200 text-sm focus:outline-none focus:border-[#D3652B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Short Bio
                </label>
                <textarea
                  rows={3}
                  maxLength={160}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder={
                    selectedRole === "hirer"
                      ? "Tell creators what your brand or studio is building..."
                      : "e.g. 3D Motion & UI/UX Designer based in Surabaya crafting bold digital experiences."
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-zinc-200 text-sm focus:outline-none focus:border-[#D3652B] resize-none"
                />
                <p className="text-[11px] text-zinc-400 text-right mt-1">
                  {bio.length}/160
                </p>
              </div>
            </div>
          </div>

          {/* # SUBMIT BUTTON */}
          <div className="text-center">
            <button
              type="submit"
              disabled={!selectedRole || !displayName.trim() || !avatarPreview}
              className="px-9 py-3.5 rounded-full bg-[#D3652B] text-white text-sm font-semibold hover:bg-[#B85420] disabled:opacity-40 disabled:cursor-not-allowed transition inline-flex items-center gap-2.5 shadow-lg shadow-[#D3652B]/20 cursor-pointer"
            >
              <span>
                {!selectedRole
                  ? "Select a role to continue"
                  : !avatarPreview
                  ? "Upload a profile photo to continue"
                  : selectedRole === "freelancer"
                  ? "Continue"
                  : "Continue"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </main>

      <div className="text-center text-xs text-zinc-400 pt-4">
        © 2026 Karya.id • Commission-Free Creative Network
      </div>
    </div>
  );
}
