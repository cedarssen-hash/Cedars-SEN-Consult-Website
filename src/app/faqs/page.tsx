import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs } from "@/data/faqs";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Cedars Special Needs Consult, its services, programmes and how to make an enquiry.",
  ...canonicalMetadata("/faqs"),
};

export default function FaqsPage() {
  return (
    <div className="content-page">
      <section className="content-page-hero">
        <Container>
          <p className="eyebrow">FAQs</p>
          <h1>Questions about Cedars and its services.</h1>
          <p>
            These answers use the information currently supplied by Cedars. For
            details about a particular situation or service, contact Cedars
            directly.
          </p>
        </Container>
      </section>

      <section className="home-section faqs-page-section">
        <Container>
          <div className="faq-page-layout">
            <div>
              <SectionHeading
                eyebrow="Helpful information"
                title="Frequently asked questions"
              />
              <p className="faq-supporting-copy">
                If you need more information, use the contact options to ask
                Cedars.
              </p>
              <ButtonLink href="/contact" variant="secondary">
                Contact Cedars
              </ButtonLink>
            </div>
            <div className="faq-list">
              {faqs.map((faq) => (
                <details className="faq-item" key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

