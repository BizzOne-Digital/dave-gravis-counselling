"use client";
import { useRef, useState } from "react";
import { ImagePlus, RefreshCw, Trash2, Loader2 } from "lucide-react";
import { MAX_UPLOAD_BYTES, MAX_UPLOAD_LABEL, type UploadFolder } from "@/config/site";
import { toast } from "./Toast";

const TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

/**
 * Reusable admin image field. Uploads to /api/upload (stored in MongoDB) and
 * returns the saved public URL via onChange. The previous image is only
 * deleted server-side after the content referencing the new one is saved.
 */
export function LocalImageField({
  value, onChange, folder = "pages", label = "Image", help,
}: { value: string; onChange: (url: string) => void; folder?: UploadFolder; label?: string; help?: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<number | null>(null);

  function upload(file: File) {
    if (!TYPES.includes(file.type)) return toast.error("Please choose a JPEG, PNG, WEBP or GIF image.");
    if (file.size > MAX_UPLOAD_BYTES) return toast.error(`Image is too large. Maximum size is ${MAX_UPLOAD_LABEL}.`);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", folder);
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/upload");
    xhr.upload.onprogress = (e) => e.lengthComputable && setProgress(Math.round((e.loaded / e.total) * 100));
    xhr.onload = () => {
      setProgress(null);
      let json: { url?: string; error?: string } = {};
      try { json = JSON.parse(xhr.responseText); } catch {}
      if (xhr.status >= 200 && xhr.status < 300 && json.url) {
        onChange(json.url);
        toast.success("Image uploaded — remember to save your changes.");
      } else toast.error(json.error || "Upload failed.");
    };
    xhr.onerror = () => { setProgress(null); toast.error("Upload failed. Check your connection."); };
    setProgress(0);
    xhr.send(fd);
  }

  const busy = progress !== null;
  return (
    <div>
      <span className="mb-1.5 block text-sm font-semibold text-forest">{label}</span>
      <div className="flex flex-col gap-4 rounded-2xl border border-dashed border-forest/25 bg-cream/60 p-4 sm:flex-row sm:items-center">
        <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-xl bg-sage-light sm:w-44">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value.startsWith("/uploads/") ? `/api${value}` : value} alt="Current image preview" className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full place-items-center text-xs text-ink/50">No image — default used</div>
          )}
          {busy && (
            <div className="absolute inset-0 grid place-items-center bg-forest/70 text-sm font-semibold text-white">
              <span className="flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" />{progress}%</span>
            </div>
          )}
        </div>
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={busy} onClick={() => input.current?.click()} className="inline-flex items-center gap-2 rounded-lg bg-forest px-3 py-2 text-sm font-semibold text-white disabled:opacity-60">
              {value ? <RefreshCw className="h-4 w-4" /> : <ImagePlus className="h-4 w-4" />}{value ? "Replace" : "Upload"}
            </button>
            {value && (
              <button type="button" disabled={busy} onClick={() => onChange("")} className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-white px-3 py-2 text-sm font-semibold text-red-700 disabled:opacity-60">
                <Trash2 className="h-4 w-4" />Remove
              </button>
            )}
          </div>
          <p className="text-xs text-ink/60">JPEG, PNG, WEBP or GIF · max {MAX_UPLOAD_LABEL}{help ? ` · ${help}` : ""}</p>
          <input ref={input} type="file" accept={TYPES.join(",")} className="sr-only" aria-label={`Upload ${label}`} onChange={(e) => { const f = e.target.files?.[0]; if (f) upload(f); e.target.value = ""; }} />
        </div>
      </div>
    </div>
  );
}
