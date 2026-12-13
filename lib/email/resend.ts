import { Resend } from "resend";
import type { Inquiry } from "@/lib/types";

let client: Resend | null = null;

function getClient(): Resend | null {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) return null;
  if (!client) client = new Resend(key);
  return client;
}

/** Notifies staff by email when a visitor submits the contact form.
 * No-ops (with a console warning) instead of throwing when email isn't
 * configured yet, so the contact form keeps working before/without it. */
export async function sendContactNotification(inquiry: Inquiry): Promise<void> {
  const resend = getClient();
  const to = process.env.RESEND_TO_EMAIL?.trim();
  if (!resend || !to) {
    console.warn("[email] RESEND_API_KEY/RESEND_TO_EMAIL not configured -- skipping contact notification email.");
    return;
  }
  const from = process.env.RESEND_FROM_EMAIL?.trim() || "onboarding@resend.dev";

  await resend.emails.send({
    from,
    to,
    subject: `New contact form message from ${inquiry.name}`,
    replyTo: inquiry.email,
    text: `From: ${inquiry.name} <${inquiry.email}>\n\n${inquiry.message}\n\n---\nView and manage in /admin/inquiries.`,
  });
}
