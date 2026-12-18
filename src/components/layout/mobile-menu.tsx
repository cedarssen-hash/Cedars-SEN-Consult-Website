"use client";

import { type MouseEvent, type ReactNode, useRef } from "react";

export function MobileMenu({ children }: { children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);

  function closeAfterNavigation(event: MouseEvent<HTMLDetailsElement>) {
    if (
      event.target instanceof Element &&
      event.target.closest("a")
    ) {
      if (menu.current) menu.current.open = false;
    }
  }

  return (
    <details className="mobile-menu" ref={menu} onClick={closeAfterNavigation}>
      <summary aria-label="Open navigation menu">
        <span className="menu-glyph" aria-hidden="true"><span /></span>
        <span className="sr-only">Menu</span>
      </summary>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        {children}
      </nav>
    </details>
  );
}
