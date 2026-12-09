"use client";

import type { FormEvent } from "react";
import type { SiteCopy } from "@/content/dictionary";
import { buttonClassName } from "./ui";

const fieldClassName =
  "mt-2 w-full rounded-field border border-hairline bg-surface px-4 text-[15px] text-text placeholder:text-text-subtle focus:border-accent focus:outline-none";

const labelClassName =
  "font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-text-mute";

export function ContactForm({
  copy,
  mailSubject,
  to,
}: {
  copy: SiteCopy["contact"]["form"];
  mailSubject: string;
  to: string;
}) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const emailAddress = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = encodeURIComponent(name ? `${mailSubject} — ${name}` : mailSubject);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${emailAddress})`);

    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClassName}>
            {copy.name}
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder={copy.namePlaceholder}
            className={`${fieldClassName} h-12`}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClassName}>
            {copy.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={copy.emailPlaceholder}
            className={`${fieldClassName} h-12`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClassName}>
          {copy.message}
        </label>
        <textarea
          id="message"
          name="message"
          required
          placeholder={copy.messagePlaceholder}
          className={`${fieldClassName} min-h-[150px] resize-y py-3`}
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className={buttonClassName("primary")}>
          {copy.submit}
        </button>
        <p className="font-mono text-[12px] text-text-subtle">{copy.note}</p>
      </div>
    </form>
  );
}
