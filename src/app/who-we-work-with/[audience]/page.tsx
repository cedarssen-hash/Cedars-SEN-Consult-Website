import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { audiences, getAudience } from "@/data/audiences";
import { canonicalMetadata } from "@/lib/seo";

type AudiencePageProps = {
  params: Promise<{ audience: string }>;
};

export function generateStaticParams() {
  return audiences.map(({ slug }) => ({ audience: slug }));
}

export async function generateMetadata({ params }: AudiencePageProps): Promise<Metadata> {
  const { audience: slug } = await params;
  const audience = getAudience(slug);

  return audience
    ? {
        title: audience.title,
        description: `${audience.summary} Learn about Cedars Special Needs Consult in Ilorin.`,
        ...canonicalMetadata(`/who-we-work-with/${audience.slug}`),
      }
    : { title: "Information not found" };
}

export default async function AudienceDetailPage({ params }: AudiencePageProps) {
  const { audience: slug } = await params;
  const audience = getAudience(slug);

  if (!audience) {
    notFound();
  }

  return (
    <div className="content-page">
      <section className="content-page-hero">
        <Container>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/who-we-work-with">Who We Work With</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{audience.title}</span>
          </nav>
          <p className="eyebrow">Who we work with</p>
          <h1>{audience.title}</h1>
          <p>{audience.intro}</p>
          <div className="button-row">
            <ButtonLink href="/contact">Contact Cedars</ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              Explore services
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="home-section audience-detail-section">
        <Container>
          <SectionHeading
            eyebrow="Service areas to ask about"
            title="What would you like to know more about?"
            description="These are service areas listed by Cedars. Contact the team for current information about availability and what each service involves."
          />
          <div className="content-highlight-grid">
            {audience.areas.map((area, index) => (
              <article className="audience-index-card" key={area.title}>
                <span className="service-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2>{area.title}</h2>
                <p>{area.description}</p>
                <Link className="card-link" href="/contact">
                  Ask about this area <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
          <p className="service-privacy-note">
            Please do not send sensitive child medical or developmental records
            through a general enquiry.
          </p>
        </Container>
      </section>
    </div>
  );
}

