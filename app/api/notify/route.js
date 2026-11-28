// Replace the console.log with your provider (Resend, Mailchimp, Sanity, a DB, etc.)
export async function POST(request) {
  const { email } = await request.json().catch(() => ({}));
  const valid = typeof email === "string" && /^\S+@\S+\.\S+$/.test(email);
  if (!valid) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  console.log("[sukhive] waitlist signup:", email);
  return Response.json({ ok: true });
}
