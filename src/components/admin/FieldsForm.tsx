"use client";
import { LocalImageField } from "./LocalImageField";
import type { UploadFolder } from "@/config/site";

export type FieldDef = {
  name: string;
  label: string;
  type: "text" | "textarea" | "image" | "list" | "number" | "checkbox" | "select" | "url";
  help?: string;
  options?: string[];
  folder?: UploadFolder;
  rows?: number;
  full?: boolean;
};

type Values = Record<string, unknown>;

/** Renders an editable form for any field definition list. */
export function FieldsForm({ fields, values, onChange }: { fields: FieldDef[]; values: Values; onChange: (v: Values) => void }) {
  const set = (k: string, v: unknown) => onChange({ ...values, [k]: v });
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {fields.map((f) => {
        const id = `f-${f.name}`;
        const v = values[f.name];
        const wide = f.full || ["textarea", "image", "list"].includes(f.type);
        return (
          <div key={f.name} className={wide ? "md:col-span-2" : ""}>
            {f.type === "image" ? (
              <LocalImageField label={f.label} value={(v as string) || ""} onChange={(u) => set(f.name, u)} folder={f.folder || "pages"} help={f.help} />
            ) : f.type === "checkbox" ? (
              <label className="flex items-center gap-3 rounded-xl border border-forest/10 bg-white px-4 py-3 text-sm font-semibold text-forest">
                <input type="checkbox" className="h-5 w-5 accent-forest" checked={Boolean(v)} onChange={(e) => set(f.name, e.target.checked)} />{f.label}
              </label>
            ) : (
              <>
                <label htmlFor={id} className="field-label">{f.label}</label>
                {f.type === "textarea" ? (
                  <textarea id={id} rows={f.rows || 4} className="field !py-2.5 text-sm" value={(v as string) || ""} onChange={(e) => set(f.name, e.target.value)} />
                ) : f.type === "list" ? (
                  <textarea id={id} rows={f.rows || 5} className="field !py-2.5 font-mono text-[13px]" value={((v as string[]) || []).join("\n")} onChange={(e) => set(f.name, e.target.value.split("\n"))} onBlur={(e) => set(f.name, e.target.value.split("\n").map((x) => x.trim()).filter(Boolean))} />
                ) : f.type === "select" ? (
                  <select id={id} className="field !py-2.5 text-sm" value={(v as string) || ""} onChange={(e) => set(f.name, e.target.value)}>
                    {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                ) : (
                  <input id={id} type={f.type === "number" ? "number" : f.type === "url" ? "url" : "text"} className="field !py-2.5 text-sm" value={v === undefined || v === null ? "" : String(v)} onChange={(e) => set(f.name, f.type === "number" ? (e.target.value === "" ? 0 : Number(e.target.value)) : e.target.value)} />
                )}
                {(f.help || f.type === "list") && <p className="mt-1 text-xs text-ink/60">{f.help || "One item per line."}</p>}
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}

/** Normalises list fields (trim + drop blanks) before saving. */
export function cleanValues(fields: FieldDef[], values: Values) {
  const out = { ...values };
  for (const f of fields) if (f.type === "list") out[f.name] = ((out[f.name] as string[]) || []).map((x) => x.trim()).filter(Boolean);
  return out;
}
