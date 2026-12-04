"use client";
import { Loader2, CheckCircle2, AlertCircle, Phone } from "lucide-react";
import { telHref } from "@/config/site";

export function FieldError({ id, msg }: { id: string; msg?: string }) {
  return msg ? <p id={id} className="field-error" role="alert">{msg}</p> : null;
}

export function SubmitButton({ busy, label }: { busy: boolean; label: string }) {
  return (
    <button type="submit" disabled={busy} aria-busy={busy} className="btn-primary w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto">
      {busy ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden />Sending…</> : label}
    </button>
  );
}

export function FormError({ msg, phone }: { msg: string; phone: string }) {
  return (
    <div role="alert" className="flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
      <AlertCircle className="h-5 w-5 shrink-0" aria-hidden />
      <p>{msg} You can also call us at <a className="font-semibold underline" href={telHref(phone)}>{phone}</a>.</p>
    </div>
  );
}

export function SuccessCard({ title, text, phone }: { title: string; text: string; phone: string }) {
  return (
    <div role="status" className="rounded-[28px] border border-sage bg-sage-light/60 p-8 text-center sm:p-12">
      <CheckCircle2 className="mx-auto h-14 w-14 text-forest" aria-hidden />
      <h2 className="mt-5 text-3xl font-semibold">{title}</h2>
      <p className="mx-auto mt-4 max-w-md leading-relaxed text-ink/80">{text}</p>
      <a href={telHref(phone)} className="btn-outline mt-8"><Phone className="h-4 w-4" aria-hidden />Prefer to talk? Call {phone}</a>
    </div>
  );
}

/** Off-screen honeypot field for bots. */
export function Honeypot({ register }: { register: object }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>Website<input tabIndex={-1} autoComplete="off" {...register} /></label>
    </div>
  );
}
