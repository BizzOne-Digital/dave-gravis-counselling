import "server-only";
import { createHash } from "crypto";
import type { NextRequest } from "next/server";

export function clientIp(req: NextRequest) {
  return (req.headers.get("x-forwarded-for")?.split(",")[0] || req.headers.get("x-real-ip") || "unknown").trim();
}

/** IPs are hashed before being used as rate-limit keys; raw IPs are never stored. */
export function hashKey(v: string) {
  return createHash("sha256").update(v + (process.env.AUTH_SECRET || "")).digest("hex").slice(0, 32);
}

/** CSRF defence for cookie-authenticated mutations: the Origin must match the host. */
export function sameOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (!origin) return req.method === "GET" || req.method === "HEAD";
  try {
    const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
