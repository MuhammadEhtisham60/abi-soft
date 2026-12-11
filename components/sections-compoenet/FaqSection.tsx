"use client";

import { useState } from "react";
import Link from "next/link";
import { Arrow } from "../Icons";

const faqs = [
  {
    q: "How much does custom software development cost?",
    a: "Custom software development typically ranges from \$15,000 to \$35,000 for a focused MVP and \$40,000 to \$100,000+ for multi-tenant SaaS, CRM, or ERP platforms. Final pricing depends on feature complexity, user roles, third-party integrations, and compliance requirements—after a discovery call, we provide a transparent, fixed-scope milestone estimate.",
  },
  {
    q: "How long does it take to develop a web application?",
    a: "Most custom web applications take 6 to 12 weeks from discovery to production launch. Marketing sites and headless CMS platforms typically launch in 3 to 6 weeks, while complex enterprise portals or AI-integrated SaaS products are delivered in two-week agile sprints with live staging demos.",
  },
  {
    q: "What is the difference between custom software and off-the-shelf software?",
    a: "Custom software is engineered around your exact business workflows with 100% source code ownership and zero recurring per-user fees, whereas off-the-shelf software forces your team into rigid templates and escalating SaaS subscriptions. Custom platforms also integrate cleanly with legacy databases and proprietary APIs.",
  },
  {
    q: "Which technology is best for building scalable web applications?",
    a: "Next.js with React, TypeScript, and PostgreSQL—paired with Redis caching and Node.js or Python/Django backend APIs—is one of the most reliable stacks for scalable web applications. It delivers fast server-side rendering, strong technical SEO, and horizontal cloud scalability.",
  },
  {
    q: "How do I choose the right software development company?",
    a: "Look for a partner with verified production case studies, senior full-stack engineers, transparent milestone pricing, and guaranteed 100% intellectual property ownership. Ask to review live architectures, security practices, and post-launch support SLAs before signing.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (idx: number, e: React.MouseEvent) => {
    e.preventDefault();
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <section className="sec faq-section-container" id="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="faq-wrap">
        <div className="faq-intro-col">
          <div className="faq-pill-badge">
            <span className="faq-pill-dot" />
            <span>FAQ &amp; INSIGHTS</span>
          </div>
          <h2>
            Frequently Asked <em>Questions</em>
          </h2>
          <p className="lead">
            Clear answers on custom software pricing, web application timelines, scalable architectures, and how we partner with growing businesses.
          </p>
          <div className="faq-cta-box">
            <Link className="faq-ask-btn" href="/contact">
              <span>Ask a Question</span>
              <Arrow />
            </Link>
          </div>
        </div>

        <div className="faq">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <details
                key={idx}
                className="faq-item"
                open={isOpen}
              >
                <summary onClick={(e) => handleToggle(idx, e)}>
                  <span className="faq-question-text">{item.q}</span>
                  <span className="faq-chevron" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </summary>
                <div className="faq-body">
                  <p>{item.a}</p>
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
