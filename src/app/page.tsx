import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { serviceCategories } from "@/data/services";

export const metadata: Metadata = {
  title: "Every Child Is Unique. Every Child Deserves the Opportunity to Thrive.",
  description: "Professional assessment, developmental and educational support for children, families, schools and healthcare professionals in Ilorin, Nigeria.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Every Child Is Unique. Every Child Deserves the Opportunity to Thrive.",
    description: "Professional assessment, developmental and educational support for children, families, schools and healthcare professionals in Ilorin, Nigeria.",
    url: "/",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Cedars Special Needs Consult" }],
  },
};

const whatsappUrl =
  "https://wa.me/2348135618486?text=Hello%20Cedars%20Special%20Needs%20Consult%2C%20I%20would%20like%20to%20make%20an%20enquiry.";

const audiences = [
  {
    number: "01",
    title: "Parents & Families",
    description:
      "Learn about assessment, therapy, parent learning and support options for your family.",
    href: "/who-we-work-with/families",
  },
  {
    number: "02",
    title: "K–12 Schools",
    description:
      "Explore school retainers, IEP development, SEN unit setup and teacher training.",
    href: "/who-we-work-with/schools",
  },
  {
    number: "03",
    title: "Hospitals & Healthcare",
    description:
      "Find information about assessment, intervention and professional referral enquiries.",
    href: "/who-we-work-with/hospitals",
  },
];

const supportSteps = [
  "Reach out",
  "Initial consultation",
  "Assessment and planning, where appropriate",
  "Intervention and support",
  "Review and ongoing guidance, where appropriate",
];

const faqs = [
  {
    question: "What services does Cedars provide?",
    answer:
      "Services are grouped into Therapy & Intervention, PMT & Workshops, Assessment, and Inclusion Consulting & IEP Development.",
  },
  {
    question: "Who can contact Cedars?",
    answer:
      "Parents and families, K–12 schools, children's hospitals and healthcare professionals can contact Cedars with an enquiry.",
  },
  {
    question: "Are programme dates available?",
    answer:
      "Programme dates, locations and registration details will be shared when they are confirmed.",
  },
  {
    question: "What should I include in an initial enquiry?",
    answer:
      "Share your contact details and a general description of what you would like to ask about. Please do not send sensitive child medical or developmental records through a general enquiry.",
  },
];

export default function HomePage() {
  return (
    <main id="main-content">
      <section className="home-hero" aria-labelledby="home-title">
        <Container>
          <div className="home-hero-grid">
            <div className="home-hero-copy">
              <p className="eyebrow eyebrow--on-dark">
                Cedars Special Needs Consult · Ilorin, Nigeria
              </p>
              <h1 id="home-title">
                Every Child Is Unique. Every Child Deserves the Opportunity to Thrive.
              </h1>
              <p className="home-hero-description">
                Cedars Special Needs Consult provides professional assessment,
                behavioural and developmental support, educational services and
                practical guidance for children, families, schools and
                healthcare institutions.
              </p>
              <div className="button-row">
                <ButtonLink href={whatsappUrl} className="button-link--highlight" target="_blank" rel="noreferrer">
                  Book a consultation
                </ButtonLink>
                <ButtonLink href="#services" variant="secondary" className="button-link--on-dark">
                  Explore our services
                </ButtonLink>
              </div>
              <p className="home-hero-note">
                Information for families, schools and healthcare professionals.
              </p>
            </div>
            <div className="hero-illustration" aria-hidden="true">
              <span className="hero-ring hero-ring--outer" />
              <span className="hero-ring hero-ring--inner" />
              <div className="hero-center">
                <span className="hero-center-dot" />
                <span>See the whole child</span>
              </div>
              <span className="hero-label hero-label--family">Families</span>
              <span className="hero-label hero-label--school">Schools</span>
              <span className="hero-label hero-label--health">Healthcare</span>
            </div>
          </div>
        </Container>
      </section>

      <section className="home-intro" aria-label="Cedars support overview">
        <Container>
          <p>
            Practical support grows through understanding, collaboration and
            attention to each learner&apos;s needs.
          </p>
          <Link className="text-link" href="/about">
            Learn about Cedars <span aria-hidden="true">→</span>
          </Link>
        </Container>
      </section>

      <section className="home-section services-section" id="services" aria-labelledby="services-title">
        <Container>
          <SectionHeading
            eyebrow="How Cedars can help"
            title="Support for children and the people around them"
            description="Explore the service areas offered by Cedars. The right next step depends on the individual and can be discussed when you get in touch."
            id="services-title"
          />
          <div className="service-grid">
            {serviceCategories.map((service) => (
              <article className="home-service-card" key={service.title}>
                <span className="home-card-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link className="card-link" href={service.route}>
                  Explore this service <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
          <p className="section-footnote">
            Specific service availability and next steps can be discussed with Cedars.
          </p>
          <p><Link className="text-link" href="/services">View all services <span aria-hidden="true">→</span></Link></p>
        </Container>
      </section>

      <section className="home-section about-section" id="about" aria-labelledby="about-title">
        <Container>
          <div className="about-layout">
            <div className="about-copy">
              <p className="eyebrow">About Cedars</p>
              <h2 id="about-title">Support shaped around each child and their environment.</h2>
              <p>
                Cedars Special Needs Consult supports children and persons
                with developmental differences, learning difficulties and
                behavioural challenges.
              </p>
              <p>
                Cedars works with families, K–12 schools, children&apos;s
                hospitals and healthcare professionals to share practical
                information and support options.
              </p>
              <ButtonLink href="/about" variant="secondary">
                Learn more about Cedars
              </ButtonLink>
            </div>
            <aside className="about-note">
              <span className="about-note-mark" aria-hidden="true" />
              <p>Family-centred information. Individual needs. Support across everyday environments.</p>
            </aside>
          </div>
        </Container>
      </section>

      <section className="home-section audiences-section" id="audiences" aria-labelledby="audiences-title">
        <Container>
          <SectionHeading
            eyebrow="Who we work with"
            title="Find information for your role"
            description="Choose a starting point to explore information relevant to you."
            id="audiences-title"
          />
          <div className="audience-grid">
            {audiences.map((audience) => (
              <article className="audience-card" key={audience.title}>
                <span className="audience-accent" aria-hidden="true">{audience.number}</span>
                <h3>{audience.title}</h3>
                <p>{audience.description}</p>
                <Link className="card-link" href={audience.href}>
                  Explore this pathway <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="home-section support-section" id="how-support-works" aria-labelledby="support-title">
        <Container>
          <SectionHeading
            eyebrow="Getting started"
            title="A possible path to support"
            description="Every situation is different. These are steps that may be discussed when you contact Cedars."
            id="support-title"
          />
          <ol className="support-steps">
            {supportSteps.map((step, index) => (
              <li className="support-step" key={step}>
                <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="home-section programmes-section" id="programmes" aria-labelledby="programmes-title">
        <Container>
          <SectionHeading
            eyebrow="Programmes"
            title="Learning and connection for families and communities"
            description="Cedars shares programme information as details are confirmed."
            id="programmes-title"
          />
          <div className="programme-grid">
            <article className="programme-card programme-card--playbook">
              <p className="programme-kicker">Parent learning</p>
              <h3>The Parent&apos;s Playbook</h3>
              <p>
                A parent-focused webinar programme about child development,
                behaviour, parenting and related topics.
              </p>
              <Link className="card-link" href="/programmes/parents-playbook">
                Learn about the programme <span aria-hidden="true">→</span>
              </Link>
            </article>
            <article className="programme-card programme-card--outreach">
              <p className="programme-kicker">Community awareness</p>
              <h3>Quarterly Outreach</h3>
              <p>
                An awareness and community outreach initiative offering
                information and free consultation opportunities.
              </p>
              <Link className="card-link" href="/programmes/quarterly-outreach">
                Learn about the programme <span aria-hidden="true">→</span>
              </Link>
            </article>
          </div>
          <p><Link className="text-link" href="/programmes">View all programmes <span aria-hidden="true">→</span></Link></p>
          <p className="programme-disclaimer">
            Dates, locations, eligibility and registration details will be shared after they are confirmed.
          </p>
        </Container>
      </section>

      <section className="home-section faq-section" id="faqs" aria-labelledby="faqs-title">
        <Container>
          <div className="faq-layout">
            <div className="faq-intro">
              <SectionHeading
                eyebrow="Frequently asked questions"
                title="A few helpful things to know"
                id="faqs-title"
              />
              <p>For questions about a specific service or how to begin, contact Cedars directly.</p>
              <ButtonLink href={whatsappUrl} target="_blank" rel="noreferrer">
                Ask Cedars
              </ButtonLink>
              <p><Link className="text-link" href="/faqs">View all FAQs <span aria-hidden="true">→</span></Link></p>
            </div>
            <div className="faq-list">
              {faqs.map((faq) => (
                <details className="faq-item" key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="home-contact-section" id="contact" aria-labelledby="contact-title">
        <Container>
          <div className="contact-card">
            <div className="contact-copy">
              <p className="eyebrow eyebrow--on-dark">Get in touch</p>
              <h2 id="contact-title">Start with a conversation.</h2>
              <p>Ask about services, consultations or support for your school or institution.</p>
              <address>
                Suite 3, Legislative Arcade, Irewolede, New Yidi Road,
                Ilorin, Kwara State, Nigeria
              </address>
            </div>
            <div className="contact-actions">
              <ButtonLink href={whatsappUrl} className="button-link--highlight" target="_blank" rel="noreferrer">
                Chat on WhatsApp
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary">More ways to contact us</ButtonLink>
              <a className="contact-phone" href="tel:+2348135618486">+234 813 561 8486</a>
              <a className="contact-email" href="mailto:Cedars.sen@gmail.com">Cedars.sen@gmail.com</a>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
