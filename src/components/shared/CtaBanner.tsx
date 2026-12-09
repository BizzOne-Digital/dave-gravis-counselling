import Image from "next/image";
import Link from "next/link";
import { Phone, CalendarHeart } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { telHref } from "@/config/site";

export function CtaBanner({ title, text, image, phone }: { title: string; text: string; image: string; phone: string }) {
  return (
    <section className="relative isolate overflow-hidden py-24 sm:py-32">
      <Image src={image} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-forest-deep/95 via-forest/85 to-forest/60" />
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="h-section text-white">{title}</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85">{text}</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/get-a-quote?package=free-consultation" className="btn-primary"><CalendarHeart className="h-5 w-5" aria-hidden /> Book a Free Consultation</Link>
            <a href={telHref(phone)} className="btn-ghost-light"><Phone className="h-5 w-5" aria-hidden /> Call or Text {phone}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
