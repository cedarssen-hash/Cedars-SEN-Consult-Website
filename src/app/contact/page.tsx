import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/contact/contact-form";
import { createWhatsAppHref } from "@/data/services";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Cedars Special Needs Consult about family support, school services, professional referrals or a consultation in Ilorin, Nigeria.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    title: "Contact Us",
    description: "Contact Cedars Special Needs Consult about family support, school services, professional referrals or a consultation in Ilorin, Nigeria.",
    url: "/contact",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Cedars Special Needs Consult" }],
  },
};

const address = "Suite 3, Legislative Arcade, Irewolede, New Yidi Road, Ilorin, Kwara State, Nigeria";
const mapQuery = encodeURIComponent(address);

export default function ContactPage() {
  return (
    <main id="main-content">
      <section className={styles.hero}>
        <Container>
          <p className="eyebrow eyebrow--on-dark">Get in touch</p>
          <h1>Start with a conversation.</h1>
          <p>Ask about a consultation, support for your family, services for your school or professional referrals.</p>
          <div className={styles.heroActions}>
            <ButtonLink href={createWhatsAppHref()} className="button-link--highlight" target="_blank" rel="noreferrer">Chat on WhatsApp</ButtonLink>
            <a href="tel:+2348135618486">Call +234 813 561 8486</a>
          </div>
        </Container>
      </section>

      <section className={styles.contactDetails}>
        <Container>
          <div className={styles.sectionHeading}>
            <p className={styles.kicker}>Contact Cedars</p>
            <h2>Choose how you would like to reach us.</h2>
            <p>Contact Cedars directly about your enquiry. Please avoid sharing sensitive child medical or developmental records through general messages.</p>
          </div>
          <div className={styles.detailsGrid}>
            <article className={styles.detailCard}>
              <p className={styles.cardLabel}>General enquiries</p>
              <h3>Ask about support.</h3>
              <p>For family enquiries, consultations and questions about services.</p>
              <div className={styles.cardActions}>
                <ButtonLink href={createWhatsAppHref("a general enquiry")} target="_blank" rel="noreferrer">WhatsApp Cedars</ButtonLink>
                <a href="mailto:Cedars.sen@gmail.com?subject=General%20enquiry">Email Cedars</a>
              </div>
            </article>
            <article className={styles.detailCard}>
              <p className={styles.cardLabel}>Schools and institutions</p>
              <h3>Discuss institutional support.</h3>
              <p>Ask about school retainers, inclusion consultancy, IEP development, staff training or professional referrals.</p>
              <div className={styles.cardActions}>
                <ButtonLink href={createWhatsAppHref("school or institutional support")} target="_blank" rel="noreferrer">WhatsApp Cedars</ButtonLink>
                <a href="mailto:Cedars.sen@gmail.com?subject=Institutional%20enquiry">Email Cedars</a>
              </div>
            </article>
          </div>
        </Container>
      </section>

      <section className={styles.formSection} aria-label="Contact enquiry forms">
        <Container>
          <div className={styles.formsGrid}>
            <section className={styles.formPanel} aria-labelledby="general-form-title">
              <p className={styles.kicker}>General enquiry</p>
              <h2 id="general-form-title">Ask about support.</h2>
              <p>Share a few details and Cedars will follow up. Please do not include sensitive child medical or developmental records.</p>
              <ContactForm kind="general" />
            </section>
            <section className={styles.formPanel} aria-labelledby="institution-form-title">
              <p className={styles.kicker}>Schools and institutions</p>
              <h2 id="institution-form-title">Discuss institutional support.</h2>
              <p>Ask about school services, staff training, inclusion consultancy or professional referrals.</p>
              <ContactForm kind="institutional" />
            </section>
          </div>
        </Container>
      </section>

      <section className={styles.locationSection}>
        <Container>
          <div className={styles.locationCard}>
            <div>
              <p className={styles.kicker}>Location</p>
              <h2>Visit Cedars in Ilorin.</h2>
              <address>{address}</address>
              <p className={styles.locationNote}>Use the confirmed address to view the location and plan directions.</p>
            </div>
            <Link className={styles.mapLink} href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noreferrer">
              Open address in Google Maps <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </Container>
      </section>

      <section className={styles.phoneBand}>
        <Container>
          <p>Prefer to call?</p>
          <a href="tel:+2348135618486">+234 813 561 8486</a>
          <span>·</span>
          <a href="mailto:Cedars.sen@gmail.com">Cedars.sen@gmail.com</a>
        </Container>
      </section>
    </main>
  );
}
