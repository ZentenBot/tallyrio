import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Simple in-memory per-IP rate limit (resets on cold start; protects against burst spam)
const recentHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60_000;
  const hits = (recentHits.get(ip) || []).filter((t) => now - t < windowMs);
  if (hits.length >= 5) return true;
  hits.push(now);
  recentHits.set(ip, hits);
  return false;
}

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many messages. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    // Honeypot bot trap
    if (body._honey) {
      return NextResponse.json({ ok: true });
    }

    const name = String(body.name || "").trim().slice(0, 120);
    const email = String(body.email || "").trim().slice(0, 160);
    const message = String(body.message || "").trim().slice(0, 5000);

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 5) {
      return NextResponse.json(
        { error: "Please provide a valid name, email address, and message (at least 5 characters)." },
        { status: 400 }
      );
    }

    const smtpUser = process.env.ZOHO_SMTP_USER || "support@tallyrio.com";
    const smtpPass = process.env.ZOHO_SMTP_PASS;
    const smtpHost = process.env.ZOHO_SMTP_HOST || "smtp.zoho.in";

    if (!smtpPass) {
      return NextResponse.json(
        { error: "Email delivery is not configured yet. Please email support@tallyrio.com directly." },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: 465,
      secure: true,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"TallyRio Contact Form" <${smtpUser}>`,
      to: smtpUser,
      replyTo: `"${name.replace(/["\r\n]/g, "")}" <${email}>`,
      subject: `[TallyRio Contact] Message from ${name.replace(/[\r\n]/g, "")}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Could not send message right now. Please email support@tallyrio.com directly." },
      { status: 500 }
    );
  }
}
