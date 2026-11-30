"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  LayoutDashboard,
  MessageSquare,
  UploadCloud,
  Settings,
  CheckCircle2,
  Clock,
  Send,
  Link2,
  Image as ImageIcon,
  UserPlus,
  Move,
  ZoomIn,
  ZoomOut,
  GripVertical,
  Users,
  Pencil,
  Trash2,
} from "lucide-react";
import { useLanguage } from "../../../components/language-context";

type WorkspaceTab = "dashboard" | "message" | "post" | "settings";

type RosterMember = {
  id: string;
  name: string;
  role: string;
  initials: string;
  color: string;
};

type CanvasGroupNode = {
  id: string;
  group: string;
  task: string;
  progress: number;
  x: number;
  y: number;
  members: RosterMember[];
};

const INITIAL_ROSTER: RosterMember[] = [
  { id: "m1", name: "Didi (You)", role: "Project Lead", initials: "DI", color: "bg-[#D3652B]" },
  { id: "m2", name: "Raka Pratama", role: "UI/UX Designer", initials: "RP", color: "bg-zinc-800" },
  { id: "m3", name: "Nabila Putri", role: "Frontend Dev", initials: "NP", color: "bg-emerald-600" },
  { id: "m4", name: "Bima Studio", role: "Motion & 3D", initials: "BS", color: "bg-sky-600" },
  { id: "m5", name: "Sari Wijaya", role: "Copy & QA", initials: "SW", color: "bg-amber-600" },
];
export default function ProjectWorkspaceDetailPage() {
  const params = useParams();
  const { lang } = useLanguage();
  const slug =
    typeof params?.slug === "string" ? params.slug : "kopi-nusantara-storefront";

  const titleMap: Record<
    string,
    { title: string; client: string; budget: string; progress: number }
  > = {
    "kopi-nusantara-storefront": {
      title: "Kopi Nusantara Storefront & Brand",
      client: "Kopi Nusantara Studio",
      budget: "Rp 5.000.000",
      progress: 68,
    },
    "nusantara-superapp-launch": {
      title: "Nusantara SuperApp Launch Campaign",
      client: "Garuda Digital Corp",
      budget: "Rp 24.000.000",
      progress: 62,
    },
    "minimalist-packaging-deck": {
      title: "Minimalist Packaging & Pitch Deck",
      client: "Batik Modern Surabaya",
      budget: "Rp 2.800.000",
      progress: 90,
    },
  };

  const project = titleMap[slug] || {
    title: slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    client: "Karya Client",
    budget: "Rp 5.000.000",
    progress: 60,
  };

  const [activeTab, setActiveTab] = useState<WorkspaceTab>("dashboard");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [canvasGroups, setCanvasGroups] = useState<CanvasGroupNode[]>([
    {
      id: "g1",
      group: "Core Squad",
      task: "App Shell & Checkout Flow",
      progress: 85,
      x: 40,
      y: 40,
      members: INITIAL_ROSTER.slice(2.0),
    },
  ]);
  const [draggedMember, setDraggedMember] = useState<RosterMember | null>(null);
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [newGroupName, setNewGroupName] = useState("");
  const [newGroupTask, setNewGroupTask] = useState("");
  const [editingGroupId, setEditingGroupId] = useState<string | null>(null);

  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [isPanning, setIsPanning] = useState(false);
  const panStart = useRef({ x: 0, y: 0 });
  const [draggingGroupId, setDraggingGroupId] = useState<string | null>(null);
  const groupDragOffset = useRef({ x: 0, y: 0 });


  const [activeChannel, setActiveChannel] = useState("All Team");
  const [messages, setMessages] = useState([
    {
      id: 1,
      channel: "All Team",
      sender: "Kopi Nusantara",
      initials: "KN",
      color: "bg-zinc-900",
      text: "Hero layout and checkout prototype look super clean!",
      time: "09:15",
    },
    {
      id: 2,
      channel: "All Team",
      sender: "Didi (You)",
      initials: "DI",
      color: "bg-[#D3652B]",
      text: "Thanks! Wrapping up the staging flow today.",
      time: "09:18",
    },
    {
      id: 3,
      channel: "Core Squad",
      sender: "Nabila Putri",
      initials: "NP",
      color: "bg-emerald-600",
      text: "API routes and cart state are synced.",
      time: "10:04",
    },
  ]);
  const [chatText, setChatText] = useState("");

  const [proofPosts, setProofPosts] = useState([
    {
      id: 1,
      author: "Didi (You)",
      role: "Project Lead",
      summary: "Completed responsive storefront layout, cart state, and IDR checkout preview.",
      proofLink: "https://karya.id",
      proofImage: null as string | null,
      time: "2 hours ago",
    },
  ]);
  const [doneSummary, setDoneSummary] = useState("");
  const [proofLink, setProofLink] = useState("");
  const [proofImage, setProofImage] = useState<string | null>(null);

  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("Contributor");
  const [members, setMembers] = useState([
    { id: 1, name: "Didi (You)", handle: "@didiahya1", role: "Project Lead", initials: "DI", color: "bg-[#D3652B]" },
    { id: 2, name: "Raka Pratama", handle: "@rakapratama", role: "UI/UX Designer", initials: "RP", color: "bg-zinc-800" },
    { id: 3, name: "Nabila Putri", handle: "@nabilap", role: "Frontend Dev", initials: "NP", color: "bg-emerald-600" },
    { id: 4, name: project.client, handle: "@client", role: "Client / Hirer", initials: "CL", color: "bg-sky-600" },
  ]);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2400);
  };

  const handleCreateGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroupName.trim()) return;
    setCanvasGroups((prev) => [
      ...prev,
      {
        id: `g-${Date.now()}`,
        group: newGroupName.trim(),
        task: newGroupTask.trim() || "Deliverable scope",
        progress: 0,
        x: 70 + (prev.length % 3) * 190,
        y: 50 + (prev.length % 2) * 165,
        members: [],
      },
    ]);
    setNewGroupName("");
    setNewGroupTask("");
    setShowCreateGroup(false);
    showToast(lang === "id" ? "Grup baru dibuat" : "New group created");
  };

    const handleDropOnGroup = (
    e: React.DragEvent,
    groupId: string
  ) => {
    e.preventDefault();
    e.stopPropagation();
    const memberId = e.dataTransfer.getData("memberId");
    const memberToAdd =
      draggedMember || INITIAL_ROSTER.find((m) => m.id === memberId) || null;
    if (!memberToAdd) return;

    setCanvasGroups((prev) =>
      prev.map((g) => {
        if (g.id !== groupId) return g;
        if (g.members.some((m) => m.id === memberToAdd.id)) return g;
        return { ...g, members: [...g.members, memberToAdd] };
      })
    );
    showToast(`${memberToAdd.name} added`);
    setDraggedMember(null);
  };

  const handleRemoveMemberFromGroup = (groupId: string, memberId: string) => {
    setCanvasGroups((prev) =>
      prev.map((g) =>
        g.id === groupId
          ? { ...g, members: g.members.filter((m) => m.id !== memberId) }
          : g
      )
    );
  };

  const handleDeleteGroup = (groupId: string) => {
    setCanvasGroups((prev) => prev.filter((g) => g.id !== groupId));
    showToast(lang === "id" ? "Grup dihapus" : "Group removed");
  };

  const handleUpdateGroupField = (
    groupId: string,
    field: "group" | "task" | "progress",
    value: string | number
  ) => {
    setCanvasGroups((prev) =>
      prev.map((g) => (g.id === groupId ? { ...g, [field]: value } : g))
    );
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatText.trim()) return;
    setMessages([
      ...messages,
      {
        id: Date.now(),
        channel: activeChannel,
        sender: "Didi (You)",
        initials: "DI",
        color: "bg-[#D3652B]",
        text: chatText.trim(),
        time: "Now",
      },
    ]);
    setChatText("");
  };

  const handleProofImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.item(0);
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setProofImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleAddProofPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!doneSummary.trim()) return;
    setProofPosts([
      {
        id: Date.now(),
        author: "Didi (You)",
        role: "Project Lead",
        summary: doneSummary.trim(),
        proofLink: proofLink.trim(),
        proofImage,
        time: lang === "id" ? "Baru saja" : "Just now",
      },
      ...proofPosts,
    ]);
    setDoneSummary("");
    setProofLink("");
    setProofImage(null);
    showToast(lang === "id" ? "Bukti progres diposting" : "Progress & proof posted");
  };

  const handleInviteMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    const clean = inviteEmail.split("@")[0];
    setMembers([
      ...members,
      {
        id: Date.now(),
        name: clean,
        handle: `@${clean}`,
        role: inviteRole,
        initials: clean.slice(0, 2).toUpperCase(),
        color: "bg-zinc-700",
      },
    ]);
    setInviteEmail("");
    showToast(
      lang === "id" ? `${clean} diundang ke proyek` : `${clean} invited to project`
    );
  };

  const handleRoleChange = (id: number, newRole: string) => {
    setMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, role: newRole } : m))
    );
    showToast(lang === "id" ? "Peran diperbarui" : "Role updated");
  };

  const visibleMessages = messages.filter((m) => m.channel === activeChannel);
  return (
    <div className="p-6 sm:p-8 space-y-6">
      {toastMsg && (
        <div className="px-4 py-2.5 rounded-xl bg-zinc-900 text-white text-xs font-medium flex items-center gap-2 shadow-sm">
          <CheckCircle2 className="w-4 h-4 text-[#D3652B]" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* # 1. TOP PROJECT HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200/80 pb-5">
        <div className="flex items-start gap-3">
          <Link
            href="/projects"
            className="w-8 h-8 rounded-full border border-zinc-200 hover:border-zinc-400 flex items-center justify-center text-zinc-700 shrink-0 mt-0.5 transition"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-zinc-900">
              {project.title}
            </h1>
            <p className="text-xs text-zinc-500 mt-0.5">
              {project.client} · {project.budget}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="w-32 h-2 rounded-full bg-zinc-100 overflow-hidden">
            <div
              style={{ width: `${project.progress}%` }}
              className="h-full bg-[#D3652B]"
            />
          </div>
          <span className="text-sm font-extrabold tabular-nums text-[#D3652B]">
            {project.progress}%
          </span>
        </div>
      </div>

      {/* # 2. WORKSPACE TABS */}
      <div className="flex items-center gap-1 border-b border-zinc-200/80 pb-3 overflow-x-auto">
        {(
          [
            {
              id: "dashboard",
              label: lang === "id" ? "Dasbor" : "Dashboard",
              icon: <LayoutDashboard className="w-3.5 h-3.5" />,
            },
            {
              id: "message",
              label: lang === "id" ? "Pesan" : "Message",
              icon: <MessageSquare className="w-3.5 h-3.5" />,
            },
            {
              id: "post",
              label: lang === "id" ? "Post Bukti" : "Post",
              icon: <UploadCloud className="w-3.5 h-3.5" />,
            },
            {
              id: "settings",
              label: lang === "id" ? "Pengaturan" : "Settings",
              icon: <Settings className="w-3.5 h-3.5" />,
            },
          ] as { id: WorkspaceTab; label: string; icon: React.ReactNode }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer ${
              activeTab === tab.id
                ? "bg-zinc-900 text-white"
                : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100"
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* # TAB 1: DASHBOARD */}
      {activeTab === "dashboard" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* # LEFT: DRAGGABLE MEMBERS LIST */}
            <div className="p-4 rounded-2xl bg-zinc-50/80 border border-zinc-200/90 space-y-3">
              <div>
                <h2 className="text-xs font-bold text-zinc-900">
                  {lang === "id" ? "Anggota Tim" : "Members"}
                </h2>
                <p className="text-[11px] text-zinc-500 mt-0.5">
                  {lang === "id"
                    ? "Buat grup dulu, lalu seret anggota"
                    : "Create a group first, then drag members in"}
                </p>
              </div>

              <div className="space-y-2">
                  {INITIAL_ROSTER.map((member) => (
                  <div
                    key={member.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData("memberId", member.id);
                      setDraggedMember(member);
                    }}
                    className="p-2.5 rounded-xl bg-white border border-zinc-200/90 hover:border-[#D3652B] flex items-center gap-2.5 cursor-grab active:cursor-grabbing transition"
                  >

                    <GripVertical className="w-3.5 h-3.5 text-zinc-300 shrink-0" />
                    <div
                      className={`w-7 h-7 rounded-full ${member.color} text-white text-[10px] font-bold flex items-center justify-center shrink-0`}
                    >
                      {member.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-zinc-900 truncate">
                        {member.name}
                      </p>
                      <p className="text-[10px] text-zinc-400 truncate">
                        {member.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
                        {/* # RIGHT (3 COLS): EDITABLE GROUPING CANVAS */}
            <div className="lg:col-span-3 rounded-2xl bg-white border border-zinc-200/90 overflow-hidden flex flex-col">
              <div className="px-4 py-2.5 border-b border-zinc-100 bg-zinc-50/60 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-zinc-600">
                  <Move className="w-3.5 h-3.5 text-[#D3652B]" />
                  <span>
                    {lang === "id" ? "Kanvas Grup" : "Squad Canvas"}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowCreateGroup(!showCreateGroup)}
                    className="px-3 py-1 rounded-lg bg-zinc-900 hover:bg-[#D3652B] text-white text-xs font-semibold transition cursor-pointer"
                  >
                    + {lang === "id" ? "Buat Grup" : "Create Group"}
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        setZoom((z) => Math.max(0.7, +(z - 0.1).toFixed(1)))
                      }
                      className="w-7 h-7 rounded-lg border border-zinc-200 bg-white flex items-center justify-center text-zinc-600 cursor-pointer"
                    >
                      <ZoomOut className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-1.5 text-[11px] font-bold text-zinc-600">
                      {Math.round(zoom * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setZoom((z) => Math.min(1.4, +(z + 0.1).toFixed(1)))
                      }
                      className="w-7 h-7 rounded-lg border border-zinc-200 bg-white flex items-center justify-center text-zinc-600 cursor-pointer"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {showCreateGroup && (
                <form
                  onSubmit={handleCreateGroup}
                  className="px-4 py-2.5 bg-orange-50/70 border-b border-orange-200/70 flex flex-col sm:flex-row gap-2"
                >
                  <input
                    type="text"
                    required
                    value={newGroupName}
                    onChange={(e) => setNewGroupName(e.target.value)}
                    placeholder={
                      lang === "id"
                        ? "Nama grup (mis. Tim UI)"
                        : "Group name (e.g. UI Squad)"
                    }
                    className="flex-1 px-3 py-1.5 rounded-lg bg-white border border-zinc-200 text-xs focus:outline-none focus:border-[#D3652B]"
                  />
                  <input
                    type="text"
                    value={newGroupTask}
                    onChange={(e) => setNewGroupTask(e.target.value)}
                    placeholder={lang === "id" ? "Tugas utama..." : "Group task..."}
                    className="flex-1 px-3 py-1.5 rounded-lg bg-white border border-zinc-200 text-xs focus:outline-none focus:border-[#D3652B]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-lg bg-[#D3652B] text-white text-xs font-bold cursor-pointer"
                  >
                    {lang === "id" ? "Tambah" : "Add"}
                  </button>
                </form>
              )}
                                          {/* # ROAMABLE CANVAS WITH MOVABLE & EDITABLE GROUP CARDS */}
              <div
                onMouseDown={(e) => {
                  setIsPanning(true);
                  panStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
                }}
                onMouseMove={(e) => {
                  if (draggingGroupId) {
                    const newX = (e.clientX - pan.x) / zoom - groupDragOffset.current.x;
                    const newY = (e.clientY - pan.y) / zoom - groupDragOffset.current.y;
                    setCanvasGroups((prev) =>
                      prev.map((g) =>
                        g.id === draggingGroupId
                          ? { ...g, x: Math.max(0, newX), y: Math.max(0, newY) }
                          : g
                      )
                    );
                    return;
                  }
                  if (!isPanning) return;
                  setPan({
                    x: e.clientX - panStart.current.x,
                    y: e.clientY - panStart.current.y,
                  });
                }}
                onMouseUp={() => {
                  setIsPanning(false);
                  setDraggingGroupId(null);
                }}
                onMouseLeave={() => {
                  setIsPanning(false);
                  setDraggingGroupId(null);
                }}
                className={`relative h-[390px] overflow-hidden bg-[radial-gradient(#e4e4e7_1px,transparent_1px)] [background-size:18px_18px] ${
                  isPanning || draggingGroupId ? "cursor-grabbing" : "cursor-grab"
                }`}
              >
                <div
                  style={{
                    transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                    transformOrigin: "0 0",
                  }}
                  className="relative w-[720px] h-[420px]"
                >
                  {canvasGroups.map((group) => {
                    const isEditing = editingGroupId === group.id;
                    return (
                                            <div
                        key={group.id}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => handleDropOnGroup(e, group.id)}
                        onMouseDown={(e) => {
                          if ((e.target as HTMLElement).closest("button, input")) return;
                          e.stopPropagation();
                          setDraggingGroupId(group.id);
                          groupDragOffset.current = {
                            x: (e.clientX - pan.x) / zoom - group.x,
                            y: (e.clientY - pan.y) / zoom - group.y,
                          };
                        }}
                        style={{ left: group.x, top: group.y }}
                        className="absolute w-64 p-3.5 rounded-2xl bg-white border border-zinc-200 hover:border-[#D3652B] shadow-sm transition-colors space-y-2.5 cursor-move"
                      >
                        <div className="flex items-start justify-between gap-2">
                          {isEditing ? (
                            <input
                              type="text"
                              value={group.group}
                              onChange={(e) =>
                                handleUpdateGroupField(group.id, "group", e.target.value)
                              }
                              className="w-full px-2 py-0.5 rounded bg-zinc-50 border border-zinc-300 text-xs font-bold text-zinc-900"
                            />
                          ) : (
                            <span className="text-xs font-bold text-zinc-900 truncate">
                              {group.group}
                            </span>
                          )}

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                setEditingGroupId(isEditing ? null : group.id)
                              }
                              title="Edit group"
                              className="p-1 rounded hover:bg-zinc-100 text-zinc-400 hover:text-zinc-800 cursor-pointer"
                            >
                              <Pencil className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteGroup(group.id)}
                              title="Remove group"
                              className="p-1 rounded hover:bg-rose-50 text-zinc-400 hover:text-rose-600 cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                        {isEditing ? (
                          <div className="space-y-1.5">
                            <input
                              type="text"
                              value={group.task}
                              onChange={(e) =>
                                handleUpdateGroupField(group.id, "task", e.target.value)
                              }
                              className="w-full px-2 py-0.5 rounded bg-zinc-50 border border-zinc-300 text-[11px] text-zinc-700"
                            />
                            <div className="flex items-center gap-2">
                              <input
                                type="range"
                                min={0}
                                max={100}
                                value={group.progress}
                                onChange={(e) =>
                                  handleUpdateGroupField(
                                    group.id,
                                    "progress",
                                    Number(e.target.value)
                                  )
                                }
                                className="flex-1 accent-[#D3652B]"
                              />
                              <span className="text-[11px] font-bold text-[#D3652B]">
                                {group.progress}%
                              </span>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="flex items-center justify-between text-[11px] text-zinc-500">
                              <span className="truncate">{group.task}</span>
                              <span className="font-bold text-[#D3652B] ml-2">
                                {group.progress}%
                              </span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-zinc-100 overflow-hidden">
                              <div
                                style={{ width: `${group.progress}%` }}
                                className="h-full bg-[#D3652B]"
                              />
                            </div>
                          </>
                        )}

                        <div className="pt-1 border-t border-zinc-100 space-y-1.5">
                          {group.members.length === 0 ? (
                            <p className="text-[10px] text-zinc-400 italic">
                              {lang === "id"
                                ? "Seret anggota ke kotak ini..."
                                : "Drop members here..."}
                            </p>
                          ) : (
                            <div className="flex flex-wrap gap-1">
                              {group.members.map((m) => (
                                <span
                                  key={m.id}
                                  className="inline-flex items-center gap-1 pl-1 pr-1.5 py-0.5 rounded-full bg-zinc-100 text-[10px] font-semibold text-zinc-700"
                                >
                                  <span
                                    className={`w-4 h-4 rounded-full ${m.color} text-white text-[8px] font-bold flex items-center justify-center`}
                                  >
                                    {m.initials}
                                  </span>
                                  <span className="max-w-[75px] truncate">
                                    {m.name.split(" ")}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleRemoveMemberFromGroup(group.id, m.id)
                                    }
                                    className="text-zinc-400 hover:text-rose-600 ml-0.5 cursor-pointer"
                                  >
                                    ×
                                  </button>
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          {/* # BELOW CANVAS: MILESTONE TIMELINE */}
          <div className="p-5 rounded-2xl bg-white border border-zinc-200/90 space-y-3.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              {lang === "id" ? "Linimasa Milestone" : "Milestone Timeline"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { title: "Kickoff & Scope", date: "Nov 20", done: true },
                { title: "Design & Prototype", date: "Nov 27", done: true },
                { title: "Core Build & QA", date: "Dec 05", done: false },
                { title: "Final Handover", date: "Dec 12", done: false },
              ].map((m, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/70 flex items-start gap-2.5"
                >
                  {m.done ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <Clock className="w-4 h-4 text-zinc-300 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="text-xs font-semibold text-zinc-900">
                      {m.title}
                    </p>
                    <p className="text-[11px] text-zinc-400 mt-0.5">{m.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {/* # TAB 2: MESSAGE (AVATARS + GROUP CHANNELS + PEOPLE IN CHAT ROSTER) */}
      {activeTab === "message" && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[480px]">
          {/* # LEFT (3 COLS): GROUP CHANNELS + AVATAR CHAT FEED */}
          <div className="lg:col-span-3 rounded-2xl bg-white border border-zinc-200/90 overflow-hidden flex flex-col">
            <div className="px-4 py-2.5 border-b border-zinc-100 bg-zinc-50/70 flex flex-wrap gap-1.5 shrink-0">
              {["All Team", "Core Squad", "Design & Brand", "Motion & QA"].map(
                (ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setActiveChannel(ch)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      activeChannel === ch
                        ? "bg-zinc-900 text-white"
                        : "bg-white border border-zinc-200 text-zinc-600 hover:border-zinc-300"
                    }`}
                  >
                    #{ch}
                  </button>
                )
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {visibleMessages.map((msg) => {
                const isMe = msg.sender.includes("You");
                return (
                  <div
                    key={msg.id}
                    className={`flex items-end gap-2.5 max-w-lg ${
                      isMe ? "ml-auto flex-row-reverse" : ""
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full ${msg.color} text-white text-[10px] font-bold flex items-center justify-center shrink-0`}
                    >
                      {msg.initials}
                    </div>

                    <div
                      className={`flex flex-col ${
                        isMe ? "items-end" : "items-start"
                      }`}
                    >
                      <span className="text-[11px] font-medium text-zinc-400 mb-1 px-1">
                        {msg.sender} · {msg.time}
                      </span>
                      <div
                        className={`px-4 py-2.5 rounded-2xl text-xs leading-relaxed ${
                          isMe
                            ? "bg-[#D3652B] text-white rounded-br-sm"
                            : "bg-zinc-100 text-zinc-800 rounded-bl-sm"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <form
              onSubmit={handleSendMessage}
              className="p-3 border-t border-zinc-200/80 bg-zinc-50/60 flex gap-2 shrink-0"
            >
              <input
                type="text"
                value={chatText}
                onChange={(e) => setChatText(e.target.value)}
                placeholder={
                  lang === "id"
                    ? `Kirim pesan ke #${activeChannel}...`
                    : `Message #${activeChannel}...`
                }
                className="flex-1 px-4 py-2 rounded-xl bg-white border border-zinc-200 text-xs focus:outline-none focus:border-[#D3652B]"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-[#D3652B] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{lang === "id" ? "Kirim" : "Send"}</span>
              </button>
            </form>
          </div>

          {/* # RIGHT (1 COL): LIST OF PEOPLE IN THE CHAT / GROUP */}
          <div className="rounded-2xl bg-zinc-50/80 border border-zinc-200/90 p-4 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200/70 shrink-0">
              <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-900">
                <Users className="w-3.5 h-3.5 text-[#D3652B]" />
                <span>{lang === "id" ? "Anggota Chat" : "In This Chat"}</span>
              </div>
              <span className="text-[11px] font-semibold text-zinc-400">
                {members.length}
              </span>
            </div>

            <div className="mt-3 space-y-2.5 overflow-y-auto flex-1">
              {members.map((m) => (
                <div key={m.id} className="flex items-center gap-2.5">
                  <div className="relative shrink-0">
                    <div
                      className={`w-8 h-8 rounded-full ${m.color} text-white text-[10px] font-bold flex items-center justify-center`}
                    >
                      {m.initials}
                    </div>
                    <span className="w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white absolute bottom-0 right-0" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-zinc-900 truncate">
                      {m.name}
                    </p>
                    <p className="text-[10px] text-zinc-400 truncate">
                      {m.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {/* # TAB 3: POST (WHAT HAVE YOU DONE + PROOF LINK & SCREENSHOT) */}
      {activeTab === "post" && (
        <div className="space-y-5">
          <form
            onSubmit={handleAddProofPost}
            className="p-5 rounded-2xl bg-white border border-zinc-200/90 space-y-3.5"
          >
            <h2 className="text-sm font-bold text-zinc-900">
              {lang === "id"
                ? "Kirim Laporan & Bukti Pengerjaan"
                : "Post What You've Done & Proof"}
            </h2>

            <textarea
              rows={3}
              required
              value={doneSummary}
              onChange={(e) => setDoneSummary(e.target.value)}
              placeholder={
                lang === "id"
                  ? "Jelaskan apa saja yang sudah selesai dikerjakan..."
                  : "Describe what you have completed for this milestone..."
              }
              className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-900 focus:bg-white focus:outline-none focus:border-[#D3652B] resize-none"
            />

            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Link2 className="w-3.5 h-3.5 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="url"
                  value={proofLink}
                  onChange={(e) => setProofLink(e.target.value)}
                  placeholder="Proof URL (Figma, GitHub, Staging link...)"
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs focus:bg-white focus:outline-none focus:border-[#D3652B]"
                />
              </div>

              <label className="px-3.5 py-2 rounded-xl border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 text-xs font-semibold text-zinc-700 inline-flex items-center gap-1.5 cursor-pointer shrink-0">
                <ImageIcon className="w-3.5 h-3.5 text-[#D3652B]" />
                <span>
                  {proofImage
                    ? lang === "id"
                      ? "Bukti Terlampir ✓"
                      : "Proof Attached ✓"
                    : lang === "id"
                    ? "Unggah Bukti"
                    : "Attach Proof"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleProofImageUpload}
                  className="hidden"
                />
              </label>

              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-zinc-900 hover:bg-[#D3652B] text-white text-xs font-semibold transition cursor-pointer shrink-0"
              >
                {lang === "id" ? "Posting Bukti" : "Submit Proof"}
              </button>
            </div>
          </form>

          {/* # PROOF FEED */}
          <div className="space-y-3">
            {proofPosts.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-white border border-zinc-200/90 space-y-2.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-zinc-900">{item.author}</span>
                    <span className="px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-600 text-[10px] font-semibold">
                      {item.role}
                    </span>
                  </div>
                  <span className="text-zinc-400">{item.time}</span>
                </div>

                <p className="text-xs text-zinc-700 leading-relaxed">
                  {item.summary}
                </p>

                {item.proofLink && (
                  <a
                    href={item.proofLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-orange-50 text-[#D3652B] text-[11px] font-semibold hover:underline"
                  >
                    <Link2 className="w-3 h-3" />
                    <span>{item.proofLink}</span>
                  </a>
                )}

                {item.proofImage && (
                  <img
                    src={item.proofImage}
                    alt="Work proof"
                    className="max-h-56 rounded-xl border border-zinc-200 object-cover"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* # TAB 4: SETTINGS (INVITE & CHANGE ROLES OF ANYONE IN THE PROJECT) */}
      {activeTab === "settings" && (
        <div className="space-y-5">
          {/* # INVITE MEMBER FORM */}
          <form
            onSubmit={handleInviteMember}
            className="p-5 rounded-2xl bg-white border border-zinc-200/90 space-y-3"
          >
            <h2 className="text-sm font-bold text-zinc-900">
              {lang === "id"
                ? "Undang Anggota ke Proyek"
                : "Invite People to Project"}
            </h2>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                required
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder={
                  lang === "id"
                    ? "Username atau email kreator..."
                    : "Creator username or email..."
                }
                className="flex-1 px-4 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs focus:bg-white focus:outline-none focus:border-[#D3652B]"
              />

              <select
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value)}
                className="px-3.5 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs font-semibold text-zinc-700 focus:outline-none focus:border-[#D3652B]"
              >
                <option value="Contributor">Contributor</option>
                <option value="Project Lead">Project Lead</option>
                <option value="UI/UX Designer">UI/UX Designer</option>
                <option value="Frontend Dev">Frontend Dev</option>
                <option value="Reviewer">Reviewer</option>
              </select>

              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-zinc-900 hover:bg-[#D3652B] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition cursor-pointer shrink-0"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>{lang === "id" ? "Undang" : "Invite"}</span>
              </button>
            </div>
          </form>

          {/* # CHANGE ROLES OF ANYONE IN THE PROJECT */}
          <div className="rounded-2xl bg-white border border-zinc-200/90 overflow-hidden">
            <div className="px-5 py-3 border-b border-zinc-100 bg-zinc-50/70">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                {lang === "id"
                  ? "Anggota & Pengaturan Peran"
                  : "Project Members & Roles"}
              </h3>
            </div>

            <div className="divide-y divide-zinc-100">
              {members.map((member) => (
                <div
                  key={member.id}
                  className="px-5 py-3.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-8 h-8 rounded-full ${member.color} text-white text-[10px] font-bold flex items-center justify-center shrink-0`}
                    >
                      {member.initials}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-zinc-900">
                        {member.name}
                      </p>
                      <p className="text-[11px] text-zinc-400">{member.handle}</p>
                    </div>
                  </div>

                  <select
                    value={member.role}
                    onChange={(e) => handleRoleChange(member.id, e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-zinc-50 border border-zinc-200 text-xs font-semibold text-zinc-700 focus:outline-none focus:border-[#D3652B] cursor-pointer"
                  >
                    <option value="Project Lead">Project Lead</option>
                    <option value="Frontend Dev">Frontend Dev</option>
                    <option value="UI/UX Designer">UI/UX Designer</option>
                    <option value="Contributor">Contributor</option>
                    <option value="Client / Hirer">Client / Hirer</option>
                    <option value="Viewer">Viewer</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
