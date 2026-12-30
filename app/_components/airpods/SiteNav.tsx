"use client";

import { useEffect, useState } from "react";

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Primary"
      className={`site-nav${scrolled ? " site-nav--scrolled" : ""}`}
    >
      <div className="mx-auto flex h-full w-full max-w-[1280px] items-center px-6 md:px-12">
        <a
          href="#overview"
          className="text-[0.875rem] font-medium tracking-[-0.015em] text-[var(--text-nav)] transition-colors duration-300 hover:text-[var(--text-active)]"
        >
          AirPods Pro 3
        </a>
      </div>
    </nav>
  );
}
