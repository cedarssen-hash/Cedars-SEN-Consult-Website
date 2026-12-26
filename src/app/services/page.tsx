import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServicesExplorer } from "@/components/services/services-explorer";
import { consultationBookingUrl, createWhatsAppHref } from "@/data/services";
import styles from "@/components/services/services.module.css";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore Cedars' therapeutic, educational and consultancy services for families, schools and healthcare professionals.",
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    title: "Services",
    description: "Explore Cedars' therapeutic, educational and consultancy services for families, schools and healthcare professionals.",
    url: "/services",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Cedars Special Needs Consult" }],
  },
};

export default function ServicesPage() {
  return (
    <main id="main-content">
      <section className={styles.hero}>
        <Container>
          <p className="eyebrow eyebrow--on-dark">Our Services</p>
          <h1>Personalised Support. Meaningful Progress. Inclusive Opportunities.</h1>
          <p className={styles.heroDescription}>
            We provide integrated therapeutic, educational and consultancy services designed to address developmental, behavioural and learning needs across homes, schools and healthcare settings.
            Our services are organised into four core categories, enabling individuals, families, educational institutions and healthcare professionals to access the support that best meets their needs.
          </p>
          <div className={styles.heroActions}>
            <ButtonLink href={consultationBookingUrl} className="button-link--highlight" target="_blank" rel="noreferrer">
              Schedule a Consultation
            </ButtonLink>
            <a className={styles.heroLink} href="#all-services">Explore Our Services</a>
          </div>
        </Container>
      </section>

      <section className={styles.pageSection} id="all-services" aria-labelledby="services-overview-title">
        <Container>
          <SectionHeading
            eyebrow="Explore our services"
            title="Find support by service category."
            description="Discover therapeutic, educational and consultancy services and find the support that best meets your needs."
            id="services-overview-title"
          />
          <ServicesExplorer />
        </Container>
      </section>

      <section className={styles.finalCta}>
        <Container>
          <div>
            <p className="eyebrow eyebrow--on-dark">Get started</p>
            <h2>Not sure where to start?</h2>
            <p>Finding the right support begins with understanding your unique needs.</p>
          </div>
          <ButtonLink href={createWhatsAppHref("a consultation")} className="button-link--highlight" target="_blank" rel="noreferrer">
            Contact Cedars
          </ButtonLink>
        </Container>
      </section>
    </main>
  );
}
