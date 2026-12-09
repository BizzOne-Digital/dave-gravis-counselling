import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { FOOTER_LINKS, telHref } from "@/config/site";
import { Brand } from "@/components/shared/BrandMark";
import { PrivacyDialog } from "./PrivacyDialog";
import type { SettingsDTO, ServiceDTO } from "@/types";

export function Footer({ s, services }: { s: SettingsDTO; services: ServiceDTO[] }) {
  return (
    <footer className="relative overflow-hidden bg-forest-deep pb-24 text-white/80 md:pb-0">
      <div className="absolute inset-0 grain opacity-60" aria-hidden />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:py-20">
        <div>
          <Brand name={s.businessName} subtitle={s.subtitle} mark={s.brandMark} light />
          <p className="mt-6 max-w-sm leading-relaxed">{s.footerText}</p>
        </div>
        <div>
          <h2 className="font-serif text-lg text-white">Quick Links</h2>
          <ul className="mt-5 space-y-3">
            {FOOTER_LINKS.map((n) => (
              <li key={n.href}><Link href={n.href} className="transition hover:text-gold">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-serif text-lg text-white">Services</h2>
          <ul className="mt-5 space-y-3">
            {services.map((sv) => (
              <li key={sv.slug}><Link href={`/services#${sv.slug}`} className="transition hover:text-gold">{sv.title}</Link></li>
            ))}
            <li><Link href="/pricing" className="transition hover:text-gold">Pricing & Packages</Link></li>
            <li><Link href="/get-a-quote?package=free-consultation" className="transition hover:text-gold">Book a Free Consultation</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-serif text-lg text-white">Get in Touch</h2>
          <ul className="mt-5 space-y-4">
            <li><a href={telHref(s.phone)} className="flex items-center gap-3 font-semibold text-white transition hover:text-gold"><Phone className="h-4 w-4 text-gold" aria-hidden />Phone / Text: {s.phone}</a></li>
            <li><a href={`mailto:${s.email}`} className="flex items-center gap-3 break-all transition hover:text-gold"><Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden />{s.email}</a></li>
            <li className="flex items-start gap-3"><MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden />{s.serviceArea}</li>
          </ul>
        </div>
      </div>
      <div className="container-x relative border-t border-white/10 py-6">
        <p className="text-xs leading-relaxed text-white/60">{s.disclaimer}</p>
        <div className="mt-4 flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {s.businessName}. {s.subtitle}.</p>
          <PrivacyDialog text={s.privacyText} disclaimer={s.disclaimer} />
        </div>
      </div>
    </footer>
  );
}
