import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getProgramme, programmes } from "@/data/programmes";
import { canonicalMetadata } from "@/lib/seo";

type ProgrammePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return programmes.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProgrammePageProps): Promise<Metadata> {
  const { slug } = await params;
  const programme = getProgramme(slug);

  return programme
    ? {
        title: programme.title,
        description: programme.summary,
        ...canonicalMetadata(`/programmes/${programme.slug}`),
      }
    : { title: "Programme not found" };
}

export default async function ProgrammeDetailPage({ params }: ProgrammePageProps) {
  const { slug } = await params;
  const programme = getProgramme(slug);

  if (!programme) {
    notFound();
  }

  return (
    <div className="content-page">
      <section className="content-page-hero">
        <Container>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/programmes">Programmes</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{programme.title}</span>
          </nav>
          <p className="eyebrow">{programme.kind}</p>
          <h1>{programme.title}</h1>
          <p>{programme.summary}</p>
          <div className="button-row">
            <ButtonLink href="/contact">Ask Cedars about this programme</ButtonLink>
            <ButtonLink href="/programmes" variant="secondary">
              All programmes
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="home-section programme-detail-section">
        <Container>
          <div className="programme-detail-layout">
            <div>
              <SectionHeading
                eyebrow="Programme information"
                title="About this programme"
                description={programme.summary}
              />
              <ul className="programme-detail-list">
                {programme.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
            <aside className="content-note-card programme-event-note">
              <p className="eyebrow">Event details</p>
              <h2>Ask Cedars for current updates.</h2>
              <p>
                No dates, speakers, locations or registration links are
                published here yet. These details will be added when confirmed.
              </p>
              <ButtonLink href="/contact">Contact Cedars</ButtonLink>
            </aside>
          </div>
        </Container>
      </section>
    </div>
  );
}

