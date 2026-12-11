import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.koderfors.com"),
  title: "KoderFors – Custom Software, Web, Mobile & AI Development",
  description:
    "KoderFors delivers custom software development, Next.js web applications, mobile apps, and enterprise AI automation tailored to help businesses scale.",
  alternates: {
    canonical: "https://www.koderfors.com/",
  },
  openGraph: {
    title: "KoderFors – Custom Software, Web, Mobile & AI Development",
    description:
      "KoderFors delivers custom software development, Next.js web applications, mobile apps, and enterprise AI automation tailored to help businesses scale.",
    url: "https://www.koderfors.com/",
    siteName: "KoderFors",
    images: [
      {
        url: "/images/og-koderfors.png",
        width: 1200,
        height: 630,
        alt: "KoderFors – Custom Software, Web, Mobile & AI Development",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KoderFors – Custom Software, Web, Mobile & AI Development",
    description:
      "KoderFors delivers custom software development, Next.js web applications, mobile apps, and enterprise AI automation tailored to help businesses scale.",
    images: ["/images/og-koderfors.png"],
  },
  other: {
    "color-scheme": "light",
    "supported-color-schemes": "light",
  },
};

const orgJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "KoderFors Technologies & Digital Solutions",
    alternateName: "KoderFors",
    url: "https://www.koderfors.com",
    logo: "https://www.koderfors.com/icon.png",
    email: "mzleodye75@gmail.com",
    areaServed: "Worldwide",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "KoderFors",
    url: "https://www.koderfors.com",
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={{ colorScheme: "light" }} className="light" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light" />
        <meta name="supported-color-schemes" content="light" />
        <link rel="preload" as="image" href="/images/slides/slide-1.webp" type="image/webp" />
      </head>
      <body className={inter.className} style={{ colorScheme: "light" }} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
