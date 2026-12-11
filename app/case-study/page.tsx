import type { Metadata } from "next";
import CaseStudyClient from "./CaseStudyClient";

export const metadata: Metadata = {
  title: "Enterprise Software & AI Case Studies | KoderFors",
  description:
    "Explore 9 production case studies by KoderFors: dual-database ERPs, legal RAG AI platforms, multi-tenant SaaS, and Next.js web applications built to scale.",
  keywords: [
    "Enterprise Case Studies",
    "Custom Software Portfolio",
    "Legal RAG AI",
    "Dual Database ERP",
    "Multi-Tenant SaaS",
    "Next.js Development",
    "KoderFors",
  ],
  alternates: {
    canonical: "https://www.koderfors.com/case-study",
  },
  openGraph: {
    title: "Enterprise Software & AI Case Studies | KoderFors",
    description:
      "Explore 9 production case studies by KoderFors: dual-database ERPs, legal RAG AI platforms, multi-tenant SaaS, and Next.js web applications built to scale.",
    url: "https://www.koderfors.com/case-study",
    type: "website",
  },
};

export default function CaseStudyPage() {
  return <CaseStudyClient />;
}

