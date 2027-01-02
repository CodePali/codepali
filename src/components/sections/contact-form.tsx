"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { contact } from "@/lib/constants";
import {
  type EnquiryErrors,
  enquiryLimits,
  parseEnquiry,
} from "@/lib/enquiry";

type Status = "idle" | "sending" | "sent" | "failed";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLHeadingElement>(null);

  // Move focus to whatever the visitor needs to read next.
  useEffect(() => {
    if (status === "sent") sentRef.current?.focus();
  }, [status]);

  useEffect(() => {
    formRef.current
      ?.querySelector<HTMLElement>("[aria-invalid='true']")
      ?.focus();
  }, [errors]);

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    const result = parseEnquiry(data);
    setErrors(result.errors);
    if (!result.valid) {
      setStatus("idle");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: data,
      });
      if (response.status === 422) {
        const body: { errors: EnquiryErrors } = await response.json();
        setErrors(body.errors);
        setStatus("idle");
        return;
      }
      setStatus(response.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div>
        <h2
          ref={sentRef}
          tabIndex={-1}
          className="text-2xl font-semibold tracking-tight outline-none"
        >
          Your message has been sent
        </h2>
        <p className="mt-3 leading-relaxed text-ink/80">
          Thank you for getting in touch. We will reply to the email address you
          gave us.
        </p>
        <Button
          variant="secondary"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      method="post"
      action="/api/contact"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6"
    >
      <Input
        label="Name"
        name="name"
        autoComplete="name"
        required
        maxLength={enquiryLimits.name}
        error={errors.name}
      />
      <Input
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        maxLength={enquiryLimits.email}
        error={errors.email}
      />
      <Textarea
        label="What do you need?"
        name="message"
        rows={6}
        required
        maxLength={enquiryLimits.message}
        error={errors.message}
      />

      {/* Bot trap: see the API route. */}
      <div hidden>
        <label htmlFor="company_url">Leave this field empty</label>
        <input
          id="company_url"
          name="company_url"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div role="alert">
        {status === "failed" && (
          <p className="rounded-xl bg-red-50 px-4 py-3 leading-relaxed text-red-800">
            Your message was not sent. Please try again, email{" "}
            <a href={`mailto:${contact.email}`} className="underline">
              {contact.email}
            </a>{" "}
            or{" "}
            <a href={contact.whatsappHref} className="underline">
              message us on WhatsApp
            </a>
            .
          </p>
        )}
      </div>

      <Button
        type="submit"
        disabled={status === "sending"}
        className="w-full sm:w-auto"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </Button>

      <p className="text-sm text-ink/80">
        We use your details only to reply to you and discuss your project. See
        our{" "}
        <Link
          href="/privacy-policy"
          className="underline underline-offset-4 hover:text-brand"
        >
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
