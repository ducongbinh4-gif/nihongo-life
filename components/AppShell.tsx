"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  GraduationCap,
  Home,
  Kanban,
  Layers,
  Menu,
  Mic,
  NotebookText,
  Settings,
  Trophy,
  X,
} from "lucide-react";

import { useEffect, useState } from "react";
import LogoutButton from "./logoutbutton";
import ProtectedRoute from "./ProtectedRoute";
import UserProfileCard from "./UserProfileCard";
import { supabase } from "@/lib/supabase";
import { ADMIN_EMAIL } from "@/lib/admin";

const baseLinks = [
  { href: "/dashboard", label: "Bảng học tập", icon: Home },
  { href: "/courses", label: "Khóa học", icon: GraduationCap },
  { href: "/lessons", label: "Bài giảng", icon: Kanban },
  { href: "/vocabulary", label: "Từ vựng", icon: BookOpen },
  { href: "/flashcards", label: "Flashcard", icon: Layers },
  { href: "/kanji", label: "Kanji", icon: NotebookText },
  { href: "/quiz", label: "Luyện tập", icon: Trophy },
  { href: "/voice", label: "Luyện phát âm", icon: Mic },
  { href: "/settings", label: "Cài đặt", icon: Settings },
];

const adminLinks = [
  { href: "/admin/vocabulary", label: "Quản lý từ vựng", icon: Settings },
  { href: "/admin/lessons", label: "Quản lý bài giảng", icon: Settings },
  { href: "/admin/kanji", label: "Quản lý Kanji", icon: Settings },
  { href: "/admin/quiz", label: "Quản lý luyện tập", icon: Settings },
];

const mobileBottomLinks = [
  { href: "/dashboard", label: "Học", icon: Home },
  { href: "/vocabulary", label: "Từ vựng", icon: BookOpen },
  { href: "/flashcards", label: "Ôn tập", icon: Layers },
  { href: "/quiz", label: "Luyện tập", icon: Trophy },
];

export default function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isAdmin, setIsAdmin] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    async function checkAdmin() {
      if (!supabase) return;

      const { data } = await supabase.auth.getUser();

      if (data.user?.email === ADMIN_EMAIL) {
        setIsAdmin(true);
      }
    }

    checkAdmin();
  }, []);

  const links = isAdmin ? [...baseLinks, ...adminLinks] : baseLinks;

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(href + "/");
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-transparent">
        <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-white/10 bg-[#0b1120]/90 px-4 backdrop-blur-xl lg:h-20 lg:px-6">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-brand-blue to-brand-navy font-black text-white shadow-soft lg:h-12 lg:w-12">
              日
            </div>

            <div>
              <h1 className="text-lg font-black text-sky-300 lg:text-xl">
                Nihongo Life
              </h1>

              <p className="hidden text-xs text-slate-400 sm:block">
                Học tiếng Nhật thực chiến
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-2 lg:flex">
            <Link href="/" className="btn-secondary">
              Trang giới thiệu
            </Link>

            <LogoutButton />
          </div>

          <button
            onClick={() => setMenuOpen(true)}
            className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/5 text-sky-200 lg:hidden"
          >
            <Menu size={22} />
          </button>
        </header>

        {menuOpen && (
          <div className="fixed inset-0 z-[60] bg-black/60 lg:hidden">
            <div className="h-full w-[86%] max-w-sm overflow-y-auto border-r border-white/10 bg-[#0f172a] p-5 shadow-soft">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-blue to-brand-navy font-black text-white">
                    日
                  </div>

                  <div>
                    <h2 className="font-black text-sky-300">
                      Nihongo Life
                    </h2>
                    <p className="text-xs text-slate-400">
                      Khu học tập của bạn
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setMenuOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-2xl bg-white/5 text-sky-200"
                >
                  <X size={20} />
                </button>
              </div>

              <UserProfileCard />

              <nav className="space-y-2 pb-6">
                {links.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center gap-3 rounded-2xl px-4 py-3 font-extrabold transition ${
                        active
                          ? "bg-white/10 text-white"
                          : "text-slate-300 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <Icon size={18} />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="border-t border-white/10 pt-4">
                <LogoutButton />
              </div>
            </div>
          </div>
        )}

        <div className="grid min-h-[calc(100vh-64px)] grid-cols-1 lg:min-h-[calc(100vh-80px)] lg:grid-cols-[280px_1fr]">
          <aside className="hidden border-r border-white/10 bg-[#0f172a]/90 p-5 backdrop-blur-xl lg:block">
            <UserProfileCard />

            <nav className="space-y-2">
              {links.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-3 font-extrabold transition ${
                      active
                        ? "bg-white/10 text-white"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon size={18} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </aside>

          <main className="px-4 pb-28 pt-5 sm:px-6 lg:p-8">
            {children}
          </main>
        </div>

        <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#0b1120]/95 px-2 py-2 backdrop-blur-xl lg:hidden">
          <div className="grid grid-cols-4 gap-1">
            {mobileBottomLinks.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex flex-col items-center justify-center rounded-2xl px-2 py-2 text-xs font-black ${
                    active
                      ? "bg-white/10 text-sky-300"
                      : "text-slate-400"
                  }`}
                >
                  <Icon size={20} />
                  <span className="mt-1">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </ProtectedRoute>
  );
}