"use client";

import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import AuthModal from "./components/authmodal";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";

// # DATA: ALL 9 STACKED SHOWCASE ROWS (LINKED TO PILL BAR)
const SERVICE_CATEGORIES = [
  { name: "Animation", heading: "Animation projects", subtitle: "Motion graphics, 2D/3D loops, and explainer animations", prefix: "animation" },
  { name: "Web Development", heading: "Web development projects", subtitle: "Modern web apps and interactive storefronts built with top tools", prefix: "web-development" },
  { name: "Social Media Marketer", heading: "Social media marketing projects", subtitle: "Viral campaigns, paid creatives, and brand launches", prefix: "social-media-marketer" },
  { name: "Content Creator", heading: "Content creator projects", subtitle: "High-converting UGC, brand reels, and visual storytelling", prefix: "content-creator" },
  { name: "Video Editor", heading: "Video editor projects", subtitle: "Creative video edits made using today's best editing tools", prefix: "video-editor" },
  { name: "Graphic Designer", heading: "Graphic design projects", subtitle: "Bold visual identities and branding systems created by top designers", prefix: "graphic-designer" },
  { name: "Product Designer", heading: "Product design projects", subtitle: "End-to-end SaaS interfaces, design systems, and user flows", prefix: "product-designer" },
  { name: "UI/UX Designer", heading: "UI/UX design projects", subtitle: "Intuitive wireframes, interactive prototypes, and mobile apps", prefix: "ui-ux-designer" },
  { name: "Website Designer", heading: "Website design projects", subtitle: "The best modern websites built on leading visual web design tools", prefix: "website-designer" },
];


export default function LandingPage() {
  // # DEFAULT ACTIVE CATEGORY: FIRST ITEM ("Animation") IS ALWAYS ACTIVE
  const [activeCategory, setActiveCategory] = useState<string>("Animation");
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("signup");
  const [authRole, setAuthRole] = useState<"freelancer" | "hirer" | null>(null);
  const [postJobModalOpen, setPostJobModalOpen] = useState(false);
  const [quickJobTitle, setQuickJobTitle] = useState("");
  const router = useRouter();
  const openAuth = (
    mode: "login" | "signup",
    role: "freelancer" | "hirer" | null = null
  ) => {
    setAuthMode(mode);
    setAuthRole(role);
    setAuthOpen(true);
  };

  const handleSelectCategory = (categoryName: string, prefix: string) => {
    setActiveCategory(categoryName);
    const el = document.getElementById(`row-${prefix}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans">
      {/* # 1. TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-40 w-full bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          {/* # 1A. LEFT SIDE: LOGO + OUR VALUE & ABOUT LINKS */}
          <div className="flex items-center gap-2 shrink-0">
            <a href="/" className="shrink-0 flex items-center">
              <img
                src="/logo.png"
                alt="Karya Logo"
                className="h-24 w-auto object-contain mix-blend-multiply"
              />
            </a>

            <nav className="hidden md:flex items-center gap-6 text-[15px] font-medium text-zinc-800">
              <a href="#value" className="hover:text-[#D3652B] transition">
                Our Value
              </a>
              <a href="#about" className="hover:text-[#D3652B] transition">
                About
              </a>
            </nav>
          </div>

          {/* # 1B. RIGHT SIDE: POST A JOB, SIGN UP, DIVIDER, LOGIN */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setPostJobModalOpen(true)}
              className="whitespace-nowrap px-5 sm:px-6 py-2.5 rounded-full border border-[#D3652B] text-[#D3652B] text-sm font-medium hover:bg-[#D3652B]/5 transition cursor-pointer"
            >
              Post a Job
            </button>


            <button 
            onClick={() => openAuth("signup", null)}
            className="whitespace-nowrap px-6 sm:px-7 py-2.5 rounded-full bg-[#D3652B] text-white text-sm font-medium hover:bg-[#B85420] transition shadow-md shadow-[#D3652B]/20 cursor-pointer"
            >
              Sign up
            </button>

            {/* # VERTICAL DIVIDER LINE */}
            <div className="h-6 w-[1px] bg-zinc-400" />

            <button 
            onClick={() => openAuth("login", null)}
            className="whitespace-nowrap px-1 py-2 text-sm font-medium text-zinc-800 hover:text-[#D3652B] transition cursor-pointer"
            >
              Login
            </button>
          </div>
        </div>
      </header>

      {/* # 2. CENTER HERO HEADLINE + CENTERED STACKED CTAs */}
      <main className="min-h-[65vh] flex flex-col items-center justify-center px-6 text-center">
        {/* # 2A. HERO HEADLINE */}
        <h1 className="text-5xl sm:text-6xl md:text-[76px] font-bold tracking-tight text-zinc-900 leading-[1.1]">
          Find the Vision.
          <span className="block">Make it Real.</span>
        </h1>

        {/* # 2B. CENTERED STACKED CTA BUTTONS BELOW HEADLINE */}
        <div className="mt-10 flex flex-col items-center gap-4">
          {/* # PRIMARY PILL CTA WITH WHITE CIRCLE + TOP-RIGHT ARROW */}
          <button 
          onClick={() => openAuth("signup", null)}
          className="group pl-7 pr-1.5 py-1.5 rounded-full bg-[#D3652B] text-white text-sm font-medium hover:bg-[#B85420] transition flex items-center gap-7 shadow-lg shadow-[#D3652B]/25 cursor-pointer"
          >
            <span>Discover Talent</span>
            <span className="w-10 h-10 rounded-full bg-white text-[#D3652B] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="w-5 h-5" />
            </span>
          </button>

          {/* # SECONDARY EDITORIAL LINE + TEXT + ARROW CTA */}
          <button 
          onClick={() => openAuth("signup", null)}
          className="group flex items-center gap-3.5 text-sm font-medium text-zinc-900 hover:text-[#D3652B] transition py-1 cursor-pointer"
          >
            <span className="w-10 h-[1.5px] bg-zinc-800 group-hover:bg-[#D3652B] transition-colors" />
            <span>Showcase your work</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </main>

      {/* # 3. BOTTOM FLOATING CATEGORY PILL BAR + HORIZONTAL SHADOW LINE */}
      <section className="sticky top-20 z-30 w-full bg-white py-3.5">
        <div className="relative w-full px-4 sm:px-6 flex items-center justify-center">
          {/* # FULL-WIDTH HORIZONTAL LINE WITH SOFT SHADOW BEHIND THE PILL */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1.5px] bg-gradient-to-r from-transparent via-zinc-400/70 to-transparent shadow-[0_3px_8px_rgba(0,0,0,0.18)] pointer-events-none"
          />

          {/* # WHITE FLOATING PILL CONTAINER (NO SCROLLBAR) */}
          <div className="relative z-10 w-full max-w-7xl mx-auto bg-white rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.07)] border border-zinc-100 px-3 py-2.5 flex items-center justify-between gap-1">
            {SERVICE_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.name;
              return (
                <button
                  key={cat.prefix}
                  onClick={() => handleSelectCategory(cat.name, cat.prefix)}
                  className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                    isSelected
                      ? "bg-[#D3652B] text-white font-semibold shadow-sm"
                      : "text-zinc-800 hover:text-[#D3652B]"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* # 4. STACKED CONTRA-STYLE CREATION ROWS */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-16">
        {SERVICE_CATEGORIES.map((cat) => (
          <section key={cat.prefix} id={`row-${cat.prefix}`} className="scroll-mt-[180px]">
            {/* # ROW HEADER */}
            <div className="flex items-end justify-between mb-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900">
                  {cat.heading}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-500 mt-1">
                  {cat.subtitle}
                </p>
              </div>
              <a href={`#row-${cat.prefix}`} className="text-xs sm:text-sm font-medium text-zinc-600 hover:text-[#D3652B] transition">
                View more
              </a>
            </div>

            {/* # 4-CARD GRID FOR THIS ROW (ALL PNG IMAGES, LOCKED 4:3 FRAME) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {Array.from({ length: 4 }, (_, i) => i + 1).map((num) => {
                const fileName = `${cat.prefix}${num}.jpg`;

                return (
                  <div
                    key={fileName}
                    className="group relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-zinc-100 border border-zinc-200/80 shadow-sm hover:shadow-md transition cursor-pointer"
                  >
                    {/* # PLACEHOLDER UNTIL FILE IS ADDED IN /public */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-zinc-100 via-zinc-50 to-orange-50/70 text-zinc-400 p-4 text-center">
                      <span className="text-xs font-mono font-semibold text-zinc-500">
                        /public/{fileName}
                      </span>
                    </div>

                    {/* # LOCKED-FRAME IMAGE (.png) */}
                    <img
                      src={`/${fileName}`}
                      alt={fileName}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                      className="absolute inset-0 z-10 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

            {/* # 5. 3-LINE OPPOSING MARQUEE COMMUNITY TAGS (SEAMLESS 4-COPY INFINITE LOOP) */}
      <section className="bg-white -mt-4 pt-4 pb-20 overflow-hidden select-none pointer-events-none">
        <style>{`
          @keyframes karyaMarqueeLeft {
            0% { transform: translate3d(0, 0, 0); }
            100% { transform: translate3d(-25%, 0, 0); }
          }
          @keyframes karyaMarqueeRight {
            0% { transform: translate3d(-25%, 0, 0); }
            100% { transform: translate3d(0, 0, 0); }
          }
        `}</style>

        {/* # SECTION HEADER (FIXED text-2xl) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6 text-center">
          <h2 className="text-xs sm:text-2xl font-bold uppercase tracking-wider text-zinc-900">
            EXPLORE COMMUNITY
          </h2>
        </div>

                <div className="relative space-y-2.5">
          {/* # LEFT EDGE FADE */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none"
          />

          {/* # RIGHT EDGE FADE */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none"
          />
          {/* # LINE 1: MOVES LEFT */}
          <div className="overflow-hidden">
            <div
              style={{ animation: "karyaMarqueeLeft 18s linear infinite" }}
              className="flex flex-nowrap w-max"
            >
              {Array.from({ length: 4 }).map((_, copy) => (
                <div key={copy} className="flex flex-nowrap shrink-0 gap-3 pr-3">
                  {[
                    "#community",
                    "#vibe-coding",
                    "#desainer",
                    "#kreator-nusantara",
                    "#ui-ux-indonesia",
                    "#motion-graphics",
                    "#framer-id",
                    "#brand-identity",
                  ].map((tag, i) => (
                    <span
                      key={`r1-${copy}-${i}`}
                      className="shrink-0 whitespace-nowrap px-4 py-1.5 rounded-full bg-orange-50/90 border border-orange-200/80 text-xs sm:text-sm font-medium text-[#D3652B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* # LINE 2: MOVES RIGHT (OPPOSITE DIRECTION) */}
          <div className="overflow-hidden">
            <div
              style={{ animation: "karyaMarqueeRight 20s linear infinite" }}
              className="flex flex-nowrap w-max"
            >
              {Array.from({ length: 4 }).map((_, copy) => (
                <div key={copy} className="flex flex-nowrap shrink-0 gap-3 pr-3">
                  {[
                    "#web-development",
                    "#3d-artist",
                    "#startup-jakarta",
                    "#ilustrator-lokal",
                    "#ai-builders",
                    "#video-editor",
                    "#creative-director",
                    "#bebas-komisi",
                  ].map((tag, i) => (
                    <span
                      key={`r2-${copy}-${i}`}
                      className="shrink-0 whitespace-nowrap px-4 py-1.5 rounded-full bg-orange-50/90 border border-orange-200/80 text-xs sm:text-sm font-medium text-[#D3652B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* # LINE 3: MOVES LEFT (SAME AS LINE 1) */}
          <div className="overflow-hidden">
            <div
              style={{ animation: "karyaMarqueeLeft 18s linear infinite" }}
              className="flex flex-nowrap w-max"
            >
              {Array.from({ length: 4 }).map((_, copy) => (
                <div key={copy} className="flex flex-nowrap shrink-0 gap-3 pr-3">
                  {[
                    "#product-design",
                    "#content-creator",
                    "#tipografi",
                    "#indie-studio",
                    "#social-media-strategist",
                    "#animasi-2d",
                    "#karya-anak-bangsa",
                    "#nextjs-builders",
                  ].map((tag, i) => (
                    <span
                      key={`r3-${copy}-${i}`}
                      className="shrink-0 whitespace-nowrap px-4 py-1.5 rounded-full bg-orange-50/90 border border-orange-200/80 text-xs sm:text-sm font-medium text-[#D3652B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

            {/* # 6. ABOUT SECTION (PINTEREST-INSPIRED SPLIT SHOWCASE) */}
      <section
        id="about"
        className="scroll-mt-[180px] bg-white pt-20 pb-23 px-4 sm:px-6"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* # LEFT COLUMN: SOFT ROUNDED CARD WITH FULL LEFT & RIGHT SIDE PILLS */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[36px] bg-gradient-to-br from-orange-100/80 via-amber-50/70 to-orange-50 p-6 sm:p-10 flex items-center justify-center overflow-hidden">
              {/* # WRAPPER FOR CENTER CARD + SIDE PILLS */}
              <div className="relative w-full max-w-[310px]">
                {/* # LEFT SIDE FLOATING PILLS (z-10 = BEHIND CENTER CARD, FULL HEIGHT) */}
                <div className="hidden sm:flex flex-col justify-between gap-2.5 absolute -left-24 top-6 bottom-6 z-10">
                  <div className="whitespace-nowrap pl-4 pr-10 py-2 rounded-2xl bg-orange-100/95 border border-orange-200/80 shadow-sm text-xs font-bold text-[#D3652B]">
                    Animation
                  </div>
                  <div className="whitespace-nowrap pl-4 pr-10 py-2 rounded-2xl bg-amber-100/95 border border-amber-200/80 shadow-sm text-xs font-bold text-amber-800">
                    UI / UX
                  </div>
                  <div className="whitespace-nowrap pl-4 pr-10 py-2 rounded-2xl bg-white border border-zinc-200/80 shadow-sm text-xs font-bold text-zinc-800">
                    Graphic
                  </div>
                  <div className="whitespace-nowrap pl-4 pr-10 py-2 rounded-2xl bg-orange-100/95 border border-orange-200/80 shadow-sm text-xs font-bold text-[#D3652B]">
                    3D Motion
                  </div>
                  <div className="whitespace-nowrap pl-4 pr-10 py-2 rounded-2xl bg-amber-100/95 border border-amber-200/80 shadow-sm text-xs font-bold text-amber-800">
                    Content
                  </div>
                </div>

                {/* # RIGHT SIDE FLOATING PILLS (z-10 = BEHIND CENTER CARD, FULL HEIGHT) */}
                <div className="hidden sm:flex flex-col justify-between gap-2.5 absolute -right-24 top-6 bottom-6 z-10 text-right">
                  <div className="whitespace-nowrap pr-4 pl-10 py-2 rounded-2xl bg-[#D3652B] shadow-sm text-xs font-bold text-white">
                    Branding
                  </div>
                  <div className="whitespace-nowrap pr-4 pl-10 py-2 rounded-2xl bg-zinc-900 shadow-sm text-xs font-bold text-white">
                    Web Dev
                  </div>
                  <div className="whitespace-nowrap pr-4 pl-10 py-2 rounded-2xl bg-white border border-zinc-200/80 shadow-sm text-xs font-bold text-zinc-800">
                    Product
                  </div>
                  <div className="whitespace-nowrap pr-4 pl-10 py-2 rounded-2xl bg-[#D3652B] shadow-sm text-xs font-bold text-white">
                    Video Edit
                  </div>
                  <div className="whitespace-nowrap pr-4 pl-10 py-2 rounded-2xl bg-zinc-900 shadow-sm text-xs font-bold text-white">
                    Marketing
                  </div>
                </div>

                {/* # INNER PICTURE CARD (z-20 = ON TOP OF SIDE PILLS) */}
                <div className="relative z-20 w-full bg-white rounded-[28px] shadow-xl border border-zinc-100 p-4">
                  {/* # STAGGERED 2-COLUMN CREATIVE MASONRY PREVIEW */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="space-y-2.5">
                      <div className="aspect-[3/4] rounded-xl overflow-hidden bg-zinc-100">
                        <img
                          src="/graphic-designer1.jpg"
                          alt="Indonesian Graphic Design"
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="aspect-[4/3] rounded-xl overflow-hidden bg-zinc-100">
                        <img
                          src="/web-development1.jpg"
                          alt="Indonesian Web Development"
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    <div className="space-y-2.5 pt-3">
                      <div className="aspect-[4/3] rounded-xl overflow-hidden bg-zinc-100">
                        <img
                          src="/animation1.jpg"
                          alt="Indonesian Animation"
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="aspect-[3/4] rounded-xl overflow-hidden bg-zinc-100">
                        <img
                          src="/ui-ux-designer1.jpg"
                          alt="Indonesian UI/UX Design"
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  {/* # FLOATING BOTTOM SEARCH BAR PILL */}
                  <div className="mt-3 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center text-xs font-extrabold text-[#D3652B] shrink-0">
                      K
                    </span>
                    <div className="flex-1 bg-white border border-zinc-200 shadow-sm rounded-full px-3.5 py-1.5 text-[11px] font-medium text-zinc-700 truncate">
                      kreator nusantara • 0% komisi
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* # RIGHT COLUMN: BOLD EDITORIAL COPY + CTA BUTTON */}
          <div className="lg:col-span-6 text-center lg:text-left lg:pl-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D3652B]">
              About Karya
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 leading-[1.12]">
              Let your craft
              <span className="block">speak first</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-zinc-600 leading-relaxed max-w-md mx-auto lg:mx-0">
              Explore Indonesian visual talent, connect directly without
              middleman cuts, and keep 100% of every project you create.
            </p>
            <div className="mt-7">
              <a
                href="#value"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#D3652B] text-white text-sm font-semibold hover:bg-[#B85420] transition shadow-md shadow-[#D3652B]/20"
              >
                Explore Karya
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* # 7. OUR VALUE SECTION: COMPETITOR ANALYSIS (LINKED TO NAVBAR 'Our Value') */}
      <section
        id="value"
        className="scroll-mt-[180px] bg-white pt-8 pb-20 px-4 sm:px-6"
      >
        <div className="max-w-6xl mx-auto">
          {/* # SECTION HEADER */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D3652B]">
              Our Value
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">
              How Karya compares to traditional platforms
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600">
              Portfolio-first discovery, creative UGC community, and 0%
              project commission—built for independent creators.
            </p>
          </div>

          {/* # COMPETITOR COMPARISON TABLE */}
          <div className="overflow-x-auto rounded-3xl border border-zinc-200/90 bg-white shadow-sm">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-zinc-200 text-xs sm:text-sm">
                  <th className="py-5 px-6 font-bold text-zinc-900">Aspect</th>
                  <th className="py-5 px-4 font-semibold text-zinc-500 text-center">
                    Upwork
                  </th>
                  <th className="py-5 px-4 font-semibold text-zinc-500 text-center">
                    Fiverr
                  </th>
                  <th className="py-5 px-4 font-semibold text-zinc-500 text-center">
                    Sribu
                  </th>
                  <th className="py-5 px-4 font-semibold text-zinc-500 text-center">
                    Fastwork
                  </th>
                  <th className="py-5 px-6 font-extrabold text-white bg-[#D3652B] text-center">
                    KARYA
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-sm">
                <tr>
                  <td className="py-4 px-6 font-semibold text-zinc-800">
                    Portfolio Showcase
                  </td>
                  <td className="py-4 px-4 text-center text-emerald-600 font-bold">
                    ✓
                  </td>
                  <td className="py-4 px-4 text-center text-emerald-600 font-bold">
                    ✓
                  </td>
                  <td className="py-4 px-4 text-center text-emerald-600 font-bold">
                    ✓
                  </td>
                  <td className="py-4 px-4 text-center text-emerald-600 font-bold">
                    ✓
                  </td>
                  <td className="py-4 px-6 text-center text-emerald-600 font-extrabold bg-orange-50/70">
                    ✓
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold text-zinc-800">
                    Project Management
                  </td>
                  <td className="py-4 px-4 text-center text-emerald-600 font-bold">
                    ✓
                  </td>
                  <td className="py-4 px-4 text-center text-emerald-600 font-bold">
                    ✓
                  </td>
                  <td className="py-4 px-4 text-center text-emerald-600 font-bold">
                    ✓
                  </td>
                  <td className="py-4 px-4 text-center text-emerald-600 font-bold">
                    ✓
                  </td>
                  <td className="py-4 px-6 text-center text-emerald-600 font-extrabold bg-orange-50/70">
                    ✓
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold text-zinc-800">
                    Creative UGC & Community
                  </td>
                  <td className="py-4 px-4 text-center text-rose-500 font-bold">
                    ✕
                  </td>
                  <td className="py-4 px-4 text-center text-rose-500 font-bold">
                    ✕
                  </td>
                  <td className="py-4 px-4 text-center text-rose-500 font-bold">
                    ✕
                  </td>
                  <td className="py-4 px-4 text-center text-rose-500 font-bold">
                    ✕
                  </td>
                  <td className="py-4 px-6 text-center text-emerald-600 font-extrabold bg-orange-50/70">
                    ✓
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold text-zinc-800">
                    Project Commission
                  </td>
                  <td className="py-4 px-4 text-center text-zinc-600">
                    5–15%
                  </td>
                  <td className="py-4 px-4 text-center text-zinc-600">20%</td>
                  <td className="py-4 px-4 text-center text-zinc-600">10%</td>
                  <td className="py-4 px-4 text-center text-zinc-600">10%</td>
                  <td className="py-4 px-6 text-center font-extrabold text-[#D3652B] bg-orange-50/70">
                    0%
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold text-zinc-800">
                    Revenue Model
                  </td>
                  <td className="py-4 px-4 text-center text-zinc-500 text-xs">
                    Service Fee
                  </td>
                  <td className="py-4 px-4 text-center text-zinc-500 text-xs">
                    Service Fee
                  </td>
                  <td className="py-4 px-4 text-center text-zinc-500 text-xs">
                    Service Fee
                  </td>
                  <td className="py-4 px-4 text-center text-zinc-500 text-xs">
                    Service Fee
                  </td>
                  <td className="py-4 px-6 text-center font-bold text-zinc-900 text-xs bg-orange-50/70">
                    Freemium (Premium & Add-ons)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* # 8. BLACK FOOTER (STATIC / NON-FUNCTIONAL) */}
      <footer className="bg-zinc-950 text-white pt-16 pb-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-800">
            {/* # BRAND COLUMN */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#D3652B] text-white font-extrabold flex items-center justify-center text-sm">
                  K
                </span>
                <span className="font-serif text-2xl tracking-tight text-white">
                  Karya
                </span>
              </div>
              <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
                Find the Vision. Make it Real. Indonesia’s commission-free
                network for independent creative talent and ambitious brands.
              </p>
            </div>

            {/* # STATIC LINK COLUMNS */}
            <div className="md:col-span-2 space-y-3 text-sm">
              <p className="font-semibold text-white">For Talent</p>
              <ul className="space-y-2 text-zinc-400">
                <li>Showcase Work</li>
                <li>Discover Projects</li>
                <li>Zero-Fee Payments</li>
                <li>Creator Guides</li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3 text-sm">
              <p className="font-semibold text-white">Top Categories</p>
              <ul className="space-y-2 text-zinc-400">
                <li>Animation & Motion</li>
                <li>Web Development</li>
                <li>UI/UX & Product Design</li>
                <li>Graphic & Brand Design</li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3 text-sm">
              <p className="font-semibold text-white">Company</p>
              <ul className="space-y-2 text-zinc-400">
                <li>About</li>
                <li>Our Value</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
            <p>© 2026 Karya.id — Made in Indonesia. All rights reserved.</p>
            <p>Jakarta • Bandung • Surabaya • Bali</p>
          </div>
        </div>
      </footer>

        <AuthModal
        isOpen={authOpen}
        initialMode={authMode}
        defaultRole={authRole}
        onClose={() => setAuthOpen(false)}
      />
            {/* # QUICK 'POST A JOB' STARTER POPUP -> /post-job */}
      {postJobModalOpen && (
        <div
          onClick={() => setPostJobModalOpen(false)}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-white p-6 sm:p-7 shadow-2xl border border-zinc-100 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#D3652B]">
                  Find best talent in Karya.
                </p>
                <h2 className="text-lg font-bold text-zinc-900 mt-0.5">
                  What do you want to create?
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPostJobModalOpen(false)}
                className="w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const query = quickJobTitle.trim()
                  ? `?title=${encodeURIComponent(quickJobTitle.trim())}`
                  : "";
                setPostJobModalOpen(false);
                router.push(`/post-job${query}`);
              }}
              className="space-y-4"
            >
              <input
                type="text"
                autoFocus
                required
                value={quickJobTitle}
                onChange={(e) => setQuickJobTitle(e.target.value)}
                placeholder="e.g. Next.js Landing Page, Brand Logo, 3D Video..."
                className="w-full px-4 py-3 rounded-2xl bg-zinc-50 border border-zinc-200 text-sm text-zinc-900 focus:bg-white focus:outline-none focus:border-[#D3652B]"
              />

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPostJobModalOpen(false)}
                  className="px-4 py-2.5 rounded-full text-xs font-semibold text-zinc-500 hover:text-zinc-900 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full bg-[#D3652B] text-white text-xs font-bold hover:bg-[#B85420] shadow-sm shadow-[#D3652B]/25 transition cursor-pointer"
                >
                  Continue to Brief →
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

  
