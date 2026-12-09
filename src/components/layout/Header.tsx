"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, Menu, X, CalendarHeart, ChevronDown } from "lucide-react";
import { NAV, telHref } from "@/config/site";
import { Brand } from "@/components/shared/BrandMark";
import { cn } from "@/lib/utils";

export function Header({ name, subtitle, tagline, phone, mark }: { name: string; subtitle: string; tagline: string; phone: string; mark?: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header className="sticky top-0 z-50">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      {/* Top bar — collapses on scroll */}
      <div className={cn("border-b border-beige/70 bg-cream/95 backdrop-blur transition-all duration-500", scrolled ? "py-2" : "py-3 lg:py-4")}>
        <div className="container-x flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Brand name={name} subtitle={subtitle} mark={mark} />
            <span className={cn("hidden h-10 w-px bg-forest/15 xl:block", scrolled && "xl:hidden")} />
            <p className={cn("hidden max-w-[340px] text-sm leading-snug text-ink/75 xl:block", scrolled && "xl:hidden")}>
              {tagline} — 100% Online Across Canada
            </p>
          </div>
          <div className="flex items-center gap-3 lg:gap-5">
            <a href={telHref(phone)} className="hidden items-center gap-2 font-semibold text-forest transition hover:text-terra md:flex">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-sage-light"><Phone className="h-4 w-4" aria-hidden /></span>
              {phone}
            </a>
            <Link href="/get-a-quote?package=free-consultation" className="btn-primary hidden !min-h-[44px] !px-5 sm:inline-flex">
              <CalendarHeart className="h-4 w-4" aria-hidden /> Book a Free Consultation
            </Link>
            <a href={telHref(phone)} className="grid h-11 w-11 place-items-center rounded-full bg-sage-light text-forest md:hidden" aria-label={`Call ${phone}`}>
              <Phone className="h-5 w-5" aria-hidden />
            </a>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full bg-forest text-white lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav aria-label="Main" className="hidden bg-forest lg:block">
        <ul className="container-x flex h-12 items-center justify-center gap-9 xl:gap-11">
          {NAV.map((n) => (
            <li key={n.href} className={cn(n.children && "group relative")}>
              <Link
                href={n.href}
                aria-current={active(n.href) ? "page" : undefined}
                aria-haspopup={n.children ? "true" : undefined}
                className={cn("link-underline inline-flex items-center gap-1 text-[15px] font-medium transition-colors", active(n.href) ? "text-gold" : "text-white/90 hover:text-white")}
              >
                {n.label}
                {n.children && <ChevronDown className="h-4 w-4 transition-transform duration-300 group-focus-within:rotate-180 group-hover:rotate-180" aria-hidden />}
              </Link>
              {n.children && (
                <div className="invisible absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-3 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="overflow-hidden rounded-2xl border border-beige bg-cream p-2 shadow-lift">
                    {n.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block rounded-xl px-4 py-3 text-sm font-semibold text-forest transition hover:bg-sage-light focus-visible:bg-sage-light">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-forest-deep/50 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile"
              className="fixed inset-y-0 right-0 z-50 flex w-[86%] max-w-sm flex-col overflow-y-auto bg-forest p-6 text-white shadow-2xl lg:hidden"
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 260 }}
            >
              <div className="flex justify-end">
                <button className="grid h-11 w-11 place-items-center rounded-full bg-white/10" onClick={() => setOpen(false)} aria-label="Close menu">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ul className="mt-4 space-y-0.5">
                {NAV.map((n, i) => (
                  <motion.li key={n.href} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.1 }}>
                    <Link
                      href={n.href}
                      aria-current={active(n.href) ? "page" : undefined}
                      className={cn("block rounded-xl px-4 py-3 font-serif text-2xl", active(n.href) ? "bg-white/10 text-gold" : "hover:bg-white/5")}
                    >
                      {n.label}
                    </Link>
                    {n.children && (
                      <ul className="mb-2 ml-4 border-l border-white/15 pl-3">
                        {n.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/5 hover:text-white">{c.label}</Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto space-y-3 pt-6">
                <Link href="/get-a-quote?package=free-consultation" className="btn-primary w-full">Book a Free Consultation</Link>
                <a href={telHref(phone)} className="btn-ghost-light w-full"><Phone className="h-4 w-4" /> Call or Text {phone}</a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
