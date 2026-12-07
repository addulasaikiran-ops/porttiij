import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";
const requests = new Map<string, number[]>();
const idempotency = new Map<string, number>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function clean(value: unknown) { return typeof value === "string" ? value.trim() : ""; }
function validEmail(value: string) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value); }

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = clean(body.name);
    const email = clean(body.email);
    const message = clean(body.message);
    const key = clean(body.idempotencyKey);
    if (name.length < 2) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    if (name.length > 100) return NextResponse.json({ error: "Name must be 100 characters or fewer." }, { status: 400 });
    if (!validEmail(email)) return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
    if (email.length > 200) return NextResponse.json({ error: "Email must be 200 characters or fewer." }, { status: 400 });
    if (message.length < 10) return NextResponse.json({ error: "Please write a message of at least 10 characters." }, { status: 400 });
    if (message.length > 5000) return NextResponse.json({ error: "Message must be 5000 characters or fewer." }, { status: 400 });
    if (!key || key.length > 160) return NextResponse.json({ error: "A valid idempotency key is required." }, { status: 400 });

    const now = Date.now();
    for (const [k, expires] of idempotency) if (expires <= now) idempotency.delete(k);
    if (idempotency.has(key)) return NextResponse.json({ data: { ok: true } });

    const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    const ip = forwarded || request.headers.get("x-real-ip") || "unknown";
    const recent = (requests.get(ip) || []).filter(t => now - t < WINDOW_MS);
    if (recent.length >= MAX_REQUESTS) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
    recent.push(now);
    requests.set(ip, recent);
    idempotency.set(key, now + 24 * 60 * 60 * 1000);

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      idempotency.delete(key);
      return NextResponse.json({ error: "Contact delivery is not configured yet. Please use the email link below." }, { status: 503 });
    }
    const resend = new Resend(apiKey);
    const sent = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL || "addulasrihari@gmail.com",
      replyTo: email,
      subject: `Portfolio contact from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}\n\nReceived: ${clean(body.createdAt) || new Date().toISOString()}`
    });
    if (sent.error) {
      idempotency.delete(key);
      return NextResponse.json({ error: "Your message could not be saved. Please use the email link below." }, { status: 502 });
    }
    return NextResponse.json({ data: { ok: true } });
  } catch {
    return NextResponse.json({ error: "Your message could not be saved. Please use the email link below." }, { status: 500 });
  }
}