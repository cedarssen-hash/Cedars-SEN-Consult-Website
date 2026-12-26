"use client";

import { useState } from "react";
import { ContactForm } from "@/components/contact/contact-form";
import { Container } from "@/components/ui/container";
import styles from "./consultation-flow.module.css";

type InquiryKind = "general" | "institutional";

const content = {
  general: {
    formLabel: "General enquiry",
    formTitle: "Ask about support.",
    formDescription: "Share a few details and Cedars will follow up. Please do not include sensitive child medical or developmental records.",
    journeyTitle: "Your Journey to the Right Support.",
    journeyDescription: "Taking the first step is simple. Here is what to expect after submitting your enquiry.",
    steps: [
      ["Submit Your Enquiry", "Complete the enquiry form and briefly tell us about your concerns or support needs."],
      ["We Contact You", "Our team will contact you, usually within one working day, to discuss your enquiry, answer your questions and arrange a consultation."],
      ["Your Initial Consultation", "Spend approximately one hour with our specialist to discuss your concerns, understand your child's unique needs and explore appropriate support options."],
      ["Your Next Steps", "We recommend a clear pathway forward, which may include a comprehensive assessment, personalised therapy, targeted educational intervention or parent management training."],
    ],
    includesTitle: "What to Expect from Your Consultation.",
    includesDescription: "A dedicated opportunity to discuss your concerns, gain professional insight and identify the most appropriate next steps.",
    includes: [
      "Detailed discussion of your concerns",
      "Initial observation of your child where appropriate",
      "Professional insights into developmental, behavioural and learning needs",
      "Practical guidance for parents and caregivers",
      "Recommendations for appropriate assessment and intervention",
      "A clear pathway for further support",
    ],
  },
  institutional: {
    formLabel: "Schools and institutions",
    formTitle: "Discuss institutional support.",
    formDescription: "Ask about school services, staff training, inclusion consultancy or professional referrals.",
    journeyTitle: "Your Journey Towards Inclusive Education.",
    journeyDescription: "We work with your institution to understand its unique challenges and develop practical, sustainable solutions.",
    steps: [
      ["Submit Your Enquiry", "Tell us about your institution, its challenges and the professional support you require."],
      ["We Contact You", "Our team will contact you to discuss your institutional needs and arrange an initial consultation."],
      ["Institutional Consultation", "We discuss your existing support systems, challenges, institutional objectives and opportunities for strengthening inclusive practices."],
      ["Tailored Support Plan", "Based on your institution's needs, we recommend an appropriate pathway, which may include a school needs analysis, SEN consultancy, IEP development, SEN unit setup, staff training or ongoing professional support."],
    ],
    includesTitle: "What Your Institutional Consultation Includes.",
    includesDescription: "A focused professional discussion to understand your institution's needs and identify practical solutions for strengthening inclusive education and developmental support.",
    includes: [
      "Understanding your institution's SEN and inclusion needs",
      "Discussion of existing educational support systems",
      "Identification of learning and behavioural support challenges",
      "Guidance on inclusive education",
      "Recommendations for institutional support and staff development",
      "A proposed professional collaboration pathway",
    ],
  },
} as const;

export function ConsultationFlow() {
  const [kind, setKind] = useState<InquiryKind>("general");
  const selected = content[kind];
  const selectionAnnouncement = kind === "general" ? "Showing the family and individual support enquiry form and consultation guidance." : "Showing the schools and institutions enquiry form and consultation guidance.";

  return (
    <section className={styles.flow} aria-label="Choose an enquiry and learn what to expect">
      <Container>
        <fieldset className={styles.selector}>
          <legend>What would you like to enquire about?</legend>
          <label className={styles.option}>
            <input type="radio" name="inquiry-kind" value="general" checked={kind === "general"} onChange={() => setKind("general")} />
            <span>Family and individual support</span>
          </label>
          <label className={styles.option}>
            <input type="radio" name="inquiry-kind" value="institutional" checked={kind === "institutional"} onChange={() => setKind("institutional")} />
            <span>Schools and institutions</span>
          </label>
        </fieldset>
        <p className={styles.visuallyHidden} role="status" aria-live="polite">{selectionAnnouncement}</p>

        <section className={styles.formPanel} aria-labelledby="consultation-form-title">
          <p className={styles.kicker}>{selected.formLabel}</p>
          <h2 id="consultation-form-title">{selected.formTitle}</h2>
          <p className={styles.intro}>{selected.formDescription}</p>
          <ContactForm kind={kind} />
        </section>

        <section className={styles.journey} aria-labelledby="journey-title">
          <p className={styles.kicker}>What happens next?</p>
          <h2 id="journey-title">{selected.journeyTitle}</h2>
          <p className={styles.intro}>{selected.journeyDescription}</p>
          <ol className={styles.steps}>
            {selected.steps.map(([title, description], index) => (
              <li className={styles.step} key={title}>
                <span className={styles.stepNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.includes} aria-labelledby="includes-title">
          <div className={styles.includesHeading}>
            <h2 id="includes-title">{selected.includesTitle}</h2>
            <p>{selected.includesDescription}</p>
          </div>
          <ul className={styles.includesList}>
            {selected.includes.map((item) => (
              <li key={item}><span aria-hidden="true">✓</span>{item}</li>
            ))}
          </ul>
        </section>
      </Container>
    </section>
  );
}
