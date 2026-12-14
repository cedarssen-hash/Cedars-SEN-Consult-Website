import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { createWhatsAppHref } from "@/data/services";
import styles from "./content.module.css";

type RouteInfo = {
  title: string;
  description: string;
  kind: "about" | "audiences" | "audience" | "programmes" | "programme" | "faqs";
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
  return Object.keys(routes).map((route) => ({ slug: route.split("/") }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const route = routes[slug.join("/")];
  return route
    ? { title: route.title, description: route.description }
    : { title: "Page not found" };
}

export default async function InformationPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const path = slug.join("/");
  const route = routes[path];
  if (!route) notFound();

  return (
    <main id="main-content">
      <section className={styles.hero}>
        <Container>
          <p className="eyebrow eyebrow--on-dark">Cedars Special Needs Consult</p>
          <h1>{route.title}</h1>
          <p className={styles.heroDescription}>{route.description}</p>
        </Container>
      </section>
      {route.kind === "about" && <AboutContent />}
      {route.kind === "audiences" && <AudienceIndex />}
      {route.kind === "audience" && <AudienceContent path={path} />}
      {route.kind === "programmes" && <ProgrammesIndex />}
      {route.kind === "programme" && <ProgrammeContent path={path} />}
      {route.kind === "faqs" && <FaqContent />}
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
