import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact KoderFors | Request a Custom Software Estimate",
  description:
    "Start your custom software, web application, mobile app, or AI project with KoderFors. Submit your scope to receive an estimate within 4 business hours.",
  alternates: {
    canonical: "https://www.koderfors.com/contact",
  },
  openGraph: {
    title: "Contact KoderFors | Request a Custom Software Estimate",
    description:
      "Start your custom software, web application, mobile app, or AI project with KoderFors. Submit your scope to receive an estimate within 4 business hours.",
    url: "https://www.koderfors.com/contact",
    type: "website",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
