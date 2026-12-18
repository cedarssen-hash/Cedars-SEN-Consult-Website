import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { createWhatsAppHref } from "@/data/services";
import { resourceArticles, resourceCategories, type ResourceArticle } from "@/data/resources";
import styles from "./content.module.css";

type RouteInfo = {
  title: string;
  description: string;
  kind: "about" | "audiences" | "audience" | "programmes" | "programme" | "faqs" | "resources" | "privacy";
};

const routes: Record<string, RouteInfo> = {
  about: {
    title: "About Cedars",
    description: "Learn about Cedars Special Needs Consult, its mission and its approach to supporting children and individuals with Special Educational Needs.",
    kind: "about",
  },
  "who-we-work-with": {
    title: "Empowering Families. Enabling Inclusive Education. Advancing Developmental Care.",
    description: "We help families understand and support their child's unique needs, equip schools to create inclusive learning environments where every learner can thrive, and partner with healthcare professionals to deliver comprehensive interventions for children and individuals with special needs.",
    kind: "audiences",
  },
  "who-we-work-with/families": {
    title: "Parents and Families",
    description: "Explore information about assessment, therapy, parent learning and support options for your family.",
    kind: "audience",
  },
  "who-we-work-with/schools": {
    title: "Schools",
    description: "Explore SEN consultancy, school retainers, IEP development and staff capacity support for K–12 schools.",
    kind: "audience",
  },
  "who-we-work-with/hospitals": {
    title: "Hospitals and Healthcare",
    description: "Information for children's hospitals and healthcare professionals exploring referrals and coordinated support.",
    kind: "audience",
  },
  programmes: {
    title: "Programmes",
    description: "Explore The Parent's Playbook and Quarterly Outreach programmes from Cedars Special Needs Consult.",
    kind: "programmes",
  },
  "programmes/parents-playbook": {
    title: "The Parent's Playbook",
    description: "A parent-focused webinar programme about child development, behaviour, parenting and related topics.",
    kind: "programme",
  },
  "programmes/quarterly-outreach": {
    title: "Quarterly Outreach",
    description: "An awareness and community outreach initiative offering information and free consultation opportunities.",
    kind: "programme",
  },
  resources: {
    title: "Resources",
    description: "Practical information for families, educators and professionals. New articles will be added after review.",
    kind: "resources",
  },
  "privacy-policy": {
    title: "Privacy Policy",
    description: # Privacy Policy

**Last updated:** [Insert publication date]

At Cedars Special Needs Consult, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use and protect information when you visit our website or engage with us through our online services.

## 1. Information We Collect

When you visit our website, submit an enquiry, request a consultation or contact our team, we may collect the following information:

- Full name.
- Email address.
- Telephone number.
- Professional designation or occupation.
- School or organisation details, where applicable.
- Service interests and enquiry details.
- Information you voluntarily provide through our website forms.

We may also collect technical information, such as your IP address, browser type, device information and website usage data, to support website functionality and security.

## 2. How We Use Your Information

We use the information collected through our website to:

- Respond to enquiries and provide information about our services.
- Process consultation and appointment requests.
- Respond to school consultancy and institutional enquiries.
- Facilitate professional referral enquiries from healthcare practitioners.
- Manage registrations for workshops, webinars and outreach programmes.
- Improve our website functionality and user experience.
- Maintain website security and prevent misuse.
- Comply with applicable legal and regulatory obligations.

We process personal information on appropriate lawful grounds in accordance with the Nigeria Data Protection Act 2023, including consent, responding to service requests, legitimate interests and legal obligations, where applicable.

## 3. Children's Privacy and Sensitive Information

As an organisation supporting children and individuals with special educational needs, we recognise the importance of protecting children's privacy and sensitive personal information.

Our website enquiry forms are intended for parents, guardians, caregivers, educators, healthcare professionals and other authorised adults.

Please do not submit confidential medical records, diagnostic reports, assessment documents or detailed personal information about a child through our general website forms.

Where such information is required for assessment or intervention services, our team will provide guidance on an appropriate method of submission.

Information collected during formal assessments, therapy and educational interventions is subject to separate privacy and confidentiality arrangements.

## 4. Information Sharing

We do not sell or rent your personal information.

We may share information with authorised personnel and trusted third-party service providers where necessary to operate our website, respond to enquiries or deliver requested services.

These may include website hosting, email delivery, communication and event registration service providers.

We may also disclose information where required by law or necessary to protect the rights, safety and welfare of individuals.

Where service providers process personal information outside Nigeria, applicable data protection requirements and safeguards will apply.

## 5. Cookies and Website Analytics

Our website may use cookies and similar technologies to:

- Support essential website functionality.
- Remember user preferences.
- Understand website usage.
- Improve website performance and user experience.

Where non-essential cookies are used and consent is required, we will request your consent before activating them.

You may manage your cookie preferences through available website controls or your browser settings.

## 6. Third-Party Links

Our website may contain links to external platforms, including WhatsApp, Instagram, LinkedIn, X (formerly Twitter) and event registration platforms.

These platforms operate under their own privacy policies. We encourage you to review their privacy practices before providing personal information.

## 7. Marketing and Communications

Where you have provided appropriate consent, we may send you information about our services, educational resources, webinars, workshops and community outreach programmes.

You may opt out of promotional communications at any time by contacting us or using an available unsubscribe option.

## 8. Data Security and Retention

We take reasonable technical and organisational measures to protect your personal information against unauthorised access, disclosure, misuse and loss.

Personal information collected through our website is retained only for as long as necessary to fulfil the purpose for which it was collected, respond to your requests and comply with applicable legal obligations.

While we take reasonable precautions, no method of electronic transmission or storage is completely secure.

## 9. Your Privacy Rights

In accordance with the Nigeria Data Protection Act 2023, you have the right, subject to applicable legal conditions, to:

- Request access to your personal information.
- Request correction of inaccurate or incomplete information.
- Request deletion of your personal information.
- Object to or request restrictions on certain processing activities.
- Request data portability, where applicable.
- Withdraw consent where processing is based on consent.
- Exercise applicable rights concerning automated decision-making.
- Lodge a complaint with the Nigeria Data Protection Commission (NDPC).

To exercise any of these rights, please contact us using the details below.

## 10. Changes to This Privacy Policy

We may update this Privacy Policy periodically to reflect changes to our website, services or applicable legal requirements.

Any updates will be published on this page with a revised date.

## 11. Contact Us

If you have questions, concerns or requests regarding this Privacy Policy or the handling of your personal information, please contact us.

**Cedars Special Needs Consult**

Ilorin, Kwara State, Nigeria.

**Email:** cedars.sen@gmail.com

**Telephone:** +234 813 561 8486

You may also contact the Nigeria Data Protection Commission at [www.ndpc.gov.ng](https://ndpc.gov.ng).

  },
  faqs: {
    title: "Frequently Asked Questions",
    description: "Answers to common questions about Cedars services, assessments, parent learning, schools and getting started.",
    kind: "faqs",
  },
};

const audienceItems = [
  {
    route: "who-we-work-with/families",
    title: "Parents and Families",
    description: "Access personalised assessments, therapy, educational interventions and practical parental support for your family.",
    links: ["Therapy & Intervention", "Assessment", "PMT & Workshops"],
  },
  {
    route: "who-we-work-with/schools",
    title: "Schools (K–12)",
    description: "Explore professional SEN consultancy, school retainers, IEP development, SEN unit setup and teacher capacity development.",
    links: ["Inclusion Consulting & IEP Development", "Assessment", "Therapy & Intervention"],
  },
  {
    route: "who-we-work-with/hospitals",
    title: "Children's Hospitals and Healthcare Institutions",
    description: "Explore professional referral opportunities and coordinated therapeutic, developmental and educational interventions that complement medical care.",
    links: ["Assessment", "Therapy & Intervention", "PMT & Workshops"],
  },
];

const faqs = [
  {
    question: "How do I know which service is right for my child?",
    answer: "An initial consultation can help identify your child's developmental, behavioural or learning needs and determine the most appropriate service pathway.",
  },
  {
    question: "Does my child need an assessment before starting therapy?",
    answer: "Not necessarily. The need for an assessment depends on your child's individual needs and any relevant existing assessment findings. Our team can help determine the appropriate next step.",
  },
  {
    question: "Can parents access Parent Management Training independently of therapy?",
    answer: "Parents and caregivers can enquire directly about Parent Management Training and workshops based on their individual support needs.",
  },
  {
    question: "Does Cedars provide ongoing support for schools?",
    answer: "Cedars offers school retainers, inclusion consultancy, IEP development, SEN unit setup and teacher capacity development to support inclusive education within schools.",
  },
  {
    question: "Can healthcare professionals refer individuals to Cedars?",
    answer: "Healthcare professionals can contact Cedars through the professional referral enquiry pathway to discuss appropriate assessment, therapeutic and educational support services.",
  },
  {
    question: "How do I get started?",
    answer: "Schedule a consultation or submit an enquiry through the relevant service page. Our team will help you identify the most appropriate support pathway.",
  },
];

const programmeItems = [
  {
    route: "programmes/parents-playbook",
    title: "The Parent's Playbook",
    eyebrow: "Parent learning",
    description: "A parent-focused webinar programme about child development, behaviour, parenting and related topics.",
    detail: "The Parent's Playbook shares parent-focused learning. Programme dates, topics, speakers and registration details will be shared when confirmed.",
    upcomingEvent: null,
  },
  {
    route: "programmes/quarterly-outreach",
    title: "Quarterly Outreach",
    eyebrow: "Community awareness",
    description: "An awareness and community outreach initiative offering information and free consultation opportunities.",
    detail: "Quarterly Outreach is an awareness and community outreach initiative offering information and free consultation opportunities. The next event is listed below.",
    upcomingEvent: {
      title: "Free Family Consultation Outreach",
      date: "8–9 January 2027",
      location: "Suit 9 Legislative Arcade, Irewolede, Off Yidi Road, Ilorin, Kwara State.",
      url: "https://luma.com/1mb71vc8",
    },
  },
];

export function generateStaticParams() {
  return [
    ...Object.keys(routes).map((route) => ({ slug: route.split("/") })),
    ...resourceArticles.map((article) => ({ slug: ["resources", article.slug] })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const path = slug.join("/");
  const route = routes[path];
  const article = path.startsWith("resources/")
    ? resourceArticles.find((item) => `resources/${item.slug}` === path)
    : undefined;

  if (route) {
    return {
      title: route.title,
      description: route.description,
      alternates: { canonical: `/${path}` },
      openGraph: {
        title: route.title,
        description: route.description,
        url: `/${path}`,
        type: "website",
        images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Cedars Special Needs Consult" }],
      },
    };
  }

  if (article) {
    return {
      title: article.title,
      description: article.description,
      alternates: { canonical: `/resources/${article.slug}` },
      openGraph: {
        title: article.title,
        description: article.description,
        url: `/resources/${article.slug}`,
        type: "article",
        publishedTime: article.publishedAt,
        images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Cedars Special Needs Consult" }],
      },
    };
  }

  return { title: "Page not found", robots: { index: false, follow: false } };
}

export default async function InformationPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const path = slug.join("/");
  const route = routes[path];
  const article = path.startsWith("resources/")
    ? resourceArticles.find((item) => `resources/${item.slug}` === path)
    : undefined;
  const pageTitle = route?.title ?? article?.title;
  const pageDescription = route?.description ?? article?.description;
  if (!pageTitle || !pageDescription) notFound();

  return (
    <main id="main-content">
      <section className={styles.hero}>
        <Container>
          <p className="eyebrow eyebrow--on-dark">Cedars Special Needs Consult</p>
          <h1>{pageTitle}</h1>
          <p className={styles.heroDescription}>{pageDescription}</p>
        </Container>
      </section>
      {route?.kind === "about" && <AboutContent />}
      {route?.kind === "audiences" && <AudienceIndex />}
      {route?.kind === "audience" && <AudienceContent path={path} />}
      {route?.kind === "programmes" && <ProgrammesIndex />}
      {route?.kind === "programme" && <ProgrammeContent path={path} />}
      {route?.kind === "faqs" && <FaqContent />}
      {route?.kind === "resources" && <ResourcesIndex />}
      {route?.kind === "privacy" && <PrivacyPolicyContent />}
      {article && <ResourceArticleContent article={article} />}
    </main>
  );
}

function AboutContent() {
  const principles = [
    ["Understand", "Identify individual strengths, challenges and developmental needs."],
    ["Intervene", "Deliver personalised therapy and targeted educational support."],
    ["Empower", "Equip parents, teachers and caregivers with practical skills to support development."],
    ["Collaborate", "Build coordinated support across homes, schools and healthcare settings."],
    ["Promote Growth", "Support meaningful progress, participation and independence."],
  ];
  return (
    <>
      <section className={styles.section}>
        <Container>
          <div className={styles.prose}>
            <p className={styles.kicker}>Who we are</p>
            <h2>Support that looks at the whole learner.</h2>
            <p>Cedars Special Needs Consult is an educational and developmental intervention organisation with seven years of experience supporting children and individuals with Special Educational Needs (SEN), developmental differences, learning difficulties and behavioural challenges.</p>
            <p>We work with families, educational institutions and healthcare professionals to deliver personalised, evidence-based interventions that promote meaningful learning, development and independence.</p>
            <p>We look beyond presenting symptoms to understand the underlying developmental and learning needs of each individual, helping them overcome barriers, build essential skills and reach their full potential.</p>
          </div>
        </Container>
      </section>
      <section className={styles.sectionAlt}>
        <Container>
          <div className={styles.prose}>
            <p className={styles.kicker}>Our mission</p>
            <h2>Eliminating barriers to learning.</h2>
            <p>To eliminate barriers to learning for children and individuals with special educational needs through personalised therapy, targeted educational interventions and compassionate advocacy.</p>
          </div>
        </Container>
      </section>
      <section className={styles.section}>
        <Container>
          <div className={styles.sectionHeading}>
            <p className={styles.kicker}>Our approach</p>
            <h2>A coordinated support system around every learner.</h2>
            <p>Our approach brings together assessment, therapy, parental empowerment and inclusive education to create a coordinated support system around every learner.</p>
          </div>
          <div className={styles.cardGrid}>
            {principles.map(([title, description], index) => (
              <article className={styles.card} key={title}>
                <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <div className={styles.actions}>
            <ButtonLink href="/who-we-work-with">Who we work with</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}

function AudienceIndex() {
  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.sectionHeading}>
          <p className={styles.kicker}>Choose a starting point</p>
          <h2>The Right Support. The Right Partnership. Meaningful Progress.</h2>
          <p>We provide tailored solutions that empower families, strengthen inclusive education and support healthcare professionals in addressing developmental, behavioural and learning needs.</p>
        </div>
        <div className={styles.cardGrid}>
          {audienceItems.map((audience, index) => (
            <article className={styles.card} key={audience.route}>
              <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
              <h3>{audience.title}</h3>
              <p>{audience.description}</p>
              <Link className={styles.cardLink} href={"/" + audience.route}>Explore this pathway <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function AudienceContent({ path }: { path: string }) {
  const audience = audienceItems.find((item) => item.route === path);
  if (!audience) notFound();
  const isFamily = path.endsWith("families");
  const isSchool = path.endsWith("schools");
  const items = isFamily
    ? [
        ["Assessment", "/services/assessment"],
        ["Therapy & Intervention", "/services/therapy-intervention"],
        ["PMT & Workshops", "/services/pmt-workshops"],
        ["The Parent's Playbook", "/programmes/parents-playbook"],
      ]
    : isSchool
      ? [
          ["Inclusion Consulting & IEP Development", "/services/inclusion-consulting-iep"],
          ["Assessment", "/services/assessment"],
          ["Therapy & Intervention", "/services/therapy-intervention"],
        ]
      : [
          ["Assessment", "/services/assessment"],
          ["Therapy & Intervention", "/services/therapy-intervention"],
          ["PMT & Workshops", "/services/pmt-workshops"],
        ];
  const enquiry = isFamily ? "support for my child" : isSchool ? "school inclusion support" : "professional referral support";
  const cta = isFamily ? "Ask about support for my child" : isSchool ? "Explore school solutions" : "Ask about professional referrals";
  return (
    <>
      <section className={styles.section}>
        <Container>
          <div className={styles.prose}>
            <p className={styles.kicker}>Support options</p>
            <h2>{isFamily ? "Supporting your child's learning and development." : isSchool ? "Building inclusive learning environments." : "Partnering for integrated developmental support."}</h2>
            <p>{audience.description}</p>
            {isFamily && <p>Share your contact details and a general description of what you would like to ask about. Please do not send sensitive child medical or developmental records through a general enquiry.</p>}
            {isSchool && <p>Contact Cedars to discuss school retainers, individualised educational planning, SEN unit setup and staff capacity development.</p>}
            {!isFamily && !isSchool && <p>Healthcare professionals can contact Cedars to discuss appropriate assessment, therapeutic and educational support services that complement medical care.</p>}
          </div>
          <div className={styles.linkGrid}>
            {items.map(([label, href]) => (
              <Link className={styles.pathLink} href={href} key={href}>{label}<span aria-hidden="true">→</span></Link>
            ))}
          </div>
        </Container>
      </section>
      <section className={styles.ctaBand}>
        <Container>
          <div>
            <p className={styles.kickerLight}>Get in touch</p>
            <h2>Talk with Cedars about your needs.</h2>
            <p>Our team can help you explore the relevant service and enquiry pathway.</p>
          </div>
          <ButtonLink href={createWhatsAppHref(enquiry)} className="button-link--highlight" target="_blank" rel="noreferrer">{cta}</ButtonLink>
        </Container>
      </section>
    </>
  );
}

function ProgrammesIndex() {
  return (
    <>
      <section className={styles.section}>
        <Container>
          <div className={styles.sectionHeading}>
            <p className={styles.kicker}>Programmes</p>
            <h2>Learning and connection for families and communities.</h2>
            <p>Explore Cedars programmes and their current updates.</p>
          </div>
          <div className={styles.cardGrid}>
            {programmeItems.map((item, index) => (
              <article className={styles.card} key={item.route}>
                <p className={styles.cardEyebrow}>{item.eyebrow}</p>
                <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                {item.upcomingEvent && (
                  <div className={styles.notice}>
                    <h4>{item.upcomingEvent.title}</h4>
                    <p><strong>Date:</strong> {item.upcomingEvent.date}</p>
                    <p><strong>Location:</strong> {item.upcomingEvent.location}</p>
                    <a className={styles.cardLink} href={item.upcomingEvent.url} target="_blank" rel="noreferrer">View event and register on Luma <span aria-hidden="true">→</span></a>
                  </div>
                )}
                <Link className={styles.cardLink} href={"/" + item.route}>Programme information <span aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className={styles.sectionAlt}>
        <Container>
          <div className={styles.prose}>
            <h2>Programme updates</h2>
            <p>Upcoming topics, speakers, dates, locations, registration links and past editions will be added here as details are confirmed.</p>
          </div>
        </Container>
      </section>
    </>
  );
}

function ProgrammeContent({ path }: { path: string }) {
  const programme = programmeItems.find((item) => item.route === path);
  if (!programme) notFound();
  return (
    <>
      <section className={styles.section}>
        <Container>
          <div className={styles.prose}>
            <p className={styles.kicker}>{programme.eyebrow}</p>
            <h2>{programme.title}</h2>
            <p>{programme.detail}</p>
          </div>
          {programme.upcomingEvent ? (
            <div className={styles.notice}>
              <h3>Upcoming event: {programme.upcomingEvent.title}</h3>
              <p><strong>Date:</strong> {programme.upcomingEvent.date}</p>
              <p><strong>Location:</strong> {programme.upcomingEvent.location}</p>
              <a className={styles.cardLink} href={programme.upcomingEvent.url} target="_blank" rel="noreferrer">View event and register on Luma <span aria-hidden="true">→</span></a>
            </div>
          ) : (
            <div className={styles.notice}>
              <h3>Programme details</h3>
              <p>Dates, topics, speakers, locations and registration information will be shared once confirmed.</p>
            </div>
          )}
        </Container>
      </section>
      <section className={styles.sectionAlt}>
        <Container>
          <div className={styles.prose}>
            <h2>Related support</h2>
            <p>{path.endsWith("parents-playbook") ? "Explore Parent Management Training and workshops for parent and caregiver learning." : "Contact Cedars to ask about community awareness and outreach information."}</p>
            <div className={styles.actions}>
              {path.endsWith("parents-playbook") && <ButtonLink href="/services/pmt-workshops" variant="secondary">PMT & Workshops</ButtonLink>}
              <ButtonLink href={createWhatsAppHref(programme.title)} target="_blank" rel="noreferrer">Ask about this programme</ButtonLink>
              <Link className={styles.cardLink} href="/programmes">View all programmes <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function FaqContent() {
  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.sectionHeading}>
          <p className={styles.kicker}>Helpful information</p>
          <h2>Common questions about Cedars support.</h2>
          <p>For a question about a specific situation or service, contact Cedars directly.</p>
        </div>
        <div className={styles.faqList}>
          {faqs.map((faq) => (
            <details className={styles.faqItem} key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
        <div className={styles.actions}>
          <ButtonLink href={createWhatsAppHref("a consultation")} target="_blank" rel="noreferrer">Ask Cedars</ButtonLink>
        </div>
      </Container>
    </section>
  );
}


function ResourcesIndex() {
  return (
    <>
      <section className={styles.section}>
        <Container>
          <div className={styles.sectionHeading}>
            <p className={styles.kicker}>Resources</p>
            <h2>Practical information, shared with care.</h2>
            <p>Explore topics relevant to families, educators and professionals. Cedars will publish articles here after their content has been reviewed.</p>
          </div>
          <div className={styles.cardGrid}>
            {resourceCategories.map((category, index) => {
              const articles = resourceArticles.filter((article) => article.categoryId === category.id);
              return (
                <article className={styles.card} id={category.id} key={category.id}>
                  <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                  {articles.length > 0 ? (
                    <ul className={styles.articleList}>
                      {articles.map((article) => (
                        <li key={article.slug}>
                          <Link className={styles.cardLink} href={`/resources/${article.slug}`}>{article.title}<span aria-hidden="true">→</span></Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className={styles.resourceStatus}>Articles will be added here after review.</p>
                  )}
                </article>
              );
            })}
          </div>
        </Container>
      </section>
      <section className={styles.sectionAlt}>
        <Container>
          <div className={styles.prose}>
            <h2>Have a question?</h2>
            <p>Contact Cedars to ask about a topic or the support available for your family, school or institution.</p>
            <div className={styles.actions}>
              <ButtonLink href="/contact">Contact Cedars</ButtonLink>
              <Link className={styles.cardLink} href="/who-we-work-with">Explore who we work with<span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function ResourceArticleContent({ article }: { article: ResourceArticle }) {
  const category = resourceCategories.find((item) => item.id === article.categoryId);
  const publishedDate = new Date(article.publishedAt);
  return (
    <section className={styles.section}>
      <Container>
        <article className={styles.article}>
          <Link className={styles.cardLink} href="/resources">← All resources</Link>
          <p className={styles.kicker}>{category?.title ?? "Resource"}</p>
          <p className={styles.articleIntroduction}>{article.introduction}</p>
          <div className={styles.articleMeta}>
            <time dateTime={article.publishedAt}>{new Intl.DateTimeFormat("en-NG", { dateStyle: "long" }).format(publishedDate)}</time>
            {article.updatedAt && <span>Updated {new Intl.DateTimeFormat("en-NG", { dateStyle: "long" }).format(new Date(article.updatedAt))}</span>}
          </div>
          {article.image && (
            <Image
              className={styles.articleImage}
              src={article.image.src}
              alt={article.image.alt}
              width={article.image.width}
              height={article.image.height}
              sizes="(max-width: 760px) calc(100vw - 2.5rem), 50rem"
            />
          )}
          <div className={styles.articleBody}>
            {article.sections.map((section) => (
              <section className={styles.articleSection} key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </article>
      </Container>
    </section>
  );
}

function PrivacyPolicyContent() {
  return (
    <section className={styles.section}>
      <Container>
        <article className={styles.prose}>
          <div className={styles.privacyDraft} role="note">
            <strong>Draft for Cedars review.</strong> This notice is a working draft and needs Cedars&apos; review before it is treated as the final privacy policy.
          </div>
          <h2>Information you choose to share</h2>
          <p>The enquiry forms ask for your name, email address, a message and, optionally, your phone number. The institutional form also asks for a school or institution name. Please do not send sensitive child medical or developmental records through a general enquiry.</p>
          <h2>How enquiries are handled</h2>
          <p>When you submit a form, the information is sent through Resend to Cedars at Cedars.sen@gmail.com so the team can respond. The website does not save enquiry details in a website database. To limit spam, the form endpoint also checks the sender&apos;s network address against a short-lived in-memory rate limit; that address is not included in the enquiry email. Cedars and the services used to deliver and receive email may retain copies under their own systems and policies. Their retention periods and access practices need confirmation from Cedars.</p>
          <h2>Other ways to contact Cedars</h2>
          <p>The site also provides links to WhatsApp, phone, email and Google Maps. Choosing one of these links takes you to the relevant service or application, which handles information under its own privacy practices.</p>
          <h2>Your questions</h2>
          <p>For questions about an enquiry you have sent or this draft notice, contact Cedars using the details on the <Link href="/contact">Contact Us page</Link>.</p>
          <h2>Details to confirm before publication</h2>
          <p>Cedars should confirm the appropriate contact for privacy requests, how long enquiry emails are kept, who may access them, and any applicable legal or regulatory requirements before approving this notice.</p>
        </article>
      </Container>
    </section>
  );
}
