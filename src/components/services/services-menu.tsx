"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { createWhatsAppHref, serviceCategories } from "@/data/services";
import styles from "./services-menu.module.css";

type ServicesMenuProps = {
  mode: "desktop" | "mobile";
};

export function ServicesMenu({ mode }: ServicesMenuProps) {
  const desktopMenu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (mode !== "desktop") return;

    function closeOnOutsidePointer(event: PointerEvent) {
      if (
        desktopMenu.current &&
        !desktopMenu.current.contains(event.target as Node)
      ) {
        desktopMenu.current.open = false;
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && desktopMenu.current?.open) {
        desktopMenu.current.open = false;
        desktopMenu.current.querySelector("summary")?.focus();
      }
    }

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [mode]);

  if (mode === "mobile") {
    return (
      <details className={styles.mobileAccordion}>
        <summary>Services</summary>
        <div className={styles.mobileCategories}>
          {serviceCategories.map((category) => (
            <details className={styles.mobileCategory} key={category.id}>
              <summary>{category.title}</summary>
              <div className={styles.mobileCategoryContent}>
                <p>{category.description}</p>
                <ul>
                  {category.offerings.map((offering) => (
                    <li key={offering.id}>
                      <Link href={offering.href}>{offering.name}</Link>
                    </li>
                  ))}
                </ul>
                <Link className={styles.mobileCategoryLink} href={category.route}>
                  Explore {category.title}
                </Link>
              </div>
            </details>
          ))}
          <Link className={styles.mobileViewAll} href="/services">
            View all services
          </Link>
          <Link className={styles.mobileConsultation} href={createWhatsAppHref("a consultation")} target="_blank" rel="noreferrer">
            Not sure where to start? Schedule a consultation
          </Link>
        </div>
      </details>
    );
  }

  return (
    <details className={styles.desktopMenu} ref={desktopMenu}>
      <summary>Services</summary>
      <div className={styles.menuPanel}>
        <div className={styles.categoryGrid}>
          {serviceCategories.map((category) => (
            <article className={styles.categoryCard} key={category.id}>
              <p className={styles.categoryNumber}>{category.number}</p>
              <h2>{category.title}</h2>
              <p className={styles.categoryDescription}>{category.description}</p>
              <ul className={styles.offerList}>
                {category.offerings.map((offering) => (
                  <li key={offering.id}>
                    <Link href={offering.href} onClick={() => { if (desktopMenu.current) desktopMenu.current.open = false; }}>
                      {offering.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link className={styles.categoryCta} href={category.route} onClick={() => { if (desktopMenu.current) desktopMenu.current.open = false; }}>
                Explore category <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
        <div className={styles.menuFooter}>
          <div>
            <strong>Not sure where to start?</strong>
            <p>Speak with our team about your developmental, educational or institutional needs.</p>
          </div>
          <div className={styles.menuFooterActions}>
            <Link href={createWhatsAppHref("a consultation")} target="_blank" rel="noreferrer" onClick={() => { if (desktopMenu.current) desktopMenu.current.open = false; }}>
              Schedule a consultation
            </Link>
            <Link href="/services" onClick={() => { if (desktopMenu.current) desktopMenu.current.open = false; }}>
              View all services
            </Link>
          </div>
        </div>
      </div>
    </details>
  );
}
