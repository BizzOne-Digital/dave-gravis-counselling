"use client";
import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FaqDTO } from "@/types";

export function FaqAccordion({ faqs }: { faqs: FaqDTO[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  const reduce = useReducedMotion();
  return (
    <div className="divide-y divide-beige overflow-hidden rounded-[28px] border border-beige bg-white shadow-soft">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f._id}>
            <h3 className="font-sans text-base">
              <button
                type="button"
                id={`${id}-b${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-p${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-[17px] font-semibold text-forest transition hover:bg-cream/60 sm:px-8"
              >
                {f.question}
                <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-full border border-forest/15 transition-all duration-300", isOpen && "rotate-45 border-terra bg-terra text-white")}>
                  <Plus className="h-4 w-4" aria-hidden />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-p${i}`}
                  role="region"
                  aria-labelledby={`${id}-b${i}`}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="whitespace-pre-line px-6 pb-6 leading-relaxed text-ink/80 sm:px-8">{f.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
