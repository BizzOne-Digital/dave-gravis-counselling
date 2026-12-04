import { NextResponse, type NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import { AdminUser } from "@/models";
import { loginSchema } from "@/lib/validation";
import { createSession } from "@/lib/auth";
import { rateLimit, resetRateLimit } from "@/lib/rate-limit";
import { clientIp, hashKey, sameOrigin } from "@/lib/request";

export const runtime = "nodejs";
// Constant-time-ish failure path when the user does not exist.
let dummyHash: string | null = null;
const getDummyHash = () => (dummyHash ??= bcrypt.hashSync("not-a-real-password", 12));

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  const parsed = loginSchema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: "Invalid email or password" }, { status: 400 });

  try {
    await connectDB();
    const key = `login:${hashKey(clientIp(req))}`;
    if (!(await rateLimit(key, 5, 900))) {
      return NextResponse.json({ error: "Too many login attempts. Try again in 15 minutes." }, { status: 429 });
    }
    const user = await AdminUser.findOne({ email: parsed.data.email });
    const ok = await bcrypt.compare(parsed.data.password, user?.passwordHash || getDummyHash());
    if (!user || !ok) return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });

    await createSession(String(user._id));
    user.lastLoginAt = new Date();
    await user.save();
    await resetRateLimit(key);
    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("[login]", (e as Error).message);
    return NextResponse.json({ error: "Login is unavailable. Check server configuration." }, { status: 500 });
  }
}
