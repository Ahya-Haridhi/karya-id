"use client";

import React from "react";
import { Bell } from "lucide-react";
import { useLanguage } from "../../components/language-context";

export default function NotificationsPage() {
  const { lang } = useLanguage();

  return (
    <div>
      {/* # HEADER */}
      <div className="p-5 bg-zinc-50/60 border-b border-zinc-200/80">
        <h1 className="text-lg font-bold tracking-tight text-zinc-900">
          {lang === "id" ? "Notifikasi" : "Notifications"}
        </h1>
        <p className="text-xs text-zinc-500">
          {lang === "id"
            ? "Pembaruan aktivitas dan proposal proyekmu."
            : "Updates on your activity and project proposals."}
        </p>
      </div>

      {/* # CLEAN MVP EMPTY STATE */}
      <div className="py-24 px-6 text-center space-y-2.5">
        <div className="w-11 h-11 rounded-full bg-zinc-100 text-zinc-400 flex items-center justify-center mx-auto">
          <Bell className="w-5 h-5" />
        </div>
        <p className="text-sm font-semibold text-zinc-700">
          {lang === "id" ? "Belum ada notifikasi" : "No notifications yet"}
        </p>
        <p className="text-xs text-zinc-400 max-w-xs mx-auto">
          {lang === "id"
            ? "Saat seseorang menyukai karyamu atau melamar proyekmu, infonya akan muncul di sini."
            : "When someone likes your work or applies to your job brief, it will show up here."}
        </p>
      </div>
    </div>
  );
}
