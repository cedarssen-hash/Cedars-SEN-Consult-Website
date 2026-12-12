"use client";

import { useState } from "react";
import Link from "next/link";
import { createWhatsAppHref, serviceCategories } from "@/data/services";
import styles from "./services.module.css";

const audiencePathways = [
  {
    title: "Parents & Caregivers",
    description: "Access personalised assessments, therapy, educational interventions and practical parental support to help your child overcome developmental, behavioural and learning barriers.",
    serviceIds: ["therapy-intervention", "assessment", "pmt-workshops", "inclusion-consulting-iep"],
    cta: "Ask about support for my child",
    enquiry: "support for my child",
  },
  {
    title: "Schools & Educational Institutions",
    description: "Strengthen your school's capacity to support learners with Special Educational Needs through professional consultancy, school retainers, individualised educational planning and staff capacity development.",
    serviceIds: ["inclusion-consulting-iep", "assessment", "therapy-intervention"],
    cta: "Explore school solutions",
    enquiry: "school inclusion support",
  },
  {
    title: "Hospitals & Medical Professionals",
    description: "Explore professional referral opportunities and coordinated therapeutic, developmental and educational interventions that complement medical care.",
    serviceIds: ["assessment", "therapy-intervention", "pmt-workshops", "inclusion-consulting-iep"],
    cta: "Ask about professional referrals",
    enquiry: "professional referral support",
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

export function ServicesExplorer() {
  const [selectedId, setSelectedId] = useState("all");
  const visibleCategories = selectedId === "all"
    ? serviceCategories
    : serviceCategories.filter((category) => category.id === selectedId);

  return (
    <>
      <div className={styles.filterPanel}>
        <label htmlFor="service-category-filter">Select a Service Category</label>
        <select
          id="service-category-filter"
          value={selectedId}
          onChange={(event) => setSelectedId(event.target.value)}
        >
          <option value="all">All Services</option>
          {serviceCategories.map((category) => (
            <option key={category.id} value={category.id}>{category.title}</option>
          ))}
        </select>
        <p aria-live="polite">
          {selectedId === "all"
            ? "Showing all four service categories."
            : "Showing " + (visibleCategories[0]?.title ?? "selected service category") + "."}
        </p>
      </div>

      <div className={styles.serviceGrid}>
        {visibleCategories.map((category) => (
          <article className={styles.serviceCard} id={"category-" + category.id} key={category.id}>
            <p className={styles.serviceNumber}>{category.number}</p>
            <h3>{category.title}</h3>
            <p className={styles.serviceDescription}>{category.fullDescription}</p>
            <ul className={styles.serviceOfferings}>
              {category.offerings.map((offering) => (
                <li key={offering.id}>
                  <Link href={offering.href}>{offering.name}</Link>
                </li>
              ))}
            </ul>
            <Link className={styles.serviceCta} href={category.route}>
              Explore {category.title} <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </div>

      <section className={styles.pathways} aria-labelledby="audience-pathways-title">
        <div className={styles.sectionIntro}>
          <p className="eyebrow">Audience pathways</p>
          <h2 id="audience-pathways-title">Find the right support for you.</h2>
          <p>Whether you are seeking support for your child, strengthening your school&apos;s inclusive education practices or exploring professional referral opportunities, Cedars provides services tailored to your needs.</p>
        </div>
        <div className={styles.pathwayGrid}>
          {audiencePathways.map((pathway) => (
            <article className={styles.pathwayCard} key={pathway.title}>
              <h3>{pathway.title}</h3>
              <p>{pathway.description}</p>
              <ul>
                {pathway.serviceIds.map((id) => {
                  const service = serviceCategories.find((category) => category.id === id);
                  return service ? (
                    <li key={service.id}>
                      <Link href={service.route}>{service.title}</Link>
                    </li>
                  ) : null;
                })}
              </ul>
              <Link className={styles.pathwayCta} href={createWhatsAppHref(pathway.enquiry)} target="_blank" rel="noreferrer">
                {pathway.cta} <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.serviceFaq} aria-labelledby="service-faq-title">
        <div className={styles.sectionIntro}>
          <p className="eyebrow">Frequently asked questions</p>
          <h2 id="service-faq-title">Helpful service information.</h2>
          <p>Find answers to common questions about our services and how to access appropriate support.</p>
        </div>
        <div className={styles.faqList}>
          {faqs.map((faq) => (
            <details className={styles.faqItem} key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
