"use client";
import { useCallback, useEffect, useState } from "react";
import { Trash2, Copy, Loader2 } from "lucide-react";
import { adminApi } from "./api";
import { toast } from "./Toast";
import { LocalImageField } from "./LocalImageField";

type Media = { _id: string; url: string; filename: string; folder: string; size: number; createdAt: string; inUse: boolean };

export function MediaManager() {
  const [data, setData] = useState<{ items: Media[]; pages: number } | null>(null);
  const [page, setPage] = useState(1);
  const load = useCallback(() => {
    adminApi<{ items: Media[]; pages: number }>(`/api/admin/media?page=${page}`).then(setData).catch((e) => toast.error(e.message));
  }, [page]);
  useEffect(load, [load]);

  async function del(m: Media) {
    if (!confirm("Delete this image permanently?")) return;
    try {
      await adminApi(`/api/admin/media/${m._id}`, "DELETE");
      toast.success("Image deleted.");
      load();
    } catch (e) { toast.error((e as Error).message); }
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 font-serif text-xl font-semibold text-forest">Upload to library</h2>
        <LocalImageField label="New image" value="" folder="misc" onChange={() => load()} help="Copy its URL to use elsewhere" />
      </section>
      {!data ? (
        <div className="grid h-40 place-items-center"><Loader2 className="h-6 w-6 animate-spin text-forest" /></div>
      ) : data.items.length === 0 ? (
        <p className="rounded-2xl bg-white p-8 text-center text-ink/70">No uploaded images yet. Default stock images are used until you upload your own.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((m) => (
            <li key={m._id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.url} alt={m.filename} loading="lazy" className="h-40 w-full object-cover" />
              <div className="space-y-2 p-4 text-xs">
                <p className="truncate font-mono text-ink/70">{m.folder}/{m.filename}</p>
                <p className="text-ink/60">{(m.size / 1024).toFixed(0)} KB · {new Date(m.createdAt).toLocaleDateString("en-CA")} · {m.inUse ? <span className="font-semibold text-forest">In use</span> : <span className="text-terra">Unused</span>}</p>
                <div className="flex gap-2 pt-1">
                  <button onClick={() => { navigator.clipboard.writeText(m.url); toast.success("URL copied."); }} className="inline-flex items-center gap-1 rounded-lg border border-forest/15 px-2.5 py-1.5"><Copy className="h-3.5 w-3.5" />Copy URL</button>
                  <button onClick={() => del(m)} disabled={m.inUse} title={m.inUse ? "Replace it on the website before deleting" : undefined} className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 text-red-700 disabled:opacity-40"><Trash2 className="h-3.5 w-3.5" />Delete</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
      {data && data.pages > 1 && (
        <div className="flex justify-center gap-3 text-sm">
          <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="rounded-lg bg-white px-3 py-2 disabled:opacity-40">Previous</button>
          <button disabled={page >= data.pages} onClick={() => setPage(page + 1)} className="rounded-lg bg-white px-3 py-2 disabled:opacity-40">Next</button>
        </div>
      )}
    </div>
  );
}
