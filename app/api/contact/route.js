import { NextResponse } from 'next/server';

// Server-side contact endpoint, used when the site runs on a host with server
// functions (Vercel, Netlify). It sends the message with Resend, so no mail
// credentials are ever exposed in the browser.
//
// Required environment variables:
//   RESEND_API_KEY       API key from resend.com
//   CONTACT_TO_EMAIL     inbox that receives the messages
// Optional:
//   CONTACT_FROM_EMAIL   verified sender, defaults to Resend's onboarding sender

const TO = process.env.CONTACT_TO_EMAIL || 'ahmedramzy2012006@gmail.com';
const FROM =
  process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const clean = (value, max) =>
  typeof value === 'string' ? value.trim().slice(0, max) : '';

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'invalid_body' }, { status: 400 });
  }

  // Honeypot: real visitors never fill this in.
  if (clean(body.company, 80)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 160);
  const subject = clean(body.subject, 160);
  const message = clean(body.message, 4000);
  const type = clean(body.type, 40);

  if (!name || !subject || !message || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'invalid_fields' }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'not_configured' }, { status: 503 });
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      reply_to: email,
      subject: `[Portfolio${type ? ' / ' + type : ''}] ${subject}`,
      text: `From: ${name} <${email}>\nType: ${type || 'n/a'}\n\n${message}`,
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: 'send_failed' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
