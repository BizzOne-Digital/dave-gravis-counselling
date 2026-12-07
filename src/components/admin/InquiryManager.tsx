"use client";
import { useCallback, useEffect, useState } from "react";
import { Search, Trash2, Loader2, Mail, Phone, ChevronLeft, ChevronRight } from "lucide-react";
import { adminApi } from "./api";
import { toast } from "./Toast";
import type { InquiryDTO } from "@/types";
import { cn } from "@/lib/utils";

const STATUS_STYLE: Record<string, string> = {
  new: "bg-terra/10 text-terra",
  contacted: "bg-gold/20 text-[#7a5a22]",
  resolved: "bg-sage-light text-forest",
};

export function InquiryManager() {
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<{ items: InquiryDTO[]; total: number; pages: number } | null>(null);
  const [open, setOpen] = useState<string | null>(null);

  const load = useCallback(() => {
    const p = new URLSearchParams({ q, type, status, page: String(page) });
    adminApi<{ items: InquiryDTO[]; total: number; pages: number }>(`/api/admin/inquiries?${p}`).then(setData).catch((e) => toast.error(e.message));
  }, [q, type, status, page]);
  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  async function setInqStatus(id: string, s: string) {
    try {
      await adminApi(`/api/admin/inquiries/${id}`, "PATCH", { status: s });
      toast.success(`Marked as ${s}.`);
      load();
    } catch (e) { toast.error((e as Error).message); }
  }
  async function del(id: string) {
    if (!confirm("Delete this inquiry permanently?")) return;
    try {
      await adminApi(`/api/admin/inquiries/${id}`, "DELETE");
      toast.success("Inquiry deleted.");
      load();
    } catch (e) { toast.error((e as Error).message); }
  }

  return (
    <div>
      <div className="mb-5 grid gap-3 rounded-2xl bg-white p-4 shadow-sm sm:grid-cols-[1fr_auto_auto]">
        <label className="relative">
          <span className="sr-only">Search inquiries</span>
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
          <input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Search name, email, phone, message…" className="field !py-2.5 !pl-9 text-sm" />
        </label>
        <select aria-label="Filter by type" value={type} onChange={(e) => { setType(e.target.value); setPage(1); }} className="field !py-2.5 text-sm">
          <option value="">All types</option><option value="consultation">Consultation requests</option><option value="contact">Contact messages</option>
        </select>
        <select aria-label="Filter by status" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className="field !py-2.5 text-sm">
          <option value="">All statuses</option><option value="new">New</option><option value="contacted">Contacted</option><option value="resolved">Resolved</option>
        </select>
      </div>

      {!data ? (
        <div className="grid h-40 place-items-center"><Loader2 className="h-6 w-6 animate-spin text-forest" /></div>
      ) : data.items.length === 0 ? (
        <p className="rounded-2xl bg-white p-8 text-center text-ink/70">No inquiries found.</p>
      ) : (
        <ul className="space-y-3">
          {data.items.map((it) => (
            <li key={it._id} className="rounded-2xl bg-white shadow-sm">
              <button className="flex w-full flex-col gap-2 p-4 text-left sm:flex-row sm:items-center sm:gap-4" aria-expanded={open === it._id} onClick={() => setOpen(open === it._id ? null : it._id)}>
                <span className={cn("w-fit rounded-full px-2.5 py-1 text-xs font-semibold capitalize", STATUS_STYLE[it.status])}>{it.status}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold text-forest">{it.name}</span>
                  <span className="block truncate text-xs text-ink/60">{it.type === "consultation" ? `Consultation · ${it.package || ""} · ${it.interest || ""}` : `Contact · ${it.subject || ""}`}</span>
                </span>
                <span className="text-xs text-ink/60">{new Date(it.createdAt).toLocaleString("en-CA", { dateStyle: "medium", timeStyle: "short" })}</span>
              </button>
              {open === it._id && (
                <div className="border-t border-beige p-4 text-sm">
                  <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                    {[
                      ["Email", it.email], ["Phone", it.phone], ["Interested in", it.interest], ["Package", it.package],
                      ["Sessions for", it.sessionType], ["Preferred contact", it.contactMethod], ["Time zone", it.timezone], ["Subject", it.subject],
                      ["Email notification", it.emailSent ? "Sent" : "Not sent (SMTP off or failed)"],
                    ].filter(([, v]) => v).map(([k, v]) => (
                      <div key={k}><dt className="text-xs font-semibold uppercase tracking-wide text-ink/50">{k}</dt><dd className="break-words text-ink">{v}</dd></div>
                    ))}
                  </dl>
                  {it.message && <p className="mt-4 whitespace-pre-wrap rounded-xl bg-cream p-4 text-ink/90">{it.message}</p>}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {it.phone && <a href={`tel:${it.phone}`} className="inline-flex items-center gap-1.5 rounded-lg bg-forest px-3 py-2 text-white"><Phone className="h-4 w-4" />Call</a>}
                    <a href={`mailto:${it.email}`} className="inline-flex items-center gap-1.5 rounded-lg border border-forest/15 px-3 py-2"><Mail className="h-4 w-4" />Email</a>
                    {(["new", "contacted", "resolved"] as const).filter((s) => s !== it.status).map((s) => (
                      <button key={s} onClick={() => setInqStatus(it._id, s)} className="rounded-lg border border-forest/15 px-3 py-2 capitalize">Mark {s}</button>
                    ))}
                    <button onClick={() => del(it._id)} className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-red-700"><Trash2 className="h-4 w-4" />Delete</button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      {data && data.pages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-3 text-sm">
          <button aria-label="Previous page" disabled={page <= 1} onClick={() => setPage(page - 1)} className="grid h-9 w-9 place-items-center rounded-lg bg-white disabled:opacity-40"><ChevronLeft className="h-4 w-4" /></button>
          Page {page} of {data.pages} · {data.total} total
          <button aria-label="Next page" disabled={page >= data.pages} onClick={() => setPage(page + 1)} className="grid h-9 w-9 place-items-center rounded-lg bg-white disabled:opacity-40"><ChevronRight className="h-4 w-4" /></button>
        </div>
      )}
    </div>
  );
}
