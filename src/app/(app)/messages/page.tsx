"use client";

import React from "react";
import { MessageSquare } from "lucide-react";
import { useLanguage } from "../../components/language-context";

export default function MessagesPage() {
  const { lang } = useLanguage();

  return (
    <div>
      {/* # HEADER */}
      <div className="p-5 bg-zinc-50/60 border-b border-zinc-200/80">
        <h1 className="text-lg font-bold tracking-tight text-zinc-900">
          {lang === "id" ? "Pesan" : "Messages"}
        </h1>
        <p className="text-xs text-zinc-500">
          {lang === "id"
            ? "Obrolan langsung dengan klien dan kreator."
            : "Direct conversations with clients and creators."}
        </p>
      </div>

      {/* # CLEAN MVP EMPTY STATE */}
      <div className="py-24 px-6 text-center space-y-2.5">
        <div className="w-11 h-11 rounded-full bg-zinc-100 text-zinc-400 flex items-center justify-center mx-auto">
          <MessageSquare className="w-5 h-5" />
        </div>
        <p className="text-sm font-semibold text-zinc-700">
          {lang === "id" ? "Belum ada pesan" : "No messages yet"}
        </p>
        <p className="text-xs text-zinc-400 max-w-xs mx-auto">
          {lang === "id"
            ? "Mulai percakapan setelah terhubung lewat proyek atau papan lowongan."
            : "Start a direct chat once you connect through a project or job brief."}
        </p>
      </div>
    </div>
  );
}
