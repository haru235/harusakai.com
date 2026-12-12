import { Resend } from "resend";

// Sends contact form messages to MY_EMAIL through Resend.
// Needs RESEND_API_KEY, FROM_EMAIL (a sender on a domain verified in Resend) and MY_EMAIL.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const email = String(body.email ?? "").trim();
  const subject = String(body.subject ?? "").trim();
  const message = String(body.message ?? "").trim();

  // Honeypot field: real visitors never fill it in.
  if (body.website) {
    return Response.json({ ok: true });
  }

  if (!EMAIL.test(email) || email.length > 254) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (!subject || subject.length > 150 || !message || message.length > 5000) {
    return Response.json({ error: "Add a subject and a message." }, { status: 400 });
  }

  const { RESEND_API_KEY, FROM_EMAIL, MY_EMAIL } = process.env;
  if (!RESEND_API_KEY || !FROM_EMAIL || !MY_EMAIL) {
    console.error("Contact form: RESEND_API_KEY, FROM_EMAIL or MY_EMAIL is not set.");
    return Response.json({ error: "The contact form isn't set up yet. Reach me on LinkedIn instead." }, { status: 500 });
  }

  try {
    const resend = new Resend(RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [MY_EMAIL],
      replyTo: email,
      subject: `[harusakai.com] ${subject}`,
      text: `From: ${email}\n\n${message}`,
    });
    if (error) {
      console.error("Contact form: Resend error", error);
      return Response.json({ error: "Your message didn't go through. Try again in a moment." }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Contact form: send failed", err);
    return Response.json({ error: "Your message didn't go through. Try again in a moment." }, { status: 500 });
  }
}
