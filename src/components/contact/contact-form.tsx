"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import styles from "./contact-form.module.css";

type InquiryKind = "general" | "institutional";

type ContactFormProps = {
  kind: InquiryKind;
};

export function ContactForm({ kind }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    setFeedback("");

    const values = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json() as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) {
        setStatus("error");
        setFeedback(result.error ?? "We couldn't send your enquiry. Please try again.");
        return;
      }
      form.reset();
      setStatus("success");
      setFeedback("Thank you. Your enquiry has been sent to Cedars.");
    } catch {
      setStatus("error");
      setFeedback("We couldn't send your enquiry. Check your connection or contact Cedars directly.");
    }
  }

  const prefix = kind === "general" ? "general" : "institutional";

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input type="hidden" name="kind" value={kind} />
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor={`website-${prefix}`}>Leave this field empty</label>
        <input id={`website-${prefix}`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={styles.fields}>
        <div className={styles.field}>
          <label htmlFor={`name-${prefix}`}>Your name <span aria-hidden="true">*</span></label>
          <input id={`name-${prefix}`} name="name" autoComplete="name" minLength={2} maxLength={120} required />
        </div>
        <div className={styles.field}>
          <label htmlFor={`email-${prefix}`}>Email address <span aria-hidden="true">*</span></label>
          <input id={`email-${prefix}`} name="email" type="email" autoComplete="email" maxLength={254} required />
        </div>
        <div className={styles.field}>
          <label htmlFor={`phone-${prefix}`}>Phone number <span className={styles.optional}>(optional)</span></label>
          <input id={`phone-${prefix}`} name="phone" type="tel" autoComplete="tel" maxLength={40} />
        </div>
        {kind === "institutional" && (
          <div className={styles.field}>
            <label htmlFor="organisation">School or institution <span aria-hidden="true">*</span></label>
            <input id="organisation" name="organisation" autoComplete="organization" minLength={2} maxLength={160} required />
          </div>
        )}
        <div className={`${styles.field} ${styles.fieldFull}`}>
          <label htmlFor={`message-${prefix}`}>How can Cedars help? <span aria-hidden="true">*</span></label>
          <textarea id={`message-${prefix}`} name="message" rows={5} minLength={10} maxLength={2000} required />
          <p className={styles.fieldHint}>Please do not include sensitive child medical or developmental records.</p>
        </div>
      </div>

      <div className={styles.consent}>
        <input id={`consent-${prefix}`} name="consent" type="checkbox" value="true" required />
        <label htmlFor={`consent-${prefix}`}>
          I agree Cedars may use the details in this enquiry to respond, as described in the <Link href="/privacy-policy">draft Privacy Policy</Link>.
        </label>
      </div>

      <button className={styles.submit} type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending enquiry…" : "Send enquiry"}
      </button>
      <p className={styles.feedback} role="status" aria-live="polite" data-error={status === "error" ? "true" : "false"}>
        {feedback}
      </p>
    </form>
  );
}
