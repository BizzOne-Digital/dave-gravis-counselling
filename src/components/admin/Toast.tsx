"use client";
import { useEffect, useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";

type T = { id: number; kind: "success" | "error"; text: string };
const listeners = new Set<(t: T) => void>();
let n = 0;

export const toast = {
  success: (text: string) => listeners.forEach((l) => l({ id: ++n, kind: "success", text })),
  error: (text: string) => listeners.forEach((l) => l({ id: ++n, kind: "error", text })),
};

export function Toaster() {
  const [items, setItems] = useState<T[]>([]);
  useEffect(() => {
    const add = (t: T) => {
      setItems((x) => [...x, t]);
      setTimeout(() => setItems((x) => x.filter((i) => i.id !== t.id)), 4500);
    };
    listeners.add(add);
    return () => void listeners.delete(add);
  }, []);
  return (
    <div className="fixed bottom-4 right-4 z-[100] space-y-2" aria-live="polite">
      {items.map((t) => (
        <div key={t.id} role={t.kind === "error" ? "alert" : "status"} className={`flex max-w-sm items-start gap-3 rounded-xl px-4 py-3 text-sm text-white shadow-lift ${t.kind === "error" ? "bg-red-700" : "bg-forest"}`}>
          {t.kind === "error" ? <AlertCircle className="h-5 w-5 shrink-0" /> : <CheckCircle2 className="h-5 w-5 shrink-0" />}
          {t.text}
        </div>
      ))}
    </div>
  );
}
