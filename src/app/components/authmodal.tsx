"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { X, ArrowRight } from "lucide-react";

type AuthModalProps = {
  isOpen: boolean;
  initialMode: "login" | "signup";
  defaultRole?: "freelancer" | "hirer" | null;
  onClose: () => void;
};

export default function AuthModal({
  isOpen,
  initialMode,
  defaultRole = null,
  onClose,
}: AuthModalProps) {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
    }
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const userName = name || email.split("@").at(0) || "Kreator Karya";

    if (mode === "signup") {
      localStorage.setItem(
        "karya_user",
        JSON.stringify({ name: userName, email, role: defaultRole || null })
      );
      onClose();
      router.push("/onboarding");
    } else {
      let savedRole = "freelancer";
      try {
        const saved = JSON.parse(localStorage.getItem("karya_user") || "{}");
        if (saved.role === "hirer" || saved.role === "freelancer") {
          savedRole = saved.role;
        }
      } catch {}

      localStorage.setItem(
        "karya_user",
        JSON.stringify({ name: userName, email, role: savedRole })
      );
      onClose();
      router.push(`/home?`);
    }
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
      <div className="relative w-full max-w-md rounded-3xl bg-white p-7 sm:p-8 shadow-2xl border border-zinc-100">
        {/* # CLOSE BUTTON */}
        <button
          onClick={onClose}
          aria-label="Close popup"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-600 transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* # HEADER */}
        <div className="mb-6">
          <span className="inline-block px-3 py-1 rounded-full bg-[#D3652B]/10 text-[#D3652B] text-xs font-bold mb-2">
            Karya.id
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900">
            {mode === "signup" ? "Create your account" : "Welcome back"}
          </h2>
          <p className="text-sm text-zinc-500 mt-1">
            {mode === "signup"
              ? "Join Indonesia’s commission-free creative network."
              : "Enter your details to access your workspace."}
          </p>
        </div>

        {/* # NON-FUNCTIONAL GOOGLE LOGIN BUTTON */}
        <button
          type="button"
          className="w-full py-2.5 px-4 rounded-full border border-zinc-200 bg-white hover:bg-zinc-50 transition flex items-center justify-center gap-3 text-sm font-medium text-zinc-700 cursor-pointer"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.24 0-5.99-2.19-6.97-5.13H1.02v3.14C3.05 21.2 7.24 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.03 14.04c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.18H1.02C.37 7.47 0 8.93 0 10.48s.37 3.01 1.02 4.3l4.01-3.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.79 0 3.41.62 4.68 1.82l3.51-3.51C18.07 1.19 15.3 0 12 0 7.24 0 3.05 2.8 1.02 6.82l4.01 3.14c.98-2.94 3.73-5.21 6.97-5.21Z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        {/* # DIVIDER */}
        <div className="relative my-5 flex items-center justify-center">
          <div className="w-full border-t border-zinc-200" />
          <span className="bg-white px-3 text-xs text-zinc-400">or</span>
        </div>

        {/* # EMAIL / PASSWORD FORM */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === "signup" && (
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Maximillian The Great"
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:border-[#D3652B]"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:border-[#D3652B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:border-[#D3652B]"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-3 rounded-full bg-[#D3652B] text-white text-sm font-semibold hover:bg-[#B85420] transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{mode === "signup" ? "Continue" : "Login"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* # TOGGLE LOGIN / SIGNUP */}
        <p className="mt-5 text-center text-xs text-zinc-500">
          {mode === "signup" ? "Already have an account?" : "New to Karya?"}{" "}
          <button
            type="button"
            onClick={() => setMode(mode === "signup" ? "login" : "signup")}
            className="font-bold text-[#D3652B] hover:underline cursor-pointer"
          >
            {mode === "signup" ? "Login" : "Sign up"}
          </button>
        </p>
      </div>
    </div>
  );
}
