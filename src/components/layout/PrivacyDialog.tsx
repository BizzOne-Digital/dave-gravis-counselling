"use client";
import { useRef } from "react";
import { X } from "lucide-react";

/** Accessible privacy information modal (native <dialog>: focus trap + Esc). */
export function PrivacyDialog({ text, disclaimer, label = "Privacy information" }: { text: string; disclaimer: string; label?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" onClick={() => ref.current?.showModal()} className="underline-offset-4 hover:text-white hover:underline">
        {label}
      </button>
      <dialog
        ref={ref}
        aria-labelledby="privacy-title"
        className="w-[min(92vw,640px)] rounded-3xl bg-cream p-0 text-ink shadow-2xl backdrop:bg-forest-deep/60 backdrop:backdrop-blur-sm"
        onClick={(e) => e.target === ref.current && ref.current?.close()}
      >
        <div className="max-h-[80vh] overflow-y-auto p-7 sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <h2 id="privacy-title" className="text-2xl font-semibold">Privacy Information</h2>
            <button type="button" onClick={() => ref.current?.close()} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sage-light" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
          </div>
          <p className="mt-4 whitespace-pre-line leading-relaxed text-ink/80">{text}</p>
          <h3 className="mt-6 text-lg font-semibold">Not an emergency service</h3>
          <p className="mt-2 leading-relaxed text-ink/80">{disclaimer}</p>
        </div>
      </dialog>
    </>
  );
}
