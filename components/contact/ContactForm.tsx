"use client";

import { useState } from "react";
import { siteConfig } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";

// text-base (16px) stops iPhones zooming in when a field is tapped.
const inputStyles =
  "w-full rounded-sm border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:outline-2 focus:outline-offset-0 focus:outline-accent";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    const text = `Hi, this is ${name} (${email}).

${message}`;

    track("contact_submit");
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
    setStatus("sent");
    form.reset();
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-ink">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={inputStyles}
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-ink">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputStyles}
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-ink">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            className={inputStyles}
            placeholder="Tell us about your sketch idea..."
          />
        </div>
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center rounded-sm bg-ink px-6 py-3 text-sm font-medium tracking-wide text-cream transition-colors hover:bg-accent sm:w-auto"
        >
          Send via WhatsApp
        </button>
      </form>

      {status === "sent" ? (
        <p className="mt-4 text-sm text-accent">
          Your message is opening in WhatsApp. Prefer email? Write to {siteConfig.email}.
        </p>
      ) : null}
    </div>
  );
}