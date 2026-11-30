import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About Cedars",
  description:
    "Learn about Cedars Special Needs Consult and the children, families, schools and healthcare institutions it supports.",
  ...canonicalMetadata("/about"),
};

export default function AboutPage() {
  return (
    <div className="content-page">
      <section className="content-page-hero">
        <Container>
          <p className="eyebrow">About Cedars</p>
          <h1>Support for children and the people around them.</h1>
          <p>
            Cedars Special Needs Consult is a child-development and special-needs
            support organisation based in Ilorin, Kwara State, Nigeria.
          </p>
        </Container>
      </section>

      <section className="home-section about-content-section">
        <Container>
          <div className="content-page-columns">
            <div>
              <SectionHeading
                eyebrow="Our organisation"
                title="Who Cedars supports"
                description="Cedars supports children and persons with developmental differences, learning disabilities and behavioural challenges."
              />
              <p className="content-body">
                The organisation works with families, K–12 schools, children’s
                hospitals and healthcare institutions. Its listed services
                include assessment, behavioural and communication support,
                educational support, training and consultation.
              </p>
            </div>
            <aside className="content-note-card">
              <span className="service-number">Cedars</span>
              <h2>Based in Ilorin</h2>
              <p>Kwara State, Nigeria</p>
              <p>Ilorin, Kwara State, Nigeria</p>
            </aside>
          </div>
        </Container>
      </section>

      <section className="content-focus-section">
        <Container>
          <SectionHeading
            eyebrow="Our work"
            title="Services, education and consultation"
            description="Explore the service areas listed by Cedars and contact the team for current details."
          />
          <div className="content-highlight-grid">
            <article>
              <h3>Support for families</h3>
              <p>
                Information about assessment, therapy, Parent Management
                Training and Special Educational Needs support.
              </p>
              <Link className="card-link" href="/who-we-work-with/families">
                Information for families <span aria-hidden="true">→</span>
              </Link>
            </article>
            <article>
              <h3>Support for schools</h3>
              <p>
                Information about SEN support, teacher training, consultation
                and school consultancy.
              </p>
              <Link className="card-link" href="/who-we-work-with/schools">
                Information for schools <span aria-hidden="true">→</span>
              </Link>
            </article>
            <article>
              <h3>Healthcare institutions</h3>
              <p>
                Information about assessment, therapy, Parent Management
                Training and consultation.
              </p>
              <Link className="card-link" href="/who-we-work-with/hospitals">
                Information for healthcare <span aria-hidden="true">→</span>
              </Link>
            </article>
          </div>
        </Container>
      </section>

      <section className="content-page-cta">
        <Container>
          <h2>Would you like to learn more?</h2>
          <p>Contact Cedars to ask about the organisation and its services.</p>
          <ButtonLink href="/contact">Contact Cedars</ButtonLink>
        </Container>
      </section>
    </div>
  );
}

