"use client";
import { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import { FieldsForm, cleanValues } from "./FieldsForm";
import { adminApi } from "./api";
import { toast } from "./Toast";
import { SETTINGS_FIELDS } from "@/config/admin-fields";

export function SettingsForm() {
  const [values, setValues] = useState<Record<string, unknown> | null>(null);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    adminApi<{ settings: Record<string, unknown> }>("/api/admin/settings").then((r) => setValues(r.settings)).catch((e) => toast.error(e.message));
  }, []);
  async function save() {
    setSaving(true);
    try {
      const { createdAt, updatedAt, ...rest } = values as Record<string, unknown>;
      void createdAt; void updatedAt;
      await adminApi("/api/admin/settings", "PUT", cleanValues(SETTINGS_FIELDS, rest));
      toast.success("Settings saved and published.");
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setSaving(false);
    }
  }
  if (!values) return <div className="grid h-40 place-items-center"><Loader2 className="h-6 w-6 animate-spin text-forest" /></div>;
  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-white p-6 shadow-sm"><FieldsForm fields={SETTINGS_FIELDS} values={values} onChange={setValues} /></section>
      <div className="sticky bottom-4 flex justify-end">
        <button onClick={save} disabled={saving} className="btn-primary shadow-lift">{saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}Save Settings</button>
      </div>
    </div>
  );
}
