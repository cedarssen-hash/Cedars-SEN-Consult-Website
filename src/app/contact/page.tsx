import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { Container } from "@/components/ui/container";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact Cedars",
  description: "Contact Cedars Special Needs Consult by email, phone, WhatsApp or the enquiry forms.",
  ...canonicalMetadata("/contact"),
};

const whatsappUrl =
  "https://wa.me/2348135618486?text=Hello%20Cedars%20Special%20Needs%20Consult%2C%20I%20would%20like%20to%20make%20an%20enquiry.";

export default function ContactPage() {
  return (
    <div className="content-page contact-page">
      <section className="content-page-hero">
        <Container>
          <p className="eyebrow">Contact Cedars</p>
          <h1>Start with a conversation.</h1>
          <p>Ask about services, consultations or support for your school or institution.</p>
        </Container>
      </section>

      <section className="home-section contact-options-section">
        <Container>
          <div className="contact-options-grid">
            <a className="contact-option-card" href="mailto:Cedars.sen@gmail.com">
              <span className="eyebrow">Email</span>
              <strong>Cedars.sen@gmail.com</strong>
              <span>Send Cedars an email</span>
            </a>
            <a className="contact-option-card" href="tel:+2348135618486">
              <span className="eyebrow">Phone</span>
              <strong>+234 813 561 8486</strong>
              <span>Call Cedars</span>
            </a>
            <a className="contact-option-card" href={whatsappUrl} rel="noreferrer" target="_blank">
              <span className="eyebrow">WhatsApp</span>
              <strong>Chat with Cedars</strong>
              <span>Opens WhatsApp with a simple enquiry message</span>
            </a>
          </div>
        </Container>
      </section>

      <section className="home-section contact-forms-section">
        <Container>
          <div className="contact-forms-heading">
            <p className="eyebrow">Send an enquiry</p>
            <h2>Choose the form that fits your enquiry.</h2>
            <p>Forms ask only for contact information and the details needed to reply. Please do not send private child records.</p>
          </div>
          <div className="contact-form-grid">
            <article className="contact-form-card">
              <h3>General enquiry</h3>
              <p>For parents, caregivers and general questions.</p>
              <ContactForm kind="general" />
            </article>
            <article className="contact-form-card">
              <h3>School or healthcare enquiry</h3>
              <p>For a school, hospital or other healthcare institution.</p>
              <ContactForm kind="institutional" />
            </article>
          </div>
        </Container>
      </section>
    </div>
  );
}

