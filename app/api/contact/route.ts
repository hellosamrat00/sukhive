/**
 * Contact / early-access form endpoint.
 *
 * TODO(Resend): to email submissions, `npm i resend`, add RESEND_API_KEY and CONTACT_TO_EMAIL
 * to .env.local, then replace the console.info below with:
 *
 *   import { Resend } from "resend";
 *   const resend = new Resend(process.env.RESEND_API_KEY);
 *   const { error } = await resend.emails.send({
 *     from: "Sukhive <hello@your-verified-domain.com>",
 *     to: process.env.CONTACT_TO_EMAIL!,
 *     replyTo: data.email,
 *     subject: `New enquiry from ${data.name}`,
 *     text: Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n"),
 *   });
 *   if (error) return Response.json({ ok: false, error: "Could not send right now." }, { status: 502 });
 */

import { validateContact } from "@/lib/contact";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill the hidden "company" field
  if (body && typeof body === "object" && (body as Record<string, unknown>).company) {
    return Response.json({ ok: true });
  }

  const data = validateContact(body);
  if (typeof data === "string") return Response.json({ ok: false, error: data }, { status: 400 });

  console.info("[contact] new enquiry", { name: data.name, email: data.email, interest: data.interest });
  return Response.json({ ok: true });
}
