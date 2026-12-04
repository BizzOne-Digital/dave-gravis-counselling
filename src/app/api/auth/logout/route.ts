import { NextResponse, type NextRequest } from "next/server";
import { destroySession } from "@/lib/auth";
import { sameOrigin } from "@/lib/request";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  await destroySession().catch(() => undefined);
  return NextResponse.json({ success: true });
}
