import { PhoneCall, MessagesSquare, Video, Sprout } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/animations/Reveal";
import { splitPair } from "@/lib/utils";

const ICONS = [PhoneCall, MessagesSquare, Video, Sprout];

/** Four-step connected timeline. */
export function Process({ steps }: { steps: string[] }) {
  return (
    <Stagger as="ul" className="relative grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      <span aria-hidden className="absolute left-[10%] right-[10%] top-9 hidden h-px bg-[repeating-linear-gradient(90deg,#173F32_0_8px,transparent_8px_16px)] opacity-30 lg:block" />
      {steps.map((s, i) => {
        const [title, text] = splitPair(s);
        const I = ICONS[i % ICONS.length];
        return (
          <StaggerItem as="li" key={s} className="relative text-center">
            <div className="relative mx-auto grid h-[72px] w-[72px] place-items-center rounded-full bg-white text-forest shadow-soft ring-8 ring-sage-light transition duration-500 hover:scale-105">
              <I className="h-8 w-8" aria-hidden strokeWidth={1.5} />
              <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-terra text-xs font-bold text-white">{i + 1}</span>
            </div>
            <h3 className="mt-6 text-xl font-semibold">{title}</h3>
            <p className="mx-auto mt-2 max-w-[260px] leading-relaxed text-ink/75">{text}</p>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
