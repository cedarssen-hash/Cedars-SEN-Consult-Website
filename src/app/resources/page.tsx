import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { resourceCategories, resources } from "@/data/resources";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Browse Cedars Special Needs Consult resources about child development, parenting, communication, learning and inclusive education.",
  ...canonicalMetadata("/resources"),
};

export default function ResourcesPage() {
  return (
    <div className="content-page resources-page">
      <section className="content-page-hero">
        <Container>
          <p className="eyebrow">Resources</p>
          <h1>Information for families, schools and communities.</h1>
          <p>
            Explore the topics Cedars plans to cover. Articles will be added as
            they are reviewed and approved.
          </p>
        </Container>
      </section>

      <section className="home-section resources-index-section">
        <Container>
          <div className="resource-category-grid">
            {resourceCategories.map((category) => (
              <article className="resource-category-card" key={category}>
                <span className="service-number" aria-hidden="true">+</span>
                <h2>{category}</h2>
                <p>Articles in this topic will appear here when approved.</p>
              </article>
            ))}
          </div>
          {resources.length === 0 && (
            <p className="resource-empty-note">
              No articles have been published yet. Please check back later.
            </p>
          )}
        </Container>
      </section>
    </div>
  );
}

