import "server-only";
import { Resend } from "resend";
import { escapeHtml } from "@/lib/sanitize";
import { getSupabaseDashboardUrl } from "@/lib/supabaseServer";

export interface NotificationSummary {
  submissionType: "Creator Application" | "Brand Enquiry" | "Contact Message";
  submitterName: string;
  submittedAt: string;
  referenceId: string;
}

/**
 * Sends a minimal notification email via Resend when `RESEND_API_KEY`,
 * `NOTIFY_EMAIL_TO`, and `NOTIFY_EMAIL_FROM` are configured.
 * Silently no-ops if missing, and never throws or blocks form submission.
 */
export async function sendSubmissionNotification(
  summary: NotificationSummary
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const toRaw = process.env.NOTIFY_EMAIL_TO;
  const from = process.env.NOTIFY_EMAIL_FROM;

  if (!apiKey || !toRaw || !from) {
    return;
  }

  const recipients = toRaw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  if (recipients.length === 0) {
    return;
  }

  try {
    const resend = new Resend(apiKey);
    const dashboardUrl = getSupabaseDashboardUrl();
    const safeType = escapeHtml(summary.submissionType);
    const safeName = escapeHtml(summary.submitterName);
    const safeTime = escapeHtml(summary.submittedAt);
    const safeRef = escapeHtml(summary.referenceId);
    const safeDashboardUrl = escapeHtml(dashboardUrl);

    await resend.emails.send({
      from,
      to: recipients,
      subject: `[Brandly] New ${summary.submissionType} (${summary.referenceId})`,
      text: [
        `New ${summary.submissionType} received`,
        `Reference: ${summary.referenceId}`,
        `Name: ${summary.submitterName}`,
        `Time: ${summary.submittedAt}`,
        `Review in Supabase: ${dashboardUrl}`,
      ].join("\n"),
      html: [
        `<p><strong>New ${safeType} received</strong></p>`,
        `<p><strong>Reference:</strong> ${safeRef}<br />`,
        `<strong>Name:</strong> ${safeName}<br />`,
        `<strong>Time:</strong> ${safeTime}</p>`,
        `<p><a href="${safeDashboardUrl}">Open Supabase Dashboard</a></p>`,
      ].join(""),
    });
  } catch {
    console.warn("[notifyEmail] Optional notification skipped", {
      code: "EMAIL_SEND_FAILED",
    });
  }
}
