"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function PageAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Hero entrance for inner pages
      const heroTargets = document.querySelectorAll(
        ".sv-hero-content > *, .cs-hero-inner > *, .sv-banner-container .sv-breadcrumb, .sv-banner-container .sv-banner-title, .sv-banner-container .sv-banner-desc"
      );
      if (heroTargets.length) {
        gsap.from(heroTargets, {
          y: 22,
          opacity: 0,
          stagger: 0.08,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }

      const heroVisual = document.querySelector(".cs-detail-hero-visual");
      if (heroVisual) {
        gsap.from(heroVisual, {
          y: 28,
          scale: 0.98,
          opacity: 0,
          duration: 0.75,
          delay: 0.15,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }

      // Scroll-triggered reveals for inner-page sections & cards
      const revealGroups = [
        ".cs-feature-card",
        ".sv-project-card",
        ".team-card",
        ".team-squad-card",
        ".sv-market-card",
        ".contact-form-card",
        ".contact-side-card",
        ".contact-trust-box",
        ".sv-contact-card",
      ];

      revealGroups.forEach((selector) => {
        const items = gsap.utils.toArray<HTMLElement>(selector);
        items.forEach((el, idx) => {
          gsap.from(el, {
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
            y: 28,
            opacity: 0,
            duration: 0.65,
            delay: (idx % 3) * 0.08,
            ease: "power3.out",
            onStart: () => {
              el.style.transition = "none";
            },
            clearProps: "transform,opacity,transition",
          });
        });
      });

      // Refresh ScrollTrigger after layout settles
      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, [pathname]);

  return null;
}
