import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { programmes } from "@/data/programmes";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Programmes",
  description:
    "Learn about The Parent's Playbook and Quarterly Outreach programmes from Cedars Special Needs Consult.",
  ...canonicalMetadata("/programmes"),
};

export default function ProgrammesPage() {
  return (
    <div className="content-page">
      <section className="content-page-hero">
        <Container>
          <p className="eyebrow">Programmes</p>
          <h1>Learning and connection for families and communities.</h1>
          <p>
            Explore Cedars’ programme descriptions. Dates, speakers, locations
            and registration details are shared when confirmed.
          </p>
        </Container>
      </section>

      <section className="home-section programme-index-section">
        <Container>
          <SectionHeading
            eyebrow="Cedars programmes"
            title="Explore the programmes"
            description="Ask Cedars for current information about upcoming editions and outreach activities."
          />
          <div className="programme-grid">
            {programmes.map((programme) => (
              <article className="programme-card" key={programme.slug}>
                <p className="programme-kicker">{programme.kind}</p>
                <h2>{programme.title}</h2>
                <p>{programme.summary}</p>
                <Link
                  className="card-link"
                  href={`/programmes/${programme.slug}`}
                >
                  Read about this programme <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
          <p className="programme-disclaimer">
            No event-specific dates or registration links are published here
            until Cedars confirms them.
          </p>
        </Container>
      </section>
    </div>
  );
}

