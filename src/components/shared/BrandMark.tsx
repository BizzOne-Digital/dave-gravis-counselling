import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function HeartsMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" className={className} aria-hidden="true" fill="none" strokeWidth="3.4" strokeLinejoin="round">
      <path d="M22 44 6 28a10 10 0 0 1 16-12 10 10 0 0 1 16 12Z" stroke="currentColor" />
      <path d="M40 44 24 28a10 10 0 0 1 16-12 10 10 0 0 1 16 12Z" className="stroke-terra" />
    </svg>
  );
}

export function Brand({ name, subtitle, mark, light = false }: { name: string; subtitle: string; mark?: string; light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label={`${name} — home`}>
      {mark ? (
        <Image src={mark} alt="" width={48} height={48} className="h-11 w-11 object-contain" />
      ) : (
        <HeartsMark className={cn("h-10 w-12 shrink-0 transition-transform duration-500 group-hover:scale-105", light ? "text-sage" : "text-forest")} />
      )}
      <span className="leading-tight">
        <span className={cn("block font-serif text-[1.35rem] font-semibold sm:text-2xl", light ? "text-white" : "text-forest")}>{name}</span>
        <span className={cn("block text-[11px] tracking-wide sm:text-xs", light ? "text-sage-light/80" : "text-ink/70")}>{subtitle}</span>
      </span>
    </Link>
  );
}
