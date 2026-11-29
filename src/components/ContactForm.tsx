"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";

/**
 * Lightweight, backend-free contact form.
 * On submit it composes a mailto: link and opens the visitor's mail
 * client prefilled — so it works on fully static hosting with no API.
 *
 * To collect submissions server-side instead, swap handleSubmit to POST
 * to a form service (e.g. Formspree) or a Next.js route handler.
 */
const TO = "aminufattah6@gmail.com";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = `Opportunity — via resume site${name ? ` (${name})` : ""}`;
    const body = `${message}\n\n— ${name}${email ? `\n${email}` : ""}`;
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  const field =
    "w-full rounded-md border border-line bg-surface-2/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint transition-colors focus:border-accent/60 focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="card p-6" aria-labelledby="contact-form-title">
      <h3 id="contact-form-title" className="text-base font-semibold text-ink">
        Send a message
      </h3>
      <p className="mt-1 text-sm text-ink-muted">
        This opens your email app with the message ready to send.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cf-name" className="text-xs font-medium text-ink-muted">
            Name
          </label>
          <input
            id="cf-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={field}
            placeholder="Your name"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cf-email" className="text-xs font-medium text-ink-muted">
            Email
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={field}
            placeholder="you@company.com"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-1.5">
        <label htmlFor="cf-message" className="text-xs font-medium text-ink-muted">
          Message
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${field} resize-y`}
          placeholder="A line about the role or project…"
        />
      </div>

      <button
        type="submit"
        className="mt-5 inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
      >
        <Send className="h-4 w-4" aria-hidden />
        Compose email
      </button>
    </form>
  );
}
