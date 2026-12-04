"use client";
import { useSearchParams } from "next/navigation";
import { QuoteForm } from "./QuoteForm";

/** Reads ?package= / ?interest= on the client so the page itself stays static. */
export function QuoteFormWithParams({ phone }: { phone: string }) {
  const sp = useSearchParams();
  const pkg = sp.get("package") || undefined;
  const interest = sp.get("interest") || undefined;
  return <QuoteForm key={`${pkg}-${interest}`} phone={phone} defaultPackage={pkg} defaultInterest={interest} />;
}
