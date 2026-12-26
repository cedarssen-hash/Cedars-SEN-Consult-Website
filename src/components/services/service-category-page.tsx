import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { serviceCategories, type ServiceCategory } from "@/data/services";
import styles from "./services.module.css";

type ServiceCategoryPageProps = {
  category: ServiceCategory;
  heroImage?: { src: string; alt: string };
};

function renderAssessmentIcon(index: number) {
  const shared = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, focusable: false as const };
  if (index === 0) return <svg {...shared}><circle cx="12" cy="7" r="3.5" /><path d="M5 21v-2a7 7 0 0 1 14 0v2" /><path d="M8 12.5 12 15l4-2.5" /></svg>;
  if (index === 1) return <svg {...shared}><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" /><circle cx="12" cy="12" r="2.5" /><path d="M12 2v1M4.9 4.9l.7.7M19.1 4.9l-.7.7" /></svg>;
  if (index === 2) return <svg {...shared}><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H8l-4 3v-6.1A7.5 7.5 0 1 1 20 11.5Z" /><path d="M8 11h.01M12 11h.01M16 11h.01" /></svg>;
  return <svg {...shared}><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H12v18H5.5A2.5 2.5 0 0 0 3 23V5.5Z" /><path d="M21 5.5A2.5 2.5 0 0 0 18.5 3H12v18h6.5A2.5 2.5 0 0 1 21 23V5.5Z" /><path d="M7 7h2M15 7h2" /></svg>;
}

export function ServiceCategoryPage({ category, heroImage }: ServiceCategoryPageProps) {
  const isAssessment = category.id === "assessment";
  const relatedCategories = category.relatedIds
    .map((id) => serviceCategories.find((service) => service.id === id))
    .filter((service): service is ServiceCategory => Boolean(service));

  return (
    <main id="main-content">
      <section className={styles.hero}>
        <Container>
          <div className={heroImage ? styles.heroHeadingRow : undefined}>
            <div>
              <p className="eyebrow eyebrow--on-dark">Our Services · {category.title}</p>
              <h1>{category.heroTitle}</h1>
            </div>
            {heroImage && (
              <div className={styles.heroImageFrame}>
                <Image
                  className={styles.heroImage}
                  src={heroImage.src}
                  alt={heroImage.alt}
                  width={735}
                  height={490}
                  sizes="(max-width: 850px) 100vw, 32vw"
                  preload
                />
              </div>
            )}
          </div>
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
                title="Understanding the assessment pathway."
                id="assessment-information"
              />
              <div className={styles.assessmentIntro}>
                <p>Our assessment findings provide a foundation for personalised therapy, targeted educational intervention and practical recommendations for families and schools, exploring key areas of development, including physical, social, emotional, moral and intellectual development, alongside communication, behaviour and everyday functioning.</p>
              </div>
              <div className={`${styles.detailGrid} ${styles.assessmentGrid}`}>
                {category.detailSections.map((section, index) => (
                  <article className={`${styles.detailCard} ${styles.assessmentCard}`} key={section.heading}>
                    <div className={styles.assessmentCardTop}>
                      <span className={styles.assessmentIcon} aria-hidden="true">{renderAssessmentIcon(index)}</span>
                      <span className={styles.assessmentNumber}>{String(index + 1).padStart(2, "0")}</span>
                    </div>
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
            <p className="eyebrow eyebrow--on-dark">{isAssessment ? "Assessment information" : "Get in touch"}</p>
            <h2>{isAssessment ? "From Understanding to Meaningful Intervention." : "Not sure where to start?"}</h2>
            <p>{isAssessment ? "Our assessment findings guide personalised intervention, educational planning and practical recommendations to support meaningful progress." : "Speak with our team about your developmental, educational or institutional needs."}</p>
          </div>
          <ButtonLink href={category.ctaHref} className="button-link--highlight" target="_blank" rel="noreferrer">
            {category.ctaLabel}
          </ButtonLink>
        </Container>
      </section>
    </main>
  );
}
