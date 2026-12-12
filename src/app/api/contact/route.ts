import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const scope = String(body?.scope ?? "").trim();
    const message = String(body?.message ?? "").trim();
    const ndaRequired = Boolean(body?.ndaRequired);

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Name, email, and project details are required." },
        { status: 400 }
      );
    }

    const gmailUser = (process.env.GMAIL_USER ?? "").trim();
    const gmailPass = (process.env.GMAIL_APP_PASSWORD ?? "").replace(/\s+/g, "");

    if (!gmailUser || !gmailPass) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email service is not configured yet. Please reach us directly via WhatsApp or Open Gmail.",
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    await transporter.sendMail({
      from: `"a2m8r Website" <${gmailUser}>`,
      to: "teama2m8r.hello@gmail.com",
      replyTo: email,
      subject: `[a2m8r Audit] ${scope} — ${name}`,
      text: [
        `New Audit / Project Request from a2m8r.com`,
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
    const errorMessage = err instanceof Error ? err.message : String(err);
    console.error("[a2m8r Contact Error]:", errorMessage);
    return NextResponse.json(
      {
        ok: false,
        error: `User: "${(process.env.GMAIL_USER ?? "").trim()}" | PassLen: ${
          (process.env.GMAIL_APP_PASSWORD ?? "").replace(/\s+/g, "").length
        } | ${errorMessage}`,
      },
      { status: 500 }
    );
  }
}