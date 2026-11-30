import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy Notice (Draft)",
  description: "Draft privacy notice for Cedars Special Needs Consult, prepared for review before publication.",
  robots: { index: false, follow: false },
  ...canonicalMetadata("/privacy-policy"),
};

export default function PrivacyPolicyPage() {
  return (
    <div className="content-page privacy-page">
      <section className="content-page-hero">
        <Container>
          <p className="eyebrow">Privacy</p>
          <h1>Privacy notice</h1>
          <p>This draft explains the information the current website forms ask for and how an enquiry is sent.</p>
        </Container>
      </section>

      <section className="home-section privacy-content-section">
        <Container>
          <div className="privacy-draft-banner" role="note">
            Draft for Cedars review. This notice is not approved for publication. Cedars should confirm the wording and handling practices with an appropriate privacy adviser before launch.
          </div>
          <div className="privacy-copy">
            <h2>Information you may provide</h2>
            <p>
              The general enquiry form asks for your name, email address,
              optional phone number, enquiry type, service or support area,
              message and agreement to be contacted. The institution form also
              asks for institution name, role and institution type.
            </p>
            <p>
              The forms do not ask for a child’s medical or developmental
              records. Please do not include sensitive records or private
              details about a child in a general enquiry.
            </p>

            <h2>How an enquiry is handled</h2>
            <p>
              When the email service is configured, form details are sent to
              Cedars at Cedars.sen@gmail.com through the website’s email
              delivery provider so Cedars can respond. The website code does
              not save enquiries in a website database. The email provider and
              hosting provider may handle information as part of delivering
              their services; Cedars must confirm their settings and applicable
              retention practices before publication.
            </p>
            <p>
              If email delivery is unavailable, the form asks you to contact
              Cedars by email or WhatsApp instead. Those services have their
              own privacy terms and settings.
            </p>

            <h2>Your questions</h2>
            <p>
              For questions about an enquiry or this draft notice, contact
              Cedars at <a href="mailto:Cedars.sen@gmail.com">Cedars.sen@gmail.com</a>.
            </p>

            <p className="privacy-last-reviewed">Draft prepared 28 November 2026. Review and approval date to be added by Cedars.</p>
          </div>
        </Container>
      </section>
    </div>
  );
}

