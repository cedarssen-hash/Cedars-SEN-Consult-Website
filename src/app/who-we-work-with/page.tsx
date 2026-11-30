import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { audiences } from "@/data/audiences";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Who We Work With",
  description:
    "Information for families, schools, children's hospitals and healthcare institutions about Cedars Special Needs Consult.",
  ...canonicalMetadata("/who-we-work-with"),
};

export default function WhoWeWorkWithPage() {
  return (
    <div className="content-page">
      <section className="content-page-hero">
        <Container>
          <p className="eyebrow">Who we work with</p>
          <h1>Find information for your role.</h1>
          <p>
            Cedars works with families, K–12 schools, children’s hospitals and
            healthcare institutions. Choose a section to explore the relevant
            service areas.
          </p>
        </Container>
      </section>

      <section className="home-section audience-index-section">
        <Container>
          <SectionHeading
            eyebrow="Choose an audience"
            title="Information for families and institutions"
            description="The pages summarise the services listed for each audience. Contact Cedars for current scope and details."
          />
          <div className="content-highlight-grid">
            {audiences.map((audience) => (
              <article className="audience-index-card" key={audience.slug}>
                <span className="audience-accent" aria-hidden="true" />
                <h2>{audience.title}</h2>
                <p>{audience.summary}</p>
                <Link
                  className="card-link"
                  href={`/who-we-work-with/${audience.slug}`}
                >
                  Explore this information <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
          <div className="section-action">
            <ButtonLink href="/contact" variant="secondary">
              Contact Cedars
            </ButtonLink>
          </div>
        </Container>
      </section>
    </div>
  );
}

