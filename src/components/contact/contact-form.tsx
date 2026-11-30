"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { enquiryTypes } from "@/lib/contact";

type ContactFormProps = { kind: "general" | "institutional" };

type FormValues = {
  name: string;
  email: string;
  phone: string;
  enquiryType: string;
  serviceInterest: string;
  message: string;
  consent: boolean;
  institution: string;
  role: string;
  institutionType: string;
  website: string;
  formStartedAt: number;
};

const emptyValues = (): FormValues => ({
  name: "",
  email: "",
  phone: "",
  enquiryType: "",
  serviceInterest: "",
  message: "",
  consent: false,
  institution: "",
  role: "",
  institutionType: "",
  website: "",
  formStartedAt: Date.now(),
});

export function ContactForm({ kind }: ContactFormProps) {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const successful = notice.startsWith("Thank you.");

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});
    setNotice("");
    setBusy(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, kind }),
      });
      const result = (await response.json()) as {
        message?: string;
        errors?: Record<string, string>;
      };
      if (!response.ok) {
        setErrors(result.errors ?? {});
        setNotice(result.message ?? "Your enquiry could not be sent. Please try again or use another contact option.");
      } else {
        setNotice(result.message ?? "Thank you. Your enquiry has been sent to Cedars.");
        setValues(emptyValues());
      }
    } catch {
      setNotice("Your enquiry could not be sent. Please check your connection or use email or WhatsApp instead.");
    } finally {
      setBusy(false);
    }
  }

  const errorFor = (field: string) => errors[field];

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="contact-honeypot" aria-hidden="true">
        <label htmlFor={`${kind}-website`}>Leave this field empty</label>
        <input
          autoComplete="off"
          id={`${kind}-website`}
          name="website"
          onChange={(event) => update("website", event.target.value)}
          tabIndex={-1}
          value={values.website}
        />
      </div>

      {kind === "institutional" && (
        <>
          <label>
            Institution name
            <input autoComplete="organization" maxLength={160} onChange={(event) => update("institution", event.target.value)} required value={values.institution} />
            {errorFor("institution") && <span className="field-error">{errorFor("institution")}</span>}
          </label>
          <div className="contact-form-row">
            <label>
              Your role or position
              <input autoComplete="organization-title" maxLength={120} onChange={(event) => update("role", event.target.value)} required value={values.role} />
              {errorFor("role") && <span className="field-error">{errorFor("role")}</span>}
            </label>
            <label>
              Institution type
              <select
                onChange={(event) => {
                  const type = event.target.value;
                  update("institutionType", type);
                  update("enquiryType", type === "School" ? "School" : type === "Other" ? "Other" : "Hospital/Healthcare Professional");
                }}
                required
                value={values.institutionType}
              >
                <option value="">Choose one</option>
                <option>School</option>
                <option>Hospital or healthcare institution</option>
                <option>Other</option>
              </select>
              {errorFor("institutionType") && <span className="field-error">{errorFor("institutionType")}</span>}
            </label>
          </div>
        </>
      )}

      <label>
        Full name
        <input autoComplete="name" maxLength={120} onChange={(event) => update("name", event.target.value)} required value={values.name} />
        {errorFor("name") && <span className="field-error">{errorFor("name")}</span>}
      </label>

      <div className="contact-form-row">
        <label>
          Email address
          <input autoComplete="email" maxLength={254} onChange={(event) => update("email", event.target.value)} required type="email" value={values.email} />
          {errorFor("email") && <span className="field-error">{errorFor("email")}</span>}
        </label>
        <label>
          Phone number <span className="form-optional">(optional)</span>
          <input autoComplete="tel" maxLength={40} onChange={(event) => update("phone", event.target.value)} type="tel" value={values.phone} />
          {errorFor("phone") && <span className="field-error">{errorFor("phone")}</span>}
        </label>
      </div>

      {kind === "general" && (
        <label>
          I am enquiring as
          <select onChange={(event) => update("enquiryType", event.target.value)} required value={values.enquiryType}>
            <option value="">Choose one</option>
            {enquiryTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
          {errorFor("enquiryType") && <span className="field-error">{errorFor("enquiryType")}</span>}
        </label>
      )}

      <label>
        Service or support area
        <input maxLength={160} onChange={(event) => update("serviceInterest", event.target.value)} placeholder="For example, school SEN support" required value={values.serviceInterest} />
        {errorFor("serviceInterest") && <span className="field-error">{errorFor("serviceInterest")}</span>}
      </label>

      <label>
        How can Cedars help?
        <textarea maxLength={3000} onChange={(event) => update("message", event.target.value)} required rows={5} value={values.message} />
        {errorFor("message") && <span className="field-error">{errorFor("message")}</span>}
      </label>

      <p className="contact-form-privacy">
        Please do not include a child’s medical, developmental or other sensitive records in this message.
      </p>

      <label className="contact-consent">
        <input checked={values.consent} onChange={(event) => update("consent", event.target.checked)} required type="checkbox" />
        <span>
          I agree that Cedars may use these contact details to respond to my enquiry. Read the <Link href="/privacy-policy">privacy notice (draft)</Link>.
        </span>
      </label>
      {errorFor("consent") && <span className="field-error">{errorFor("consent")}</span>}

      <button className="button-link contact-submit" disabled={busy} type="submit">
        {busy ? "Sending…" : "Send enquiry"}
      </button>
      <p className={`contact-form-notice${successful ? " is-success" : ""}`} aria-live="polite" role="status">
        {notice}
      </p>
    </form>
  );
}

