import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { serviceCategories, type ServiceCategory } from "@/data/services";
import styles from "./services.module.css";

type ServiceCategoryPageProps = {
  category: ServiceCategory;
};

export function ServiceCategoryPage({ category }: ServiceCategoryPageProps) {
  const relatedCategories = category.relatedIds
    .map((id) => serviceCategories.find((service) => service.id === id))
    .filter((service): service is ServiceCategory => Boolean(service));

  return (
    <main id="main-content">
      <section className={styles.hero}>
        <Container>
          <p className="eyebrow eyebrow--on-dark">Our Services · {category.title}</p>
          <h1>{category.heroTitle}</h1>
          <p className={styles.heroDescription}>{category.fullDescription}</p>
          <div className={styles.heroActions}>
            <ButtonLink href={category.ctaHref} className="button-link--highlight" target="_blank" rel="noreferrer">
              {category.ctaLabel}
            </ButtonLink>
            <Link className={styles.heroLink} href="/services">View all services</Link>
          </div>
        </Container>
      </section>

      <section className={styles.pageSection} aria-labelledby="category-offerings-title">
        <Container>
          <SectionHeading
            eyebrow="Services in this category"
            title={"Explore " + category.title} 
            id="category-offerings-title"
          />
          <div className={styles.offeringGrid}>
            {category.offerings.map((offering) => (
              <article className={styles.offeringCard} id={offering.id} key={offering.id}>
                <span aria-hidden="true" className={styles.offeringMark} />
                <h3>{offering.name}</h3>
                <p>{offering.description}</p>
              </article>
            ))}
          </div>
          {category.detailSections && (
            <div className={styles.detailSection}>
              <SectionHeading
                eyebrow="Assessment information"
                title="Understanding the assessment pathway"
                description="Assessment findings and possible next steps can be discussed directly with Cedars."
              />
              <div className={styles.detailGrid}>
                {category.detailSections.map((section) => (
                  <article className={styles.detailCard} key={section.heading}>
                    <h3>{section.heading}</h3>
                    <p>{section.body}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>

      <section className={styles.relatedSection} aria-labelledby="related-services-title">
        <Container>
          <SectionHeading
            eyebrow="You may also want to explore"
            title="Related services"
            id="related-services-title"
          />
          <div className={styles.relatedGrid}>
            {relatedCategories.map((service) => (
              <article className={styles.relatedCard} key={service.id}>
                <p className={styles.serviceNumber}>{service.number}</p>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link className={styles.serviceCta} href={service.route}>
                  Explore {service.title} <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.finalCta}>
        <Container>
          <div>
            <p className="eyebrow eyebrow--on-dark">Get in touch</p>
            <h2>Not sure where to start?</h2>
            <p>Speak with our team about your developmental, educational or institutional needs.</p>
          </div>
          <ButtonLink href={category.ctaHref} className="button-link--highlight" target="_blank" rel="noreferrer">
            {category.ctaLabel}
          </ButtonLink>
        </Container>
      </section>
    </main>
  );
}
