"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUp, Phone, CalendarHeart } from "lucide-react";
import { telHref } from "@/config/site";
import { cn } from "@/lib/utils";

/** Mobile click-to-call bar + floating scroll-to-top button. */
export function FloatingActions({ phone }: { phone: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
        aria-label="Back to top"
        className={cn(
          "fixed bottom-24 right-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-forest text-white shadow-lift transition-all duration-500 hover:bg-forest-deep md:bottom-8 md:right-8",
          show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
        )}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-beige bg-cream/95 p-3 backdrop-blur md:hidden">
        <a href={telHref(phone)} className="btn-outline !min-h-[46px] !px-3 text-sm"><Phone className="h-4 w-4" /> Call Now</a>
        <Link href="/get-a-quote?package=free-consultation" className="btn-primary !min-h-[46px] !px-3 text-sm"><CalendarHeart className="h-4 w-4" /> Free Consult</Link>
      </div>
    </>
  );
}
