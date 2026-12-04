"use client";

export async function adminApi<T = unknown>(url: string, method = "GET", body?: unknown): Promise<T> {
  const res = await fetch(url, {
    method,
    headers: body !== undefined ? { "Content-Type": "application/json" } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });
  if (res.status === 401) {
    window.location.href = "/admin/login";
    throw new Error("Session expired");
  }
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const fields = json.fields ? Object.entries(json.fields as Record<string, string[]>).map(([k, v]) => `${k}: ${v[0]}`).join("; ") : "";
    throw new Error([json.error || "Request failed", fields].filter(Boolean).join(" — "));
  }
  return json as T;
}
