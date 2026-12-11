"use client";

import DigitalSpireVisual from "../DigitalSpireVisual";
import { GlobeNetworkIcon } from "../Icons";

export default function AboutSection() {
  return (
    <section className="sec about" id="about">
      <div className="about-content">
        <div className="about-pill-badge">
          <span className="about-pill-dot" />
          <span>USA Based Engineering Partner</span>
        </div>
        <h2>
          Eliminate operational bottlenecks,
          <br className="about-h2-br" />
          <em>scale with custom software.</em>
        </h2>
        <p className="lead">
          Off-the-shelf tools and manual spreadsheets slow growing teams down. KoderFors Technologies designs and builds custom software, Next.js web applications, mobile apps, and AI automation tailored to your exact workflows—with full code ownership.
        </p>

        <div className="about-features">
          <div className="about-feat-item">
            <div className="about-feat-icon">
              <GlobeNetworkIcon />
            </div>
            <div className="about-feat-text">
              <div className="about-feat-header">
                <b>Serving clients worldwide</b>
                <span className="about-feat-badge">
                  <span className="about-pulse-dot" />
                  Global Delivery
                </span>
              </div>
              <small>Remote-first engineering delivery across North America, Europe, and global time zones</small>
            </div>
          </div>
        </div>
      </div>

      <div className="about-visual-wrapper">
        <DigitalSpireVisual />
      </div>
    </section>
  );
}
