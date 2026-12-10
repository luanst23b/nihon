"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, CreditCard, Languages, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const ADMIN_LINKS = [
  { href: "/admin/lessons", label: "Quản lý bài học", icon: BookOpen },
  { href: "/admin/vocabulary", label: "Quản lý từ vựng", icon: Languages },
  { href: "/admin/orders", label: "Đơn hàng Pro", icon: CreditCard },
  { href: "/admin/users", label: "Quản lý học viên", icon: Users },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12">
      <aside className="lg:col-span-3">
        <div className="rounded-2xl border-[1.5px] border-[#b99b63] bg-[#fdf9ee] p-4 shadow-xs">
          <div className="mb-3 text-xs font-extrabold tracking-wider text-[#b33022] uppercase">
            Admin Console
          </div>
          <nav className="space-y-1.5">
            {ADMIN_LINKS.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-bold transition",
                    active
                      ? "bamboo-slat-active text-[#1a0f08]"
                      : "text-[#6b4f39] hover:bg-[#efe3c6]/80 hover:text-[#1a0f08]",
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
      <div className="lg:col-span-9">{children}</div>
    </div>
  );
}
