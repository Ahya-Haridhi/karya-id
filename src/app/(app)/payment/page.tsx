"use client";

import React, { useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Send,
  Download,
  Search,
  Plus,
  Link2,
  Repeat,
  FileText,
  Clock,
  Truck,
  CheckCircle2,
} from "lucide-react";
import { useLanguage } from "../../components/language-context";

const TRANSACTIONS = [
  {
    id: "TX-9041",
    date: "2026-12-01",
    label: "Next.js Storefront Milestone 1",
    type: "Deposit",
    amount: "Rp 3.500.000",
    status: "Completed",
  },
  {
    id: "TX-9038",
    date: "2026-11-28",
    label: "BCA Virtual Account Payout",
    type: "Withdraw",
    amount: "-Rp 2.000.000",
    status: "Transit",
  },
  {
    id: "TX-9032",
    date: "2026-11-25",
    label: "Brand Identity Retainer",
    type: "Deposit",
    amount: "Rp 4.200.000",
    status: "Processing",
  },
  {
    id: "TX-9025",
    date: "2026-11-20",
    label: "Split Collaborator Payout (@raka)",
    type: "Transfer",
    amount: "-Rp 850.000",
    status: "Completed",
  },
];

const INVOICES = [
  {
    id: "INV-2026-014",
    client: "Kopi Nusantara Studio",
    date: "2026-12-01",
    amount: "Rp 5.000.000",
    status: "Paid",
    relevance: 3,
  },
  {
    id: "INV-2026-013",
    client: "Batik Modern Surabaya",
    date: "2026-11-27",
    amount: "Rp 3.200.000",
    status: "Pending",
    relevance: 2,
  },
  {
    id: "INV-2026-011",
    client: "Rupa Creative Lab",
    date: "2026-11-18",
    amount: "Rp 1.800.000",
    status: "Overdue",
    relevance: 1,
  },
];

export default function PaymentPage() {
  const { lang } = useLanguage();

  const [txSearch, setTxSearch] = useState("");
  const [txType, setTxType] = useState("All");
  const [txStatus, setTxStatus] = useState("All");
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const [invSearch, setInvSearch] = useState("");
  const [invStatus, setInvStatus] = useState("All");
  const [invSort, setInvSort] = useState<"latest" | "relevance" | "oldest">(
    "latest"
  );
  const [recurringOpen, setRecurringOpen] = useState(false);

  const triggerNotice = (msg: string) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(null), 2600);
  };

  const filteredTx = TRANSACTIONS.filter((tx) => {
    const matchesSearch =
      tx.label.toLowerCase().includes(txSearch.toLowerCase()) ||
      tx.id.toLowerCase().includes(txSearch.toLowerCase());
    const matchesType = txType === "All" || tx.type === txType;
    const matchesStatus = txStatus === "All" || tx.status === txStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleExportCsv = () => {
    const headers = ["ID,Date,Description,Type,Amount,Status"];
    const rows = filteredTx.map(
      (t) =>
        `${t.id},${t.date},"${t.label}",${t.type},"${t.amount}",${t.status}`
    );
    const blob = new Blob([headers.concat(rows).join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "karya-transactions.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredInvoices = INVOICES.filter((inv) => {
    const matchesSearch =
      inv.client.toLowerCase().includes(invSearch.toLowerCase()) ||
      inv.id.toLowerCase().includes(invSearch.toLowerCase());
    const matchesStatus = invStatus === "All" || inv.status === invStatus;
    return matchesSearch && matchesStatus;
  }).sort((a, b) => {
    if (invSort === "latest") return b.date.localeCompare(a.date);
    if (invSort === "oldest") return a.date.localeCompare(b.date);
    return b.relevance - a.relevance;
  });
    return (
    <div className="p-5 space-y-6">
      {/* # TOAST NOTICE */}
      {actionNotice && (
        <div className="px-4 py-2.5 rounded-2xl bg-zinc-900 text-white text-xs font-semibold flex items-center gap-2 shadow-lg">
          <CheckCircle2 className="w-4 h-4 text-[#D3652B]" />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* # 1. ACCOUNT OVERVIEW + QUICK ACTIONS + MANAGE BANK ACCOUNT + PROCESSING / TRANSIT */}
      <section className="p-5 rounded-3xl bg-zinc-50/80 border border-zinc-200/90 shadow-xs space-y-4">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="shrink-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
              {lang === "id" ? "Saldo Akun Karya" : "Karya Account Balance"}
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 mt-0.5 whitespace-nowrap">
              Rp 12.850.000
            </h1>
            <p className="text-xs text-zinc-500 mt-1 whitespace-nowrap">
              BCA •••• 4821 •{" "}
              {lang === "id" ? "Terverifikasi" : "Verified Payout Account"}
            </p>
          </div>

          {/* # DEPOSIT / WITHDRAW / TRANSFER + MANAGE BANK ACCOUNT */}
          <div className="flex flex-col md:items-end gap-2 shrink-0">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => triggerNotice("Deposit modal ready")}
                className="px-3.5 py-2 rounded-full bg-[#D3652B] text-white text-xs font-semibold hover:bg-[#B85420] inline-flex items-center gap-1.5 shadow-xs whitespace-nowrap cursor-pointer transition"
              >
                <ArrowDownLeft className="w-3.5 h-3.5" />
                <span>{lang === "id" ? "Deposit" : "Deposit"}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  triggerNotice("Withdraw to BCA •••• 4821 initiated")
                }
                className="px-3.5 py-2 rounded-full bg-zinc-900 text-white text-xs font-semibold hover:bg-zinc-800 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition"
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>{lang === "id" ? "Tarik Dana" : "Withdraw"}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  triggerNotice("Instant transfer to Karya creator")
                }
                className="px-3.5 py-2 rounded-full bg-white border border-zinc-200 text-zinc-700 text-xs font-semibold hover:bg-zinc-100 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{lang === "id" ? "Transfer" : "Transfer"}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                triggerNotice("Bank account settings opened (BCA •••• 4821)")
              }
              className="text-xs font-semibold text-zinc-500 hover:text-[#D3652B] underline underline-offset-4 whitespace-nowrap transition cursor-pointer"
            >
              {lang === "id" ? "Kelola rekening bank" : "Manage bank account"}
            </button>
          </div>
        </div>


        {/* # PROCESSING & IN TRANSIT CARDS (NO ICONS) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div className="p-3.5 rounded-2xl bg-white border border-zinc-200/80 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold text-zinc-400">
                {lang === "id" ? "Sedang Diproses" : "Processing"}
              </p>
              <p className="text-sm font-bold text-zinc-900">Rp 4.200.000</p>
            </div>
            <span className="text-[11px] font-semibold text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full">
              1 brief
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-white border border-zinc-200/80 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold text-zinc-400">
                {lang === "id" ? "Dalam Pengiriman" : "In Transit"}
              </p>
              <p className="text-sm font-bold text-zinc-900">Rp 2.000.000</p>
            </div>
            <span className="text-[11px] font-semibold text-sky-600 bg-sky-50 px-2.5 py-0.5 rounded-full">
              BCA
            </span>
          </div>
        </div>

      </section>
      {/* # 2. TRANSACTION HISTORY (SEARCH, DATE, TYPE, STATUS, EXPORT) */}
      <section className="rounded-3xl bg-white border border-zinc-200/90 shadow-xs overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-zinc-200/80 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-bold text-zinc-900">
              {lang === "id" ? "Riwayat Transaksi" : "Transaction History"}
            </h2>
            <button
              type="button"
              onClick={handleExportCsv}
              className="px-3.5 py-1.5 rounded-full border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 text-xs font-semibold text-zinc-700 inline-flex items-center gap-1.5 cursor-pointer transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>
          </div>

          {/* # SEARCH HISTORY + TYPE + STATUS FILTERS */}
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={txSearch}
                onChange={(e) => setTxSearch(e.target.value)}
                placeholder={
                  lang === "id" ? "Cari riwayat transaksi..." : "Search history..."
                }
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs focus:bg-white focus:outline-none focus:border-[#D3652B]"
              />
            </div>

            <select
              value={txType}
              onChange={(e) => setTxType(e.target.value)}
              className="px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-700 focus:outline-none focus:border-[#D3652B]"
            >
              <option value="All">{lang === "id" ? "Semua Tipe" : "All Types"}</option>
              <option value="Deposit">Deposit</option>
              <option value="Withdraw">Withdraw</option>
              <option value="Transfer">Transfer</option>
            </select>

            <select
              value={txStatus}
              onChange={(e) => setTxStatus(e.target.value)}
              className="px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-700 focus:outline-none focus:border-[#D3652B]"
            >
              <option value="All">{lang === "id" ? "Semua Status" : "All Status"}</option>
              <option value="Completed">Completed</option>
              <option value="Processing">Processing</option>
              <option value="Transit">Transit</option>
            </select>
          </div>
        </div>

        {/* # TABLE: DATE, TYPE, STATUS, AMOUNT */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-100 text-[11px] font-bold uppercase tracking-wider text-zinc-400 bg-zinc-50/60">
                <th className="py-2.5 px-4">{lang === "id" ? "Tanggal" : "Date"}</th>
                <th className="py-2.5 px-4">{lang === "id" ? "Deskripsi" : "Details"}</th>
                <th className="py-2.5 px-4">{lang === "id" ? "Tipe" : "Type"}</th>
                <th className="py-2.5 px-4">Status</th>
                <th className="py-2.5 px-4 text-right">{lang === "id" ? "Jumlah" : "Amount"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 text-xs">
              {filteredTx.map((tx) => (
                <tr key={tx.id} className="hover:bg-zinc-50/70 transition">
                  <td className="py-3 px-4 text-zinc-500 whitespace-nowrap">{tx.date}</td>
                  <td className="py-3 px-4 font-semibold text-zinc-900">{tx.label}</td>
                  <td className="py-3 px-4 text-zinc-600">{tx.type}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        tx.status === "Completed"
                          ? "bg-emerald-50 text-emerald-700"
                          : tx.status === "Processing"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-sky-50 text-sky-700"
                      }`}
                    >
                      {tx.status}
                    </span>
                  </td>
                  <td
                    className={`py-3 px-4 text-right font-bold whitespace-nowrap ${
                      tx.amount.startsWith("-") ? "text-zinc-700" : "text-emerald-600"
                    }`}
                  >
                    {tx.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
            {/* # 3. INVOICES (LEFT) + CREATE PAYMENT LINKS (RIGHT) */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        {/* # LEFT (2 COLS): INVOICES LIST */}
        <div className="lg:col-span-2 rounded-3xl bg-white border border-zinc-200/90 shadow-xs overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-zinc-200/80 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-zinc-900">
                {lang === "id" ? "Faktur & Tagihan" : "Invoices"}
              </h2>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3 py-1.5 rounded-full border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 text-xs font-semibold text-zinc-700 inline-flex items-center gap-1.5 cursor-pointer transition"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Export PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => triggerNotice("New draft invoice created")}
                  className="px-3.5 py-1.5 rounded-full bg-[#D3652B] text-white text-xs font-semibold hover:bg-[#B85420] inline-flex items-center gap-1 shadow-xs cursor-pointer transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{lang === "id" ? "Buat Faktur" : "Create Invoice"}</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={invSearch}
                  onChange={(e) => setInvSearch(e.target.value)}
                  placeholder={
                    lang === "id"
                      ? "Cari klien atau nomor faktur..."
                      : "Search client or invoice..."
                  }
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs focus:bg-white focus:outline-none focus:border-[#D3652B]"
                />
              </div>

              <select
                value={invStatus}
                onChange={(e) => setInvStatus(e.target.value)}
                className="px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-700 focus:outline-none focus:border-[#D3652B]"
              >
                <option value="All">Status: All</option>
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
                <option value="Overdue">Overdue</option>
              </select>

              <select
                value={invSort}
                onChange={(e) =>
                  setInvSort(e.target.value as "latest" | "relevance" | "oldest")
                }
                className="px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-700 focus:outline-none focus:border-[#D3652B]"
              >
                <option value="latest">Sort: Latest</option>
                <option value="relevance">Sort: Relevance</option>
                <option value="oldest">Sort: Oldest</option>
              </select>
            </div>
          </div>

          <div className="divide-y divide-zinc-100">
            {filteredInvoices.map((inv) => (
              <div
                key={inv.id}
                className="p-4 flex items-center justify-between gap-3 hover:bg-zinc-50/70 transition"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-bold text-zinc-900 truncate">
                      {inv.client}
                    </p>
                    <span className="text-[11px] text-zinc-400">{inv.id}</span>
                  </div>
                  <p className="text-[11px] text-zinc-500">
                    {lang === "id" ? "Tanggal" : "Date"}: {inv.date}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                      inv.status === "Paid"
                        ? "bg-emerald-50 text-emerald-700"
                        : inv.status === "Pending"
                        ? "bg-amber-50 text-amber-700"
                        : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {inv.status}
                  </span>
                  <span className="text-xs font-extrabold text-zinc-900">
                    {inv.amount}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

                {/* # RIGHT SIDE OF INVOICE: CREATE PAYMENT LINKS + COMPACT LINKS BOX */}
        <div className="p-5 rounded-3xl bg-white border border-zinc-200/90 shadow-xs flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-zinc-900">
                {lang === "id" ? "Buat Tautan Pembayaran" : "Create Payment Links"}
              </h3>
              <p className="text-xs text-zinc-500 leading-relaxed">
                {lang === "id"
                  ? "Bagikan tautan pembayaran instan langsung ke klienmu."
                  : "Share an instant checkout link directly with any client."}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                triggerNotice("Payment link copied: karya.id/pay/inv-904")
              }
              className="w-full py-2.5 rounded-full bg-zinc-900 text-white text-xs font-semibold hover:bg-[#D3652B] transition cursor-pointer"
            >
              {lang === "id" ? "+ Buat Payment Link" : "+ New Payment Link"}
            </button>
          </div>

          {/* # COMPACT INNER BOX FOR EXISTING PAYMENT LINKS (MATCHES INVOICES HEIGHT) */}
          <div className="p-3 rounded-2xl bg-zinc-50 border border-zinc-200/80 space-y-2 max-h-36 overflow-y-auto">
            <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
              {lang === "id" ? "Tautan Aktif" : "Active Links"}
            </p>
            {[
              { title: "Landing Page DP", slug: "karya.id/pay/dp-01", amount: "Rp 2.5jt" },
              { title: "Logo Package", slug: "karya.id/pay/lg-04", amount: "Rp 1.5jt" },
            ].map((link) => (
              <div
                key={link.slug}
                onClick={() => triggerNotice(`Copied ${link.slug}`)}
                className="p-2 rounded-xl bg-white border border-zinc-200/70 hover:border-[#D3652B]/60 flex items-center justify-between gap-2 cursor-pointer transition"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-zinc-800 truncate">
                    {link.title}
                  </p>
                  <p className="text-[10px] text-zinc-400 truncate">{link.slug}</p>
                </div>
                <span className="text-[11px] font-extrabold text-[#D3652B] shrink-0">
                  {link.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

           {/* # 4. RECURRING PAYMENTS (HARDCODED DROPDOWN + PAUSE & REMOVE BUTTONS) */}
      <section className="rounded-3xl bg-white border border-zinc-200/90 shadow-xs overflow-hidden">
        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-orange-50 text-[#D3652B] flex items-center justify-center shrink-0">
              <Repeat className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-zinc-900">
                  {lang === "id" ? "Pembayaran Berulang" : "Recurring Payments"}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
                  1 Active
                </span>
              </div>
              <p className="text-xs text-zinc-500">
                {lang === "id"
                  ? "Retainer UI Bulanan • Setiap tanggal 1 • Rp 4.000.000 / bulan"
                  : "Monthly UI Retainer • Billed every 1st • Rp 4.000.000 / mo"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setRecurringOpen(!recurringOpen)}
            className="px-4 py-2 rounded-full border border-zinc-200 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 transition cursor-pointer shrink-0"
          >
            {recurringOpen
              ? lang === "id"
                ? "Tutup Daftar ▲"
                : "Hide List ▲"
              : lang === "id"
              ? "Atur Jadwal Berulang ▼"
              : "Manage Recurring ▼"}
          </button>
        </div>

        {/* # HARDCODED DROPDOWN LIST */}
        {recurringOpen && (
          <div className="border-t border-zinc-100 bg-zinc-50/70 divide-y divide-zinc-200/70">
            {[
              {
                id: "REC-01",
                title: "Monthly UI Retainer",
                client: "Kopi Nusantara Studio",
                schedule: "Every 1st of month",
                amount: "Rp 4.000.000",
                status: "Active",
              },
              {
                id: "REC-02",
                title: "Social Media Motion Pack",
                client: "Batik Modern Surabaya",
                schedule: "Every 15th of month",
                amount: "Rp 2.500.000",
                status: "Paused",
              },
            ].map((item) => (
              <div
                key={item.id}
                className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-bold text-zinc-900">
                      {item.title}
                    </p>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        item.status === "Active"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-zinc-200/80 text-zinc-600"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-500">
                    {item.client} • {item.schedule}
                  </p>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <span className="text-xs font-extrabold text-zinc-900 mr-1">
                    {item.amount}
                  </span>
                  <button
                    type="button"
                    onClick={() => triggerNotice(`${item.title} updated`)}
                    className="px-3 py-1 rounded-full bg-white border border-zinc-200 hover:border-[#D3652B] text-[11px] font-semibold text-zinc-700 transition cursor-pointer"
                  >
                    {item.status === "Active"
                      ? lang === "id"
                        ? "Jeda"
                        : "Pause"
                      : lang === "id"
                      ? "Aktifkan"
                      : "Resume"}
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerNotice(`${item.title} removed`)}
                    className="px-3 py-1 rounded-full bg-white border border-rose-200 hover:bg-rose-50 text-[11px] font-semibold text-rose-600 transition cursor-pointer"
                  >
                    {lang === "id" ? "Hapus" : "Remove"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
