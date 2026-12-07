"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { LayoutDashboard, FileText, Sparkles, Package, Users, HelpCircle, Inbox, Image as ImageIcon, Settings, LogOut, Menu, X, ExternalLink } from "lucide-react";
import { HeartsMark } from "@/components/shared/BrandMark";
import { Toaster } from "./Toast";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Dashboard", I: LayoutDashboard },
  { href: "/admin/inquiries", label: "Inquiries", I: Inbox },
  { href: "/admin/pages", label: "Page Content", I: FileText },
  { href: "/admin/services", label: "Services", I: Sparkles },
  { href: "/admin/packages", label: "Packages", I: Package },
  { href: "/admin/coaches", label: "Coaches", I: Users },
  { href: "/admin/faqs", label: "FAQs", I: HelpCircle },
  { href: "/admin/media", label: "Media", I: ImageIcon },
  { href: "/admin/settings", label: "Settings", I: Settings },
];

export function AdminShell({ email, children }: { email: string; children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  };
  const nav = (
    <nav aria-label="Admin" className="flex h-full flex-col">
      <div className="flex items-center gap-2 px-5 py-6">
        <HeartsMark className="h-8 w-10 text-sage" />
        <div className="leading-tight"><p className="font-serif text-lg text-white">Dave Gravis</p><p className="text-xs text-white/60">Admin Dashboard</p></div>
      </div>
      <ul className="flex-1 space-y-1 px-3">
        {NAV.map(({ href, label, I }) => {
          const active = href === "/admin" ? path === href : path.startsWith(href);
          return (
            <li key={href}>
              <Link href={href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined} className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition", active ? "bg-white/10 text-gold" : "text-white/80 hover:bg-white/5 hover:text-white")}>
                <I className="h-4 w-4" />{label}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="space-y-1 border-t border-white/10 p-3">
        <a href="/" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/80 hover:bg-white/5"><ExternalLink className="h-4 w-4" />View website</a>
        <button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/80 hover:bg-white/5"><LogOut className="h-4 w-4" />Log out</button>
        <p className="truncate px-3 pt-2 text-xs text-white/50">{email}</p>
      </div>
    </nav>
  );
  return (
    <div className="min-h-screen bg-[#F4F2EC] font-sans">
      <aside className="fixed inset-y-0 left-0 hidden w-64 bg-forest-deep lg:block">{nav}</aside>
      <div className="sticky top-0 z-30 flex items-center justify-between bg-forest-deep px-4 py-3 lg:hidden">
        <span className="font-serif text-white">Dave Gravis Admin</span>
        <button onClick={() => setOpen(true)} aria-label="Open admin menu" className="grid h-10 w-10 place-items-center rounded-lg bg-white/10 text-white"><Menu className="h-5 w-5" /></button>
      </div>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-forest-deep">
            <button onClick={() => setOpen(false)} aria-label="Close admin menu" className="absolute right-3 top-5 grid h-9 w-9 place-items-center rounded-lg bg-white/10 text-white"><X className="h-4 w-4" /></button>
            {nav}
          </aside>
        </div>
      )}
      <main className="lg:pl-64"><div className="mx-auto max-w-6xl p-4 sm:p-8">{children}</div></main>
      <Toaster />
    </div>
  );
}

export function AdminHeader({ title, text, children }: { title: string; text?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-forest">{title}</h1>
        {text && <p className="mt-1 text-sm text-ink/70">{text}</p>}
      </div>
      {children}
    </div>
  );
}
