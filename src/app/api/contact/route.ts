import { NextResponse } from "next/server";
import { validateContactSubmission } from "@/lib/contact";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return NextResponse.json({ message: "This request could not be accepted." }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Please submit the form again." }, { status: 400 });
  }

  const result = validateContactSubmission(body);
  if (!result.ok) {
    return NextResponse.json({ message: "Please review the highlighted fields.", errors: result.errors }, { status: 400 });
  }

  const { submission } = result;
  if (submission.website) return NextResponse.json({ message: "Thanks. Your enquiry has been received." });
  if (!submission.formStartedAt || Date.now() - submission.formStartedAt < 2500) {
    return NextResponse.json({ message: "Please wait a moment and submit the form again." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !from || !to) {
    return NextResponse.json(
      { message: "The enquiry form is not available yet. Please email Cedars or use WhatsApp instead." },
      { status: 503 },
    );
  }

  const lines = [
    `Website enquiry (${submission.kind})`,
    `Name: ${submission.name}`,
    `Email: ${submission.email}`,
    `Phone: ${submission.phone || "Not provided"}`,
    `Enquiry type: ${submission.enquiryType}`,
    `Service of interest: ${submission.serviceInterest}`,
    ...(submission.kind === "institutional"
      ? [`Institution: ${submission.institution}`, `Role: ${submission.role}`, `Institution type: ${submission.institutionType}`]
      : []),
    "",
    "Message:",
    submission.message,
  ];

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: submission.email,
        subject: `Website enquiry: ${submission.enquiryType}`,
        text: lines.join("\n"),
      }),
    });
    if (!response.ok) {
      return NextResponse.json({ message: "Cedars could not receive the enquiry just now. Please use email or WhatsApp instead." }, { status: 502 });
    }
    return NextResponse.json({ message: "Thank you. Your enquiry has been sent to Cedars." });
  } catch {
    return NextResponse.json({ message: "Cedars could not receive the enquiry just now. Please use email or WhatsApp instead." }, { status: 502 });
  }
}

