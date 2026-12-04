import Link from "next/link";
import { Inbox, Sparkles, MessageSquare, CalendarHeart } from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminShell";
import { requireAdminPage } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { Inquiry } from "@/models";
import { smtpConfigured } from "@/lib/mail";

export default async function Dashboard() {
  await requireAdminPage();
  await connectDB();
  const [total, fresh, consultations, contacts, recent] = await Promise.all([
    Inquiry.countDocuments(),
    Inquiry.countDocuments({ status: "new" }),
    Inquiry.countDocuments({ type: "consultation" }),
    Inquiry.countDocuments({ type: "contact" }),
    Inquiry.find().sort({ createdAt: -1 }).limit(6).select("name type status createdAt package subject").lean(),
  ]);
  const stats = [
    { label: "Total inquiries", v: total, I: Inbox },
    { label: "New (needs follow-up)", v: fresh, I: Sparkles, warn: fresh > 0 },
    { label: "Consultation requests", v: consultations, I: CalendarHeart },
    { label: "Contact messages", v: contacts, I: MessageSquare },
  ];
  return (
    <>
      <AdminHeader title="Dashboard" text="Live figures from the inquiry database." />
      {!smtpConfigured() && (
        <p className="mb-6 rounded-2xl border border-gold bg-gold/10 p-4 text-sm text-ink/80">
          Email notifications are off (SMTP not configured). Inquiries are still saved here — check this dashboard regularly.
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, v, I, warn }) => (
          <div key={label} className={`rounded-2xl p-5 shadow-sm ${warn ? "bg-terra text-white" : "bg-white"}`}>
            <I className={`h-5 w-5 ${warn ? "text-white" : "text-terra"}`} />
            <p className={`mt-3 font-serif text-4xl ${warn ? "text-white" : "text-forest"}`}>{v}</p>
            <p className={`text-sm ${warn ? "text-white/85" : "text-ink/60"}`}>{label}</p>
          </div>
        ))}
      </div>
      <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-semibold text-forest">Recent inquiries</h2>
          <Link href="/admin/inquiries" className="text-sm font-semibold text-terra">View all →</Link>
        </div>
        {recent.length === 0 ? (
          <p className="mt-4 text-sm text-ink/60">No inquiries yet.</p>
        ) : (
          <ul className="mt-4 divide-y divide-beige">
            {recent.map((r) => (
              <li key={String(r._id)} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                <span><strong className="text-forest">{r.name}</strong> <span className="text-ink/60">· {r.type === "consultation" ? r.package : r.subject}</span></span>
                <span className="flex items-center gap-3">
                  <span className="rounded-full bg-cream px-2.5 py-1 text-xs capitalize">{r.status}</span>
                  <span className="text-xs text-ink/60">{new Date(r.createdAt).toLocaleDateString("en-CA", { dateStyle: "medium" })}</span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
