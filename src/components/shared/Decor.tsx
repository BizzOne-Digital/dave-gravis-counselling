import { cn } from "@/lib/utils";

/** Subtle floating botanical shapes. Purely decorative. */
export function Leafy({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={cn("pointer-events-none absolute animate-drift", className)} fill="none">
      <path d="M60 110C60 70 30 50 12 44c24-6 44 6 48 30 4-34 26-56 52-60-14 20-30 46-52 96Z" fill="currentColor" opacity=".35" />
      <path d="M60 110C58 80 48 62 30 52" stroke="currentColor" strokeWidth="1.5" opacity=".6" />
    </svg>
  );
}

export function Ring({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("pointer-events-none absolute rounded-full border border-gold/40", className)} />;
}

export function SectionHeading({
  eyebrow, title, text, center = false, light = false, as: H = "h2",
}: { eyebrow?: string; title: string; text?: string; center?: boolean; light?: boolean; as?: "h1" | "h2" }) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      {eyebrow && <p className={cn("eyebrow", center && "justify-center", light && "text-gold")}>{eyebrow}</p>}
      <H className={cn("h-section mt-4", light && "text-white")}>{title}</H>
      {text && <p className={cn("lead mt-5", light && "text-white/80")}>{text}</p>}
    </div>
  );
}
