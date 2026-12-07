"use client";
import { useCallback, useEffect, useState } from "react";
import { Plus, Pencil, Trash2, ArrowUp, ArrowDown, Eye, EyeOff, Loader2, X, Save } from "lucide-react";
import { FieldsForm, cleanValues } from "./FieldsForm";
import { adminApi } from "./api";
import { toast } from "./Toast";
import { COLLECTION_FIELDS } from "@/config/admin-fields";
import { cn } from "@/lib/utils";

type Item = Record<string, unknown> & { _id: string; order: number; enabled: boolean };

/** Generic add / edit / delete / reorder / enable manager for content collections. */
export function CollectionManager({ name }: { name: "services" | "packages" | "coaches" | "faqs" }) {
  const cfg = COLLECTION_FIELDS[name];
  const [items, setItems] = useState<Item[] | null>(null);
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(() => {
    adminApi<{ items: Item[] }>(`/api/admin/collections/${name}`).then((r) => setItems(r.items)).catch((e) => toast.error(e.message));
  }, [name]);
  useEffect(load, [load]);

  async function save() {
    if (!editing) return;
    setSaving(true);
    try {
      const { _id, createdAt, updatedAt, __v, ...rest } = editing;
      void createdAt; void updatedAt; void __v;
      const body = cleanValues(cfg.fields, rest);
      if (_id) await adminApi(`/api/admin/collections/${name}/${_id}`, "PUT", body);
      else await adminApi(`/api/admin/collections/${name}`, "POST", body);
      toast.success("Saved and published.");
      setEditing(null);
      load();
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function remove(it: Item) {
    if (!confirm(`Delete “${String(it[cfg.titleField])}”? This cannot be undone.`)) return;
    try {
      await adminApi(`/api/admin/collections/${name}/${it._id}`, "DELETE");
      toast.success("Deleted.");
      load();
    } catch (e) {
      toast.error((e as Error).message);
    }
  }

  async function quick(it: Item, patch: { order?: number; enabled?: boolean }) {
    await adminApi(`/api/admin/collections/${name}/${it._id}`, "PUT", { _quick: true, ...patch }).catch((e) => toast.error(e.message));
  }

  async function move(i: number, dir: -1 | 1) {
    if (!items) return;
    const next = [...items];
    const j = i + dir;
    if (j < 0 || j >= next.length) return;
    [next[i], next[j]] = [next[j], next[i]];
    setItems(next);
    await Promise.all(next.map((it, idx) => (it.order !== idx + 1 ? quick(it, { order: idx + 1 }) : null)));
    load();
  }

  const blank = () => Object.fromEntries(cfg.fields.map((f) => [f.name, f.type === "list" ? [] : f.type === "checkbox" ? f.name === "enabled" : f.type === "select" ? f.options?.[0] ?? "" : f.type === "number" ? (f.name === "order" ? (items?.length || 0) + 1 : 0) : ""]));

  return (
    <div>
      <div className="mb-5 flex justify-end">
        <button onClick={() => setEditing(blank())} className="btn-primary !min-h-[42px] text-sm"><Plus className="h-4 w-4" />Add new</button>
      </div>
      {!items ? (
        <div className="grid h-40 place-items-center"><Loader2 className="h-6 w-6 animate-spin text-forest" /></div>
      ) : items.length === 0 ? (
        <p className="rounded-2xl bg-white p-8 text-center text-ink/70">Nothing here yet. Run the seed script or add a new item.</p>
      ) : (
        <ul className="space-y-3">
          {items.map((it, i) => (
            <li key={it._id} className={cn("flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm sm:flex-row sm:items-center", !it.enabled && "opacity-60")}>
              <div className="flex shrink-0 gap-1">
                <button aria-label="Move up" disabled={i === 0} onClick={() => move(i, -1)} className="grid h-9 w-9 place-items-center rounded-lg bg-cream disabled:opacity-30"><ArrowUp className="h-4 w-4" /></button>
                <button aria-label="Move down" disabled={i === items.length - 1} onClick={() => move(i, 1)} className="grid h-9 w-9 place-items-center rounded-lg bg-cream disabled:opacity-30"><ArrowDown className="h-4 w-4" /></button>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-forest">{String(it[cfg.titleField])}</p>
                <p className="text-xs text-ink/60">{it.enabled ? "Visible" : "Hidden"} · order {it.order}{it.priceLabel ? ` · ${it.priceLabel} CAD` : ""}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button onClick={async () => { await quick(it, { enabled: !it.enabled }); load(); }} className="inline-flex items-center gap-1.5 rounded-lg border border-forest/15 px-3 py-2 text-sm">
                  {it.enabled ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}{it.enabled ? "Hide" : "Show"}
                </button>
                <button onClick={() => setEditing(it)} className="inline-flex items-center gap-1.5 rounded-lg bg-forest px-3 py-2 text-sm text-white"><Pencil className="h-4 w-4" />Edit</button>
                <button onClick={() => remove(it)} aria-label="Delete" className="grid h-9 w-9 place-items-center rounded-lg border border-red-200 text-red-700"><Trash2 className="h-4 w-4" /></button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40" role="dialog" aria-modal="true" aria-label="Edit item">
          <div className="flex h-full w-full max-w-3xl flex-col bg-[#F4F2EC]">
            <div className="flex items-center justify-between border-b border-beige bg-white px-6 py-4">
              <h2 className="font-serif text-xl font-semibold text-forest">{editing._id ? "Edit" : "Add"} {cfg.title.replace(/s$/, "")}</h2>
              <button onClick={() => setEditing(null)} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-lg bg-cream"><X className="h-4 w-4" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6"><FieldsForm fields={cfg.fields} values={editing} onChange={setEditing} /></div>
            <div className="flex justify-end gap-3 border-t border-beige bg-white px-6 py-4">
              <button onClick={() => setEditing(null)} className="btn-outline !min-h-[42px] text-sm">Cancel</button>
              <button onClick={save} disabled={saving} className="btn-primary !min-h-[42px] text-sm">{saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
