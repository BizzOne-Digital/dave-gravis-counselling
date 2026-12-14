import Link from "next/link";
import { Phone, CalendarHeart } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { JsonLd } from "@/components/shared/JsonLd";
import { Reveal } from "@/components/animations/Reveal";
import { getFaqs, getPage, getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { resolveImage } from "@/lib/utils";
import { IMG } from "@/config/defaults";
import { telHref } from "@/config/site";

export const revalidate = 3600;

export async function generateMetadata() {
  const s = await getSettings();
  return pageMeta({
    s,
    path: "/faq",
    title: "FAQ — Online Spiritual Counselling & Co-Coaching",
    description: "Answers about online Zoom sessions, coaching vs psychotherapy, our non-denominational approach, pricing in CAD, and how to book a free consultation.",
  });
}

export default async function FaqPage() {
  const [s, d, faqs] = await Promise.all([getSettings(), getPage("faq"), getFaqs()]);
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
  return (
    <>
      <JsonLd data={ld} />
      <PageHero eyebrow={d.heroEyebrow as string} title={d.heroTitle as string} text={d.heroText as string} image={resolveImage(d.heroImage as string, IMG.faqDove)} hideImageOnMobile />
      <section className="section pt-12">
        <div className="container-x mx-auto max-w-4xl">
          <Reveal><FaqAccordion faqs={faqs} /></Reveal>
          <Reveal className="mt-12 rounded-[28px] bg-sage-light p-8 text-center">
            <h2 className="text-2xl font-semibold">Still have a question?</h2>
            <p className="mt-2 text-ink/75">Call or text us, or book your free 15-minute consultation.</p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/get-a-quote?package=free-consultation" className="btn-primary"><CalendarHeart className="h-5 w-5" aria-hidden />Book a Free Consultation</Link>
              <a href={telHref(s.phone)} className="btn-outline"><Phone className="h-4 w-4" aria-hidden />{s.phone}</a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
