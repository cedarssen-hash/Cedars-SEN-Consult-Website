"use client";

import { type MouseEvent, type ReactNode, useRef, useState } from "react";

export function MobileMenu({ children }: { children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  function closeAfterNavigation(event: MouseEvent<HTMLDetailsElement>) {
    if (
      event.target instanceof Element &&
      event.target.closest("a")
    ) {
      if (menu.current) menu.current.open = false;
    }
  }

  return (
    <details
      className="mobile-menu"
      ref={menu}
      onClick={closeAfterNavigation}
      onToggle={(event) => setIsOpen(event.currentTarget.open)}
    >
      <summary
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
      >
        <span className="menu-glyph" aria-hidden="true"><span /></span>
        <span className="sr-only">
          {isOpen ? "Close navigation menu" : "Open navigation menu"}
        </span>
      </summary>
      <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
        {children}
      </nav>
    </details>
  );
}
