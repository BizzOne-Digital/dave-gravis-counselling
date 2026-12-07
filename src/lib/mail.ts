import "server-only";
import nodemailer from "nodemailer";
import { escapeHtml } from "./utils";

export function smtpConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

let transporter: ReturnType<typeof nodemailer.createTransport> | null = null;
function getTransport() {
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT || 587);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transporter;
}

/**
 * Sends a branded notification to the business. Never throws: returns false
 * on failure so the (already saved) inquiry is never lost.
 */
export async function sendNotification(opts: { subject: string; heading: string; rows: [string, string | undefined][]; replyTo: string }) {
  if (!smtpConfigured()) return false;
  const rows = opts.rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 14px;background:#E8EDDF;color:#173F32;font-weight:600;width:160px;vertical-align:top">${escapeHtml(k)}</td><td style="padding:10px 14px;color:#202D27;white-space:pre-wrap">${escapeHtml(v!)}</td></tr>`,
    )
    .join("");
  const html = `<div style="font-family:Arial,sans-serif;background:#FAF7F0;padding:24px">
  <div style="max-width:600px;margin:auto;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #F0E4D6">
    <div style="background:#173F32;color:#fff;padding:20px 24px"><div style="font-size:20px;font-family:Georgia,serif">Dave Gravis Counselling</div><div style="color:#D6AE75;font-size:13px">${escapeHtml(opts.heading)}</div></div>
    <table style="width:100%;border-collapse:separate;border-spacing:0 6px;padding:16px">${rows}</table>
    <p style="padding:0 24px 20px;color:#6b7a72;font-size:12px">Submitted via the website. Reply directly to this email to respond. Manage inquiries in the admin dashboard.</p>
  </div></div>`;
  const text = opts.rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
  try {
    await getTransport().sendMail({
      from: process.env.FROM_EMAIL || process.env.SMTP_USER,
      to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
      replyTo: opts.replyTo,
      subject: opts.subject.replace(/[\r\n]+/g, " "),
      text,
      html,
    });
    return true;
  } catch (e) {
    console.error("[mail] send failed:", (e as Error).message);
    return false;
  }
}
