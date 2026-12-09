"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import {
  BookOpen,
  BrainCircuit,
  Crown,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  Shield,
  X,
} from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/courses", label: "Khóa học", icon: BookOpen },
  { href: "/vocabulary", label: "Từ vựng", icon: GraduationCap },
  { href: "/grammar/practice", label: "Bài tập NP", icon: GraduationCap },
  { href: "/kanji", label: "Kanji", icon: GraduationCap },
  { href: "/flashcard", label: "Flashcard", icon: BrainCircuit },
  { href: "/jlpt/N5", label: "Đề JLPT", icon: GraduationCap },
];

export function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isPro = session?.user?.plan === "PRO";

  return (
    <header className="sticky top-0 z-40 border-b border-[#e6dfd5] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#c83e37] text-lg font-bold text-white shadow-xs">
            日
          </span>
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight text-[#1c1917]">
              NihonGo
            </span>
            <span className="block text-[11px] text-[#6b645c]">
              JLPT N5 → N1
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-2.5 py-2 text-sm font-medium transition",
                  active
                    ? "bg-[#c83e37]/10 text-[#c83e37]"
                    : "text-[#4b453f] hover:bg-[#f1ede6] hover:text-[#1c1917]",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/search"
            className={cn(
              "rounded-lg p-2 text-[#4b453f] hover:bg-[#f1ede6]",
              pathname === "/search" && "bg-[#c83e37]/10 text-[#c83e37]",
            )}
            aria-label="Tìm kiếm"
          >
            <Search className="h-4 w-4" />
          </Link>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/pricing">
            {isPro ? (
              <Badge className="gap-1 bg-amber-100 text-amber-800 border border-amber-300 px-2.5 py-1">
                <Crown className="h-3.5 w-3.5 text-amber-600" />
                PRO
              </Badge>
            ) : (
              <Button
                size="sm"
                className="bg-amber-500 text-white hover:bg-amber-600"
              >
                <Crown className="h-3.5 w-3.5" />
                Nâng cấp Pro
              </Button>
            )}
          </Link>

          {session?.user ? (
            <>
              <Link href="/dashboard">
                <Button variant="outline" size="sm">
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Button>
              </Link>
              {session.user.role === "ADMIN" && (
                <Link href="/admin/lessons">
                  <Button variant="secondary" size="sm">
                    <Shield className="h-4 w-4" />
                    Admin
                  </Button>
                </Link>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => signOut({ callbackUrl: "/" })}
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Đăng nhập
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm">Bắt đầu học</Button>
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-[#1c1917] lg:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#e6dfd5] bg-white px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#1c1917] hover:bg-[#f1ede6]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/pricing"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-amber-700 hover:bg-amber-50"
            >
              <Crown className="h-4 w-4" />
              {isPro ? "Gói Pro (Đang kích hoạt)" : "Nâng cấp Pro"}
            </Link>
            <div className="mt-2 flex flex-col gap-2 border-t border-[#e6dfd5] pt-3">
              {session?.user ? (
                <>
                  <Link href="/dashboard" onClick={() => setMobileOpen(false)}>
                    <Button variant="outline" className="w-full">
                      Dashboard
                    </Button>
                  </Link>
                  {session.user.role === "ADMIN" && (
                    <Link
                      href="/admin/lessons"
                      onClick={() => setMobileOpen(false)}
                    >
                      <Button variant="secondary" className="w-full">
                        Admin Portal
                      </Button>
                    </Link>
                  )}
                  <Button
                    variant="ghost"
                    onClick={() => signOut({ callbackUrl: "/" })}
                  >
                    Đăng xuất
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/login" onClick={() => setMobileOpen(false)}>
                    <Button variant="outline" className="w-full">
                      Đăng nhập
                    </Button>
                  </Link>
                  <Link href="/register" onClick={() => setMobileOpen(false)}>
                    <Button className="w-full">Đăng ký miễn phí</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
