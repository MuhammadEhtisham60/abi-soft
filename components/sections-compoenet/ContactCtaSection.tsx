"use client";

import Link from "next/link";
import { Arrow, WebIcon, MapPinIcon } from "../Icons";

export default function ContactCtaSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-card">
        <div className="contact-bg-glow" />

        <div className="contact-content">
          <div className="contact-pill-badge">
            <span className="contact-pill-dot" />
            <span>Start Your Next Project</span>
          </div>
          <h2>
            Ready to build software that <em>drives real growth?</em>
          </h2>
          <p>
            Tell us about your goals—whether you need custom software development, a scalable SaaS or web application, a mobile app, or AI workflow automation. Receive a clear scope and timeline within 4 business hours.
          </p>
          <div className="contact-actions">
            <Link className="contact-btn-primary" href="/contact">
              <span>Request a Free Estimate</span>
              <Arrow />
            </Link>
          </div>
        </div>

        <div className="contact-info-grid">
          <a className="contact-info-card" href="mailto:mzleodye75@gmail.com">
            <div className="contact-info-icon">
              <WebIcon />
            </div>
            <div className="contact-info-text">
              <small>Email Inquiries</small>
              <b>mzleodye75@gmail.com</b>
            </div>
          </a>

          <div className="contact-info-card">
            <div className="contact-info-icon">
              <MapPinIcon />
            </div>
            <div className="contact-info-text">
              <small>Headquarters</small>
              <b>USA Based &bull; Global Delivery</b>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
