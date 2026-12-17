"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageAnimations from "@/components/PageAnimations";
import { allProjects } from "@/components/projectsData";
import { Arrow, WebIcon, MapPinIcon } from "@/components/Icons";

const filterCategories = [
  "All Projects",
  "Artificial Intelligence & RAG",
  "Enterprise SaaS & ERP",
  "Luxury Hospitality & Travel",
  "EdTech & GovTech",
] as const;

export default function CaseStudyClient() {
  const [activeFilter, setActiveFilter] = useState<string>("All Projects");
  const mail = "mailto:mzleodye75@gmail.com?subject=Case%20Study%20Architecture%20Inquiry";

  const filteredProjects =
    activeFilter === "All Projects"
      ? allProjects
      : allProjects.filter((p) => p.serviceCategory === activeFilter);

  return (
    <div className="cs-hub-wrapper">
      <PageAnimations />
      {/* Floating Header Navigation */}
      <Navbar activePage="case-study" />

      {/* ── 1. CASE STUDY HERO BANNER ── */}
      <header className="cs-hero-container">
        <div className="cs-hero-inner">
          {/* Breadcrumb */}
          <div className="sv-breadcrumb" style={{ justifyContent: "center", marginBottom: 18 }}>
            <Link href="/">Home</Link>
            <span className="sv-sep">/</span>
            <span className="sv-current">Case Studies</span>
          </div>

          {/* Badge */}
          <div className="cs-badge">
            <span className="cs-badge-dot" />
            <span>AUTHENTIC FULL-STACK EVIDENCE • ZERO UNSUBSTANTIATED CLAIMS</span>
          </div>

          {/* Main Title */}
          <h1 className="cs-hero-title">
            Enterprise Architectures <em>Verified in Production.</em>
          </h1>

          {/* Description */}
          <p className="cs-hero-desc">
            Explore deep-dive technical case studies across dual-database ERPs, RAG legal intelligence, multi-tenant SaaS engines, and high-concurrency luxury mobility systems engineered by KoderFors Technologies.
          </p>

          {/* Metrics Row */}
          <div className="cs-metrics-row">
            <div className="cs-metric-card">
              <div className="cs-metric-val">9+</div>
              <div className="cs-metric-lbl">Production Platforms Built</div>
            </div>
            <div className="cs-metric-card">
              <div className="cs-metric-val">100%</div>
              <div className="cs-metric-lbl">Client Code &amp; IP Ownership</div>
            </div>
            <div className="cs-metric-card">
              <div className="cs-metric-val">&lt; 50ms</div>
              <div className="cs-metric-lbl">Optimized DB Query Latency</div>
            </div>
            <div className="cs-metric-card">
              <div className="cs-metric-val">USA</div>
              <div className="cs-metric-lbl">Based Leadership &amp; Delivery</div>
            </div>
          </div>
        </div>
      </header>

      {/* ── 2. INTERACTIVE CATEGORY FILTER ── */}
      <section className="cs-filter-sec">
        <div className="cs-filter-bar" role="tablist" aria-label="Filter case studies by industry">
          {filterCategories.map((cat) => {
            const count =
              cat === "All Projects"
                ? allProjects.length
                : allProjects.filter((p) => p.serviceCategory === cat).length;
            const isActive = activeFilter === cat;

            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`cs-filter-btn ${isActive ? "active" : ""}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
                <span className="cs-filter-count">{count}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ── 3. CASE STUDIES PROJECT CARDS (2-Column Editorial Image-Backdrop Grid) ── */}
      <main className="sv-projects-sec" style={{ paddingTop: 28 }}>
        <section className="cs-two-col-grid" aria-label="Case studies directory">
          {filteredProjects.map((proj, idx) => {
            const subtitle = proj.title.includes("—")
              ? proj.title.split("—")[1].trim()
              : proj.category;
            const secondBadge = proj.tags[0];

            return (
              <article key={proj.id} className="cs-feature-card" id={proj.id}>
                {/* Background Image Layer behind the top & fading into white */}
                <div className="cs-feature-bg" aria-hidden="true">
                  {proj.image && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={proj.image}
                      alt={`${proj.shortTitle} — ${proj.category} platform engineered by KoderFors`}
                      title={`View ${proj.shortTitle} case study`}
                      width={1200}
                      height={675}
                      className="cs-feature-bg-img"
                      loading={idx < 2 ? "eager" : "lazy"}
                      decoding="async"
                    />
                  )}
                  <div className="cs-feature-fade" />
                </div>

                {/* Foreground Content */}
                <div className="cs-feature-inner">
                  {/* Top-Left Category Pills */}
                  <div className="cs-feature-pills">
                    <span className="cs-feature-pill">{proj.serviceCategory}</span>
                    {secondBadge && <span className="cs-feature-pill">{secondBadge}</span>}
                  </div>

                  {/* Lower Content on Smooth White Fade */}
                  <div className="cs-feature-body">
                    <h2 className="cs-feature-title">
                      <Link href={`/case-study/${proj.id}`}>{proj.shortTitle}</Link>
                    </h2>
                    <p className="cs-feature-subtitle">{subtitle}</p>
                    <p className="cs-feature-desc">{proj.shortDesc}</p>

                    <footer className="cs-feature-footer">
                      <Link href={`/case-study/${proj.id}`} className="cs-feature-cta">
                        <span>Read Case Study</span>
                        <Arrow />
                      </Link>
                    </footer>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </main>

      {/* ── 4. BOTTOM FOUNDER CONTACT CTA ── */}
      <section className="sec sv-contact-sec" style={{ paddingTop: 20 }}>
        <div className="contact-card sv-contact-card">
          <div className="contact-bg-glow" />

          <div className="contact-content">
            <div className="contact-pill-badge">
              <span className="contact-pill-dot" />
              <span>Direct Founder Consultation</span>
            </div>
            <h2 style={{ fontSize: '26px' }}>
              Ready to engineer your <em>next breakthrough system?</em>
            </h2>
            <p>
              Schedule a confidential discovery call directly with Umar Darraz, Founder &amp; CEO. We analyze your technical scope, evaluate infrastructure tradeoffs, and provide a fixed-scope architectural blueprint.
            </p>
            <div className="contact-actions">
              <Link className="contact-btn-primary" href="/contact">
                Start Your Project <Arrow />
              </Link>
            </div>
          </div>

          <div className="contact-info-grid">
            <a className="contact-info-card" href={mail}>
              <div className="contact-info-icon">
                <WebIcon />
              </div>
              <div className="contact-info-text">
                <small>Direct Email</small>
                <b>mzleodye75@gmail.com</b>
              </div>
            </a>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <MapPinIcon />
              </div>
              <div className="contact-info-text">
                <small>Global Presence</small>
                <b>USA-Based, Serving Clients Worldwide</b>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

