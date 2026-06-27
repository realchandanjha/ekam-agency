import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { SITE } from "@/lib/site";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingBookButton } from "@/components/layout/floating-book-button";
import { MobileCtaBar } from "@/components/layout/mobile-cta-bar";
import { CookieBanner } from "@/components/layout/cookie-banner";
import { Analytics } from "@vercel/analytics/next";

const TITLE = "EKAM — AI Automation for Real Estate | Qualify, Follow Up & Book 24/7";
const DESCRIPTION =
  "EKAM builds custom AI systems that qualify leads, follow up in seconds across SMS, email and WhatsApp, book appointments, and update your CRM — 24/7. Grow your real estate business without hiring more people. Book a free strategy call.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: TITLE,
    template: "%s | EKAM",
  },
  description: DESCRIPTION,
  keywords: [
    "AI automation for real estate",
    "real estate lead automation",
    "AI lead qualification",
    "real estate CRM automation",
    "AI follow-up automation",
    "speed to lead",
    "AI voice agent real estate",
    "appointment booking automation",
    "GoHighLevel automation",
    "real estate AI assistant",
    "database reactivation",
    "AI automation agency",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: "EKAM — The AI Workforce for Real Estate",
    description:
      "Custom AI systems that qualify leads, follow up in seconds, and book appointments 24/7. Grow without hiring more people.",
  },
  twitter: {
    card: "summary_large_image",
    title: "EKAM — The AI Workforce for Real Estate",
    description:
      "Custom AI systems that qualify leads, follow up in seconds, and book appointments 24/7. Grow without hiring more people.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#07070b",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      email: SITE.email,
      description: SITE.description,
      areaServed: SITE.countries,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      publisher: { "@id": `${SITE.url}/#organization` },
    },
    {
      "@type": "Service",
      serviceType: "AI Automation for Real Estate",
      provider: { "@id": `${SITE.url}/#organization` },
      areaServed: SITE.countries,
      description:
        "Custom AI systems for real estate: lead qualification, instant multi-channel follow-up, appointment booking, CRM and pipeline automation, and AI voice and chat agents.",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingBookButton />
        <MobileCtaBar />
        <CookieBanner />
        <Analytics />
      </body>
    </html>
  );
}
