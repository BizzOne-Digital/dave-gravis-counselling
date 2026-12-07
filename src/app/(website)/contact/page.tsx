import Link from "next/link";
import { Phone, Mail, MapPin, Video, CalendarHeart, FileText } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { getPage, getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { resolveImage } from "@/lib/utils";
import { IMG } from "@/config/defaults";
import { telHref } from "@/config/site";

export const revalidate = 3600;

export async function generateMetadata() {
  const s = await getSettings();
  return pageMeta({
    s,
    path: "/contact",
    title: "Contact Us — Online Relationship & Spiritual Coaching",
    description: `Call ${s.phone} or send a message to Dave Gravis Counselling & Two of Us Coaching. 100% online sessions via Zoom for individuals and couples across Canada.`,
  });
}

export default async function ContactPage() {
  const [s, d] = await Promise.all([getSettings(), getPage("contact")]);
  return (
    <>
      <PageHero eyebrow={d.heroEyebrow as string} title={d.heroTitle as string} text={d.heroText as string} image={resolveImage(d.heroImage as string, IMG.forestPath)}>
        <a href={telHref(s.phone)} className="btn-primary"><Phone className="h-5 w-5" aria-hidden />Call {s.phone}</a>
        <Link href="/get-a-quote?package=free-consultation" className="btn-outline"><CalendarHeart className="h-4 w-4" aria-hidden />Book a Free Consultation</Link>
      </PageHero>

      <section className="section pt-12">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <Stagger className="space-y-5">
            <StaggerItem>
              <a href={telHref(s.phone)} className="group flex items-center gap-5 rounded-[28px] bg-forest p-7 text-white shadow-lift transition hover:-translate-y-1">
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-terra"><Phone className="h-7 w-7" aria-hidden /></span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-widest text-gold">Preferred — call us</span>
                  <span className="mt-1 block font-serif text-3xl">{s.phone}</span>
                  <span className="text-sm text-white/75">The quickest way to reach us</span>
                </span>
              </a>
            </StaggerItem>
            <StaggerItem>
              <a href={`mailto:${s.email}`} className="card flex items-center gap-5 p-6 transition hover:-translate-y-1 hover:shadow-lift">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-sage-light text-forest"><Mail className="h-6 w-6" aria-hidden /></span>
                <span className="min-w-0"><span className="block text-sm font-semibold text-terra">Email</span><span className="block break-all font-semibold text-forest">{s.email}</span></span>
              </a>
            </StaggerItem>
            <StaggerItem className="card flex items-center gap-5 p-6">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-sage-light text-forest"><MapPin className="h-6 w-6" aria-hidden /></span>
              <span><span className="block text-sm font-semibold text-terra">Service area</span><span className="text-ink/85">{s.serviceArea}</span></span>
            </StaggerItem>
            <StaggerItem className="card flex items-start gap-5 p-6">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-sage-light text-forest"><Video className="h-6 w-6" aria-hidden /></span>
              <span>
                <span className="block text-sm font-semibold text-terra">Private Zoom sessions</span>
                <span className="text-ink/85">Once your session is scheduled, you’ll receive a private Zoom link by email. All you need is a quiet space and a device with an internet connection.</span>
              </span>
            </StaggerItem>
            <StaggerItem className="rounded-[28px] border border-gold/50 bg-beige/60 p-6">
              <FileText className="h-6 w-6 text-terra" aria-hidden />
              <p className="mt-3 font-semibold text-forest">Looking to start coaching?</p>
              <p className="mt-1 text-sm text-ink/75">Use our short request form to tell us what kind of support you’re looking for.</p>
              <Link href="/get-a-quote?package=free-consultation" className="btn-primary mt-5 !min-h-[44px] text-sm">Book a Free Consultation</Link>
            </StaggerItem>
          </Stagger>

          <Reveal dir="right" className="card p-6 sm:p-10">
            <h2 className="text-3xl font-semibold">{d.formTitle as string}</h2>
            <p className="mt-3 text-ink/75">{d.formText as string}</p>
            <div className="mt-8"><ContactForm phone={s.phone} /></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
