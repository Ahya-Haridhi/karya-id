"use client";

import React, { useState, useEffect } from "react";
import { Image as ImageIcon, Heart, MessageCircle, X, Hash } from "lucide-react";
import { useLanguage } from "../../components/language-context";

const SUGGESTED_TAGS = [
  "#vibe-coding",
  "#desainer",
  "#ui-ux-indonesia",
  "#motion-graphics",
  "#web-development",
  "#3d-artist",
  "#brand-identity",
  "#kreator-nusantara",
  "#video-editor",
  "#product-design",
];

type PostItem = {
  id: number;
  author: string;
  handle: string;
  avatar: string | null;
  time: string;
  text: string;
  tags: string[];
  image: string | null;
  likes: number;
  liked: boolean;
  comments: number;
};

const INITIAL_LAUNCH_POST: PostItem[] = [
  {
    id: 1,
    author: "Karya Official",
    handle: "@karyaid",
    avatar: "/Logo.png",
    time: "Pinned",
    text: "Welcome to Karya.id! Indonesia’s commission-free creative talent network is officially live. Share your craft, connect directly with clients, and keep 100% of your earnings.",
    tags: [""],
    image: "/launch.jpg",
    likes: 0,
    liked: false,
    comments: 0,
  },
];

export default function HomeFeedPage() {
  const { lang } = useLanguage();
  const [user, setUser] = useState({
    name: "Kreator Karya",
    avatar: null as string | null,
    role: "freelancer",
  });
  const [posts, setPosts] = useState<PostItem[]>(INITIAL_LAUNCH_POST);
  const [newPostText, setNewPostText] = useState("");
  const [newPostImage, setNewPostImage] = useState<string | null>(null);
  const [tagQuery, setTagQuery] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("karya_user") || "{}");
      if (saved.name) {
        setUser({
          name: saved.name,
          avatar: saved.avatar || null,
          role: saved.role === "hirer" ? "hirer" : "freelancer",
        });
      }
    } catch {}
  }, []);

  const handleTextChange = (val: string) => {
    setNewPostText(val);
    const match = val.match(/(?:^|\s)(#[a-zA-Z0-9_-]*)$/);
    setTagQuery(match ? match.at(1)!.toLowerCase() : null);
  };

  const handleSelectTag = (tag: string) => {
    const updated = newPostText.replace(/(?:^|\s)(#[a-zA-Z0-9_-]*)$/, (m) =>
      m.startsWith(" ") ? ` ${tag} ` : `${tag} `
    );
    setNewPostText(updated);
    setTagQuery(null);
  };

  const handleImagePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.item(0);
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setNewPostImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handlePublishPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostText.trim() && !newPostImage) return;

    const extractedTags = newPostText.match(/#[a-zA-Z0-9_-]+/g) || [];
    const cleanText = newPostText
      .replace(/#[a-zA-Z0-9_-]+/g, "")
      .replace(/\s{2,}/g, " ")
      .trim();

    const cleanName = user.name.split("@").at(0) || user.name;
    const handle = `@${cleanName.toLowerCase().replace(/\s+/g, "")}`;

    setPosts([
      {
        id: Date.now(),
        author: cleanName,
        handle,
        avatar: user.avatar || "/logo.png",
        time: lang === "id" ? "Baru saja" : "Just now",
        text: cleanText,
        tags: extractedTags,
        image: newPostImage,
        likes: 0,
        liked: false,
        comments: 0,
      },
      ...posts,
    ]);
    setNewPostText("");
    setNewPostImage(null);
    setTagQuery(null);
  };

  const handleToggleLike = (id: number) => {
    setPosts(
      posts.map((p) =>
        p.id === id
          ? {
              ...p,
              liked: !p.liked,
              likes: p.liked ? p.likes - 1 : p.likes + 1,
            }
          : p
      )
    );
  };

  const matchingTags =
    tagQuery !== null
      ? SUGGESTED_TAGS.filter((t) => t.toLowerCase().startsWith(tagQuery))
      : [];
  return (
    <div>
            {/* # LAYERED DEPTH POST COMPOSER */}
      <div className="p-4 sm:p-5 bg-zinc-50/60 border-b border-zinc-200/80">
        <form
          onSubmit={handlePublishPost}
          className="relative p-4 rounded-2xl bg-white border border-zinc-200/90 shadow-sm focus-within:border-[#D3652B]/60 focus-within:ring-4 focus-within:ring-[#D3652B]/10 transition flex gap-3.5"
        >
          <div className="w-10 h-10 rounded-full overflow-hidden bg-[#D3652B] text-white flex items-center justify-center font-bold text-xs shrink-0 ring-2 ring-orange-100 shadow-xs">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            ) : (
              user.name.slice(0, 2).toUpperCase()
            )}
          </div>

          <div className="flex-1 space-y-3 relative">
            {/* # SUNKEN INPUT WELL FOR CLEAR CONTRAST */}
            <div className="rounded-xl bg-zinc-50/90 border border-zinc-200/70 px-3.5 py-2.5 focus-within:bg-white focus-within:border-[#D3652B]/40 transition">
              <textarea
                rows={2}
                value={newPostText}
                onChange={(e) => handleTextChange(e.target.value)}
                placeholder={
                  lang === "id"
                    ? "Lagi ngerjain apa nih? (ketik # untuk tag)"
                    : "What are you working on? (type # to tag)"
                }
                className="w-full text-sm text-zinc-900 placeholder:text-zinc-500 bg-transparent focus:outline-none resize-none leading-relaxed"
              />
            </div>

            {/* # INSTAGRAM-STYLE '#' HASHTAG POPUP */}
            {matchingTags.length > 0 && (
              <div className="absolute left-0 right-0 z-30 bg-white border border-zinc-200 rounded-2xl shadow-xl py-1.5 max-h-48 overflow-y-auto">
                {matchingTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleSelectTag(tag)}
                    className="w-full px-4 py-2 text-left text-xs font-semibold text-zinc-800 hover:bg-orange-50 hover:text-[#D3652B] flex items-center gap-2 transition cursor-pointer"
                  >
                    <span className="w-6 h-6 rounded-full bg-orange-50 text-[#D3652B] flex items-center justify-center">
                      <Hash className="w-3.5 h-3.5" />
                    </span>
                    <span>{tag.replace("#", "")}</span>
                  </button>
                ))}
              </div>
            )}

            {/* # OPTIONAL IMAGE PREVIEW */}
            {newPostImage && (
              <div className="relative rounded-xl overflow-hidden border border-zinc-200 shadow-xs max-h-60">
                <img
                  src={newPostImage}
                  alt="Upload preview"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setNewPostImage(null)}
                  className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/65 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="flex items-center justify-between pt-1">
              <label className="px-3 py-1.5 rounded-full text-xs font-medium text-[#D3652B] bg-orange-50 hover:bg-orange-100 border border-orange-200/60 transition inline-flex items-center gap-1.5 cursor-pointer">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>{lang === "id" ? "Foto" : "Photo"}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImagePick}
                  className="hidden"
                />
              </label>

              <button
                type="submit"
                disabled={!newPostText.trim() && !newPostImage}
                className="px-5 py-1.5 rounded-full bg-[#D3652B] text-white text-xs font-semibold hover:bg-[#B85420] disabled:opacity-40 shadow-sm shadow-[#D3652B]/25 transition cursor-pointer"
              >
                {lang === "id" ? "Posting" : "Post"}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* # EMPTY STATE OR FLAT X-STYLE FEED */}
      {posts.length === 0 ? (
        <div className="py-20 px-6 text-center text-sm text-zinc-400">
          {lang === "id" ? "Belum ada postingan!" : "No posts yet!"}
        </div>
      ) : (
        <div className="divide-y divide-zinc-200/80">
          {posts.map((post) => (
            <article
              key={post.id}
              className="px-5 py-4 flex gap-3.5 hover:bg-zinc-50/60 transition"
            >
              {/* # LEFT CIRCULAR AVATAR */}
              <div className="w-10 h-10 rounded-full overflow-hidden bg-zinc-100 border border-zinc-200/80 text-zinc-800 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                {post.avatar ? (
                  <img
                    src={post.avatar}
                    alt={post.author}
                    className="w-full h-full object-contain p-0.5"
                  />
                ) : (
                  post.author.slice(0, 2).toUpperCase()
                )}
              </div>

              {/* # RIGHT CONTENT COLUMN */}
              <div className="flex-1 min-w-0 space-y-2">
                {/* # INLINE AUTHOR + @HANDLE + TIME */}
                <div className="flex items-center gap-1.5 text-sm leading-none">
                  <span className="font-bold text-zinc-900 truncate">
                    {post.author}
                  </span>
                  <span className="text-zinc-500 text-xs truncate">
                    {post.handle} · {post.time}
                  </span>
                </div>

                {/* # CLEAN MAIN TEXT */}
                {post.text && (
                  <p className="text-sm text-zinc-900 leading-relaxed whitespace-pre-wrap">
                    {post.text}
                  </p>
                )}

                {/* # SEPARATED TAGS ROW BELOW MAIN TEXT */}
                {post.tags && post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {post.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-semibold text-[#D3652B] hover:underline cursor-pointer"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* # ROUNDED POST IMAGE */}
                {post.image && (
                  <div className="pt-1">
                    <div className="rounded-2xl overflow-hidden border border-zinc-200/90 max-h-96 bg-zinc-100">
                      <img
                        src={post.image}
                        alt={post.author}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                )}

                {/* # FLAT ACTION ROW */}
                <div className="flex items-center gap-8 pt-1.5 text-xs text-zinc-500">
                  <button
                    type="button"
                    onClick={() => handleToggleLike(post.id)}
                    className={`flex items-center gap-1.5 cursor-pointer transition ${
                      post.liked
                        ? "text-[#D3652B] font-bold"
                        : "hover:text-[#D3652B]"
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        post.liked ? "fill-[#D3652B]" : ""
                      }`}
                    />
                    <span>{post.likes}</span>
                  </button>
                  <span className="flex items-center gap-1.5 hover:text-zinc-900 cursor-pointer transition">
                    <MessageCircle className="w-4 h-4" />
                    <span>{post.comments}</span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
