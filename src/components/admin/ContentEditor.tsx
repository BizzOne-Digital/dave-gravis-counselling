"use client";
import { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import { FieldsForm, cleanValues, type FieldDef } from "./FieldsForm";
import { adminApi } from "./api";
import { toast } from "./Toast";
import { PAGE_LABELS, pageFieldGroups } from "@/config/admin-fields";
import { cn } from "@/lib/utils";

/** Edits the per-page content document for each of the five public pages. */
export function ContentEditor() {
  const [key, setKey] = useState("home");
  const [values, setValues] = useState<Record<string, unknown> | null>(null);
  const [saving, setSaving] = useState(false);
  const groups = pageFieldGroups(key);
  const allFields: FieldDef[] = Object.values(groups).flat();

  useEffect(() => {
    setValues(null);
    adminApi<{ data: Record<string, unknown> }>(`/api/admin/content/${key}`).then((r) => setValues(r.data)).catch((e) => toast.error(e.message));
  }, [key]);

  async function save() {
    if (!values) return;
    setSaving(true);
    try {
      await adminApi(`/api/admin/content/${key}`, "PUT", { data: cleanValues(allFields, values) });
      toast.success(`${PAGE_LABELS[key]} page saved and published.`);
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Pages">
        {Object.entries(PAGE_LABELS).map(([k, l]) => (
          <button key={k} role="tab" aria-selected={k === key} onClick={() => setKey(k)} className={cn("rounded-full px-4 py-2 text-sm font-semibold transition", k === key ? "bg-forest text-white" : "bg-white text-forest hover:bg-sage-light")}>
            {l}
          </button>
        ))}
      </div>
      {!values ? (
        <div className="grid h-40 place-items-center"><Loader2 className="h-6 w-6 animate-spin text-forest" /></div>
      ) : (
        <div className="space-y-6">
          {Object.entries(groups).map(([g, fields]) => (
            <section key={g} className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="mb-5 font-serif text-xl font-semibold text-forest">{g} section</h2>
              <FieldsForm fields={fields} values={values} onChange={setValues} />
            </section>
          ))}
          <div className="sticky bottom-4 flex justify-end">
            <button onClick={save} disabled={saving} className="btn-primary shadow-lift">{saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}Save & Publish</button>
          </div>
        </div>
      )}
    </div>
  );
}
