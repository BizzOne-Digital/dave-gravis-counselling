import { NextResponse, type NextRequest } from "next/server";
import { createHash } from "crypto";
import { connectDB } from "@/lib/mongodb";
import { Inquiry } from "@/models";
import { consultationSchema, contactSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp, hashKey } from "@/lib/request";
import { sendNotification } from "@/lib/mail";
import { QUOTE_PACKAGES, INTERESTS, TIMEZONES } from "@/config/site";

export const runtime = "nodejs";
const label = (list: readonly { value: string; label: string }[], v?: string) => list.find((i) => i.value === v)?.label || v;

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const type = body.type === "contact" ? "contact" : "consultation";
  const parsed = (type === "contact" ? contactSchema : consultationSchema).safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", fields: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }
  const data = parsed.data as unknown as Record<string, string | undefined> & { startedAt?: number };

  // Spam protection: honeypot + minimum fill time. Bots receive a silent success.
  const tooFast = typeof data.startedAt === "number" && Date.now() - data.startedAt < 2500;
  if (data.website || tooFast) return NextResponse.json({ success: true });

  try {
    await connectDB();
    const allowed = await rateLimit(`inq:${hashKey(clientIp(req))}`, 5, 600);
    if (!allowed) {
      return NextResponse.json({ error: "Too many submissions. Please try again later or call us." }, { status: 429 });
    }

    // Duplicate protection: identical submission within 10 minutes is accepted once.
    const fingerprint = createHash("sha256")
      .update([type, data.email, data.name, data.message, data.subject, data.package].join("|"))
      .digest("hex");
    const dup = await Inquiry.exists({ fingerprint, createdAt: { $gt: new Date(Date.now() - 10 * 60 * 1000) } });
    if (dup) return NextResponse.json({ success: true, duplicate: true });

    const doc = await Inquiry.create({
      type,
      name: data.name,
      email: data.email,
      phone: data.phone || undefined,
      interest: type === "consultation" ? label(INTERESTS, data.interest as string) : undefined,
      package: type === "consultation" ? label(QUOTE_PACKAGES, data.package as string) : undefined,
      sessionType: data.sessionType,
      contactMethod: data.contactMethod,
      timezone: type === "consultation" ? label(TIMEZONES, data.timezone) : undefined,
      subject: data.subject,
      message: data.message || undefined,
      fingerprint,
    });

    // Saved first; email failure never loses the inquiry.
    const sent = await sendNotification({
      subject: type === "contact" ? `New contact message: ${doc.subject}` : `New consultation request from ${doc.name}`,
      heading: type === "contact" ? "New contact message" : "New consultation request",
      replyTo: doc.email,
      rows: [
        ["Name", doc.name],
        ["Email", doc.email],
        ["Phone", doc.phone ?? undefined],
        ["Service", doc.interest ?? undefined],
        ["Package", doc.package ?? undefined],
        ["Sessions for", doc.sessionType ?? undefined],
        ["Preferred contact", doc.contactMethod ?? undefined],
        ["Time zone", doc.timezone ?? undefined],
        ["Subject", doc.subject ?? undefined],
        ["Message", doc.message ?? undefined],
      ],
    });
    if (sent) await Inquiry.updateOne({ _id: doc._id }, { emailSent: true });

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("[inquiries]", (e as Error).message);
    return NextResponse.json(
      { error: "We couldn’t send your request right now. Please call us or try again shortly." },
      { status: 500 },
    );
  }
}
