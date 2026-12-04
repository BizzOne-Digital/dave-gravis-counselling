import "server-only";
import { randomBytes, createHash } from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse, type NextRequest } from "next/server";
import { connectDB } from "./mongodb";
import { AdminUser, Session } from "@/models";
import { sameOrigin } from "./request";

export const SESSION_COOKIE = "tou_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 8; // 8 hours

const hashToken = (t: string) => createHash("sha256").update(t + (process.env.AUTH_SECRET || "")).digest("hex");

export async function createSession(userId: string) {
  if (!process.env.AUTH_SECRET || process.env.AUTH_SECRET.length < 32) {
    throw new Error("AUTH_SECRET must be set to at least 32 characters");
  }
  await connectDB();
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
  await Session.create({ tokenHash: hashToken(token), userId, expiresAt });
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) {
    await connectDB();
    await Session.deleteOne({ tokenHash: hashToken(token) });
  }
  jar.delete(SESSION_COOKIE);
}

export async function getAdmin() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token || !process.env.MONGODB_URI) return null;
  await connectDB();
  const session = await Session.findOne({ tokenHash: hashToken(token), expiresAt: { $gt: new Date() } }).lean();
  if (!session) return null;
  const user = await AdminUser.findById(session.userId).select("email name").lean();
  return user ? { id: String(user._id), email: user.email, name: user.name } : null;
}

/** For admin Server Components: redirects to login when not authenticated. */
export async function requireAdminPage() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

/** For admin Route Handlers: returns an error response, or null when authorised. */
export async function guardApi(req: NextRequest): Promise<NextResponse | null> {
  if (req.method !== "GET" && !sameOrigin(req)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }
  const admin = await getAdmin().catch(() => null);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return null;
}

export const NO_STORE = { "Cache-Control": "private, no-store" };
