import { email } from "@/lib/links"
import { readMessage } from "@/lib/message"

/** Emails a contact form message through Resend. Needs RESEND_API_KEY in the Vercel project settings. */
export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY
  if (!key) return Response.json({ ok: false }, { status: 503 })

  const body = await request.json().catch(() => null)
  // People never see the "company" field, so anything in it came from a bot
  if (body?.company) return Response.json({ ok: true })

  const message = readMessage(body)
  if (!message) return Response.json({ ok: false }, { status: 400 })

  const sent = await fetch(process.env.RESEND_API_URL ?? "https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "williamdorry.com <onboarding@resend.dev>",
      to: email,
      reply_to: message.email,
      subject: `Website message from ${message.name}`,
      text: `${message.message}\n\nFrom: ${message.name}\nEmail: ${message.email}`,
    }),
  }).catch(() => null)

  if (!sent?.ok) {
    console.error("Contact form email failed", sent?.status)
    return Response.json({ ok: false }, { status: 502 })
  }
  return Response.json({ ok: true })
}
