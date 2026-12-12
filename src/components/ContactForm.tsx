"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-md border border-line bg-panel px-3 py-2.5 text-sm text-fg placeholder:text-faint focus:border-accent focus:outline-none";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error ?? "");
      }
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "Your message didn't go through. Try again in a moment.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className="rounded-md border border-line bg-panel px-4 py-3 text-sm text-soft">
        Thanks, your message was sent. I&apos;ll reply by email.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-2">
      <label className="grid gap-1.5 text-sm text-soft">
        Your email
        <input name="email" type="email" required autoComplete="email" placeholder="name@company.com" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm text-soft">
        Subject
        <input name="subject" type="text" required maxLength={150} placeholder="Hello" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm text-soft sm:col-span-2">
        Message
        <textarea name="message" required rows={5} maxLength={5000} className={`${field} resize-y`} />
      </label>
      {/* Hidden from people; bots that fill every field get dropped by the API. */}
      <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="flex items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-ink transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        {status === "error" && (
          <p role="alert" className="text-sm text-red-400">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
