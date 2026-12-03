"use client";

import { useState } from "react";
import { siteConfig } from "@/data/profile";
import { Button } from "@/components/ui/Button";

type FieldName = "name" | "email" | "message";

const limits = { name: 80, email: 120, message: 1500 };

export function ContactForm() {
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function validate(form: HTMLFormElement) {
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const next: Partial<Record<FieldName, string>> = {};

    if (name.length < 2) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Enter a valid email address.";
    }
    if (message.length < 10) {
      next.message = "Enter a message of at least 10 characters.";
    }

    return { name, email, message, next };
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const { name, email, message, next } = validate(form);
    setErrors(next);

    if (Object.keys(next).length > 0) {
      setStatus("Check the highlighted fields and try again.");
      const firstInvalid = Object.keys(next)[0];
      form.querySelector<HTMLElement>(`#contact-${firstInvalid}`)?.focus();
      return;
    }

    setSubmitting(true);
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setStatus(
      `Your email application should open with this message. It is not sent until you send it. If nothing opens, email ${siteConfig.email} directly.`
    );
    setSubmitting(false);
  }

  return (
    <form id="contact-form" onSubmit={onSubmit} noValidate className="space-y-5">
      <Field
        id="contact-name"
        name="name"
        label="Name"
        autoComplete="name"
        maxLength={limits.name}
        error={errors.name}
      />
      <Field
        id="contact-email"
        name="email"
        type="email"
        label="Email"
        autoComplete="email"
        maxLength={limits.email}
        error={errors.email}
      />
      <div>
        <label htmlFor="contact-message" className="text-sm font-medium text-content">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          maxLength={limits.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className="mt-2 w-full rounded-lg border border-stroke bg-canvas px-3 py-3 text-base text-content placeholder:text-content-subtle"
        />
        {errors.message ? (
          <p id="contact-message-error" className="mt-2 text-sm text-danger">
            {errors.message}
          </p>
        ) : null}
      </div>

      <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
        {submitting ? "Opening email…" : "Send Message"}
      </Button>

      <p role="status" aria-live="polite" className="text-sm leading-relaxed text-content-soft">
        {status}
      </p>
    </form>
  );
}

function Field({
  id,
  name,
  label,
  type = "text",
  autoComplete,
  maxLength,
  error,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  autoComplete: string;
  maxLength: number;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-content">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required
        autoComplete={autoComplete}
        maxLength={maxLength}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className="mt-2 min-h-11 w-full rounded-lg border border-stroke bg-canvas px-3 text-base text-content placeholder:text-content-subtle"
      />
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
