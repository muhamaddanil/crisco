"use client";

import { useState, useEffect } from "react";

const SECTION_IDS = [
  "home",
  "features",
  "solutions",
  "pricing",
  "developers",
  "company",
];

export function useScrollSpy() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const element = document.getElementById(SECTION_IDS[i]);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(SECTION_IDS[i]);
          return;
        }
      }
      setActiveSection("home");
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return activeSection;
}
