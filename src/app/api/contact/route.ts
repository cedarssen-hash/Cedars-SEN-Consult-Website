import { NextResponse } from "next/server";

const recipient = "Cedars.sen@gmail.com";
const resendEndpoint = "https://api.resend.com/emails";
const rateLimitWindowMs = 15 * 60 * 1000;
const rateLimitMaximum = 5;
const requests = new Map<string, { count: number; resetAt: number }>();

function stringValue(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function validEmail(value: string) {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (declaredLength > 12_000) {
    return NextResponse.json({ error: "This message is too large. Please shorten it and try again." }, { status: 413 });
  }

  let parsed: unknown;
  try {
    parsed = await request.json();
  } catch {
    return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
  }
  const body = parsed as Record<string, unknown>;

  // Silently accept automated honeypot submissions without forwarding them.
  if (stringValue(body.website)) {
    return NextResponse.json({ ok: true });
  }

  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return NextResponse.json({ error: "Please submit the form from the Cedars website." }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
    }
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientIp = (forwardedFor?.split(",")[0] ?? request.headers.get("x-real-ip") ?? "").trim();
  if (clientIp) {
    const now = Date.now();
    const current = requests.get(clientIp);
    if (current && current.resetAt > now && current.count >= rateLimitMaximum) {
      return NextResponse.json({ error: "Please wait a little before sending another enquiry." }, { status: 429 });
    }
    requests.set(clientIp, current && current.resetAt > now
      ? { count: current.count + 1, resetAt: current.resetAt }
      : { count: 1, resetAt: now + rateLimitWindowMs });

    if (requests.size > 1_000) {
      for (const [key, value] of requests) {
        if (value.resetAt <= now) requests.delete(key);
      }
    }
  }

  const kind = body.kind === "institutional" ? "institutional" : body.kind === "general" ? "general" : null;
  const name = stringValue(body.name);
  const email = stringValue(body.email);
  const phone = stringValue(body.phone);
  const organisation = stringValue(body.organisation);
  const message = stringValue(body.message);

  if (body.consent !== "true") {
    return NextResponse.json({ error: "Please confirm how Cedars may use your enquiry before sending." }, { status: 400 });
  }

  if (!kind || name.length < 2 || name.length > 120 || !validEmail(email) || phone.length > 40 || message.length < 10 || message.length > 2_000) {
    return NextResponse.json({ error: "Please complete the required fields with valid information." }, { status: 400 });
  }
  if (kind === "institutional" && (organisation.length < 2 || organisation.length > 160)) {
    return NextResponse.json({ error: "Please add your school or institution name." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    return NextResponse.json({ error: "The contact form is temporarily unavailable. Please contact Cedars on WhatsApp or by phone." }, { status: 503 });
  }

  const typeLabel = kind === "institutional" ? "Institutional enquiry" : "General enquiry";
  const emailText = [
    typeLabel,
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : null,
    kind === "institutional" ? `School or institution: ${organisation}` : null,
    "",
    "Enquiry:",
    message,
  ].filter((line): line is string => line !== null).join("\n");

  try {
    const response = await fetch(resendEndpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: email,
        subject: `${typeLabel} from ${name}`,
        text: emailText,
      }),
      signal: AbortSignal.timeout(8_000),
    });

    if (!response.ok) {
      return NextResponse.json({ error: "We couldn't send your enquiry just now. Please try again or contact Cedars directly." }, { status: 502 });
    }
  } catch {
    return NextResponse.json({ error: "We couldn't send your enquiry just now. Please try again or contact Cedars directly." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
