import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { clientIp } from "@/lib/enquiries/http";
import { escapeHtml, safeErrorMessage, singleLine } from "@/lib/enquiries/sanitize";
import { checkPublicEmailLimit } from "@/lib/memory-rate-limit";
import { newsletterSchema } from "@/lib/validations/enquiry";

export async function POST(req: NextRequest) {
  try {
    // Each accepted request emails the team, so one client cannot be allowed to loop on it.
    const retryAfter = checkPublicEmailLimit("newsletter", clientIp(req));
    if (retryAfter !== null) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429, headers: { "Retry-After": String(retryAfter) } }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    // Server-side Zod validation
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    // Escaped for the HTML body and kept to one line for the subject header.
    const email = singleLine(parsed.data.email);
    const safeEmail = escapeHtml(email);

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.warn("RESEND_API_KEY is not configured.");
      return NextResponse.json({ success: true, mock: true }, { status: 200 });
    }

    const resend = new Resend(apiKey);
    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || "support@baagul.in";
    const senderEmail = process.env.CONTACT_SENDER_EMAIL || "onboarding@resend.dev";

    const emailHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 540px; margin: 0 auto; padding: 24px; border: 2px solid #121a4a; border-radius: 12px; background-color: #faf9f6;">
        <div style="margin-bottom: 16px; border-bottom: 2px solid #121a4a; padding-bottom: 8px;">
          <span style="background-color: #f4a261; color: #121a4a; font-weight: bold; font-size: 11px; padding: 3px 8px; border-radius: 4px; text-transform: uppercase;">
            Newsletter Lead
          </span>
          <h2 style="color: #121a4a; margin: 10px 0 0 0;">New Subscription: The Growth Letter</h2>
        </div>
        <p style="color: #334155; font-size: 14px; line-height: 1.6;">
          A new reader just subscribed to <em>The Growth Letter</em> weekly dispatch from the home page CTA.
        </p>
        <div style="background-color: #ffffff; border: 1px solid #cbd5e1; border-radius: 8px; padding: 14px; margin: 16px 0;">
          <span style="font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: bold; display: block; margin-bottom: 4px;">Subscriber Email</span>
          <a href="mailto:${safeEmail}" style="color: #121a4a; font-size: 16px; font-weight: bold; text-decoration: none;">${safeEmail}</a>
        </div>
        <div style="font-size: 11px; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 10px;">
          Baagul Digital Strategy Desk • Bangalore, India
        </div>
      </div>
    `;

    // Deliver notification to agency owner
    let result = await resend.emails.send({
      from: `Baagul Dispatch <${senderEmail}>`,
      to: [receiverEmail],
      replyTo: email,
      subject: `New Newsletter Subscriber: ${email}`,
      html: emailHtml,
    });

    // Test mode fallback to registered Resend account
    if (
      result.error &&
      result.error.message?.includes("You can only send testing emails to your own email address")
    ) {
      const fallbackEmail = process.env.CONTACT_FALLBACK_EMAIL || "praveen@baagul.com";
      console.warn("Resend in test mode: sending the newsletter notice to the fallback address.");
      result = await resend.emails.send({
        from: `Baagul Dispatch <${senderEmail}>`,
        to: [fallbackEmail],
        replyTo: email,
        subject: `[TEST FALLBACK] New Newsletter Subscriber: ${email}`,
        html: emailHtml,
      });
    }

    if (result.error) {
      // The provider's error stays in the server log; the visitor gets a generic message.
      console.error("Resend error:", safeErrorMessage(result.error.message));
      return NextResponse.json({ error: "Could not process the subscription. Please try again later." }, { status: 500 });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Newsletter API error:", safeErrorMessage(error));
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
