import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const TO_EMAIL = "teama2m8r.hello@gmail.com";
const FALLBACK_MSG =
  "We couldn't send your message right now. Please email teama2m8r.hello@gmail.com or message us on WhatsApp.";

function clean(value: unknown, max: number) {
  return String(value ?? "").trim().slice(0, max);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = clean(body?.name, 120);
    const email = clean(body?.email, 200);
    const scope = clean(body?.scope, 120) || "Not specified";
    const message = clean(body?.message, 5000);
    const ndaRequired = Boolean(body?.ndaRequired);

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Name, email, and project details are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const gmailUser = (process.env.GMAIL_USER ?? "").trim();
    const gmailPass = (process.env.GMAIL_APP_PASSWORD ?? "").replace(/\s+/g, "");

    if (!gmailUser || !gmailPass) {
      console.error("[a2m8r Contact] Missing GMAIL_USER or GMAIL_APP_PASSWORD");
      return NextResponse.json(
        { ok: false, error: FALLBACK_MSG },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      requireTLS: true,
      auth: { user: gmailUser, pass: gmailPass },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });

    await transporter.sendMail({
      from: `"a2m8r Website" <${gmailUser}>`,
      to: TO_EMAIL,
      replyTo: email,
      subject: `[a2m8r Audit] ${scope} — ${name}`.replace(/[\r\n]+/g, " "),
      text: [
        `New Audit / Project Request from a2m8r`,
        ``,
        `Name: ${name}`,
        `Email: ${email}`,
        `Scope: ${scope}`,
        `Mutual NDA Requested: ${ndaRequired ? "Yes" : "No"}`,
        ``,
        `Project / Bottleneck Details:`,
        message,
      ].join("\n"),
    });

    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const e = err as { code?: string; responseCode?: number; message?: string };
    console.error("[a2m8r Contact Error]", {
      code: e?.code,
      responseCode: e?.responseCode,
      message: e?.message ?? String(err),
    });

    // Safe hint only: no emails, passwords, or SMTP details sent to the browser
    const error =
      e?.code === "EAUTH"
        ? "Email login failed on our server. Please email teama2m8r.hello@gmail.com directly."
        : FALLBACK_MSG;

    return NextResponse.json({ ok: false, error }, { status: 500 });
  }
}