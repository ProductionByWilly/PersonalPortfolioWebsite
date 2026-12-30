"use client"

import { type FormEvent, useState } from "react"
import { links } from "@/lib/links"
import { limits } from "@/lib/message"

const field =
  "mt-2 w-full rounded-lg border border-field bg-white px-4 py-3 text-base placeholder:text-soft hover:border-blue"

type Status = "idle" | "sending" | "sent" | "failed"

/** Sends through the site when email is set up; otherwise opens the visitor's email app with the message filled in. */
export default function ContactForm({ canSend }: { canSend: boolean }) {
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<Status>("idle")

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>

    if (!canSend) {
      const subject = encodeURIComponent(`Website message from ${data.name}`)
      const body = encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`)
      window.location.href = `${links.email}?subject=${subject}&body=${body}`
      return
    }

    setStatus("sending")
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).catch(() => null)

    if (response?.ok) {
      form.reset()
      setMessage("")
      setStatus("sent")
    } else {
      setStatus("failed")
    }
  }

  return (
    <form onSubmit={submit} action={links.email} method="post" encType="text/plain">
      <h3 className="text-xl font-bold">Send a message</h3>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className="block text-base font-semibold">
          Name
          <input name="name" required maxLength={limits.name} autoComplete="name" className={`${field} font-normal`} />
        </label>
        <label className="block text-base font-semibold">
          Email
          <input
            name="email"
            type="email"
            required
            maxLength={limits.email}
            autoComplete="email"
            className={`${field} font-normal`}
          />
        </label>
      </div>
      <div className="mt-5">
        <div className="flex items-baseline justify-between text-base">
          <label htmlFor="message" className="font-semibold">
            Message
          </label>
          <span className="text-soft tabular-nums">
            {message.length}/{limits.message}
          </span>
        </div>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          maxLength={limits.message}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className={`${field} block resize-y`}
        />
      </div>
      <div className="hidden" aria-hidden="true">
        <input name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <button
        disabled={status === "sending"}
        className="mt-5 min-h-12 w-full cursor-pointer rounded-lg bg-blue px-7 text-base font-semibold text-white transition-colors duration-150 hover:bg-blue-dark disabled:cursor-default disabled:opacity-70 sm:min-h-14 sm:w-auto sm:text-lg"
      >
        {!canSend ? "Open in email" : status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p role="status" className="mt-3 text-base empty:hidden">
        {status === "sent" && "Thanks, your message was sent."}
        {status === "failed" && (
          <>
            That didn&apos;t send. Please{" "}
            <a href={links.email} className="font-semibold text-blue underline underline-offset-4">
              email me
            </a>{" "}
            instead.
          </>
        )}
      </p>
    </form>
  )
}
