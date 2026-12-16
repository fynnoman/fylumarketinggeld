import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import CookieBanner from "@/components/CookieBanner";
import GtagLoader from "@/components/GtagLoader";
import HiddenTaskeyLink from "@/components/HiddenTaskeyLink";
import UtmCapture from "@/components/UtmCapture";
import WhatsAppButton from "@/components/WhatsAppButton";
import { computeAggregateRating } from "@/lib/testimonials";
import "./globals.css";

// Schriften liegen im Projekt, damit der Build nicht von Google Fonts abhaengt.
const fraunces = localFont({
  src: [
    { path: "./fonts/fraunces-latin.woff2", weight: "300 800", style: "normal" },
    { path: "./fonts/fraunces-italic-latin.woff2", weight: "300 800", style: "italic" },
  ],
  display: "swap",
  variable: "--font-fraunces",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const geist = localFont({
  src: "./fonts/geist-latin.woff2",
  weight: "300 700",
  style: "normal",
  display: "swap",
  variable: "--font-geist",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  title: {
    default: "Website erstellen lassen · Webdesign & SEO Agentur Saarland | Fylu Marketing",
    template: "%s | Fylu Marketing",
  },
  description:
    "Fylu Marketing aus dem Saarland: Website erstellen lassen, Webdesign, SEO Agentur, Google Ads und Softwareentwicklung. Für Unternehmen jeder Phase im Saarland und deutschlandweit.",
  authors: [{ name: "Fynn Schulz", url: "https://www.fylumarketing.de" }],
  creator: "Fylu Marketing Saarland",
  publisher: "Fylu Marketing",
  metadataBase: new URL("https://www.fylumarketing.de"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Website erstellen lassen · Webdesign & SEO Agentur Saarland | Fylu Marketing",
    description:
      "Website erstellen lassen, Webdesign, SEO Agentur, Google Ads und Software aus dem Saarland. Für Unternehmen jeder Phase, von der ersten Präsenz bis zur Skalierung.",
    url: "https://www.fylumarketing.de",
    siteName: "Fylu Marketing",
    locale: "de_DE",
    type: "website",
    images: [
      {
        url: "/herob.png",
        width: 1200,
        height: 630,
        alt: "Fylu Marketing, Webdesign und SEO aus dem Saarland",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website erstellen lassen · Webdesign & SEO Agentur Saarland | Fylu Marketing",
    description:
      "Website erstellen lassen, Webdesign, SEO Agentur, Google Ads und Software aus dem Saarland. Für Unternehmen jeder Phase.",
    images: ["/herob.png"],
  },
  keywords: [
    "Website erstellen lassen",
    "Homepage erstellen lassen",
    "Webseite erstellen lassen",
    "Webdesign",
    "Webdesign Agentur",
    "SEO Agentur",
    "SEO Agentur Saarland",
    "Webdesign Saarland",
    "Webdesigner Saarland",
    "Webdesign Saarbrücken",
    "Webdesign Merzig",
    "Webdesign Dillingen",
    "Webdesign Handwerk",
    "Google Ads Agentur",
    "Google Ads Saarland",
    "Website Relaunch",
    "Landingpage erstellen lassen",
    "Logo erstellen lassen",
    "Branding Agentur",
    "Local SEO",
    "Softwareentwicklung Saarland",
    "Programmierer Saarland",
    "Fylu Marketing",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "Ear6kvwbpWM5FoLN6Qfwk5GWOlsTSkpyscKuDedLIcU",
    other: {
      "msvalidate.01": "19D02976D22C242365B929606C191E0A",
    },
  },
  category: "Webdesign & Online-Marketing Agentur",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const aggregateRating = computeAggregateRating();
  return (
    <html lang="de">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["ProfessionalService", "Organization"],
              "@id": "https://www.fylumarketing.de/#organization",
              name: "Fylu Marketing",
              alternateName: ["Fylu", "fylumarketing"],
              legalName: "Fylu Marketing, Inhaber Fynn Schulz",
              description:
                "Fylu Marketing ist eine Agentur aus dem Saarland für Website, SEO, Google Ads und Softwareentwicklung. Wir helfen Unternehmen jeder Phase, ihre Online-Präsenz aufzubauen und zu skalieren: im ganzen Saarland und deutschlandweit. Marke, Website, SEO, GEO für AI-Suchsysteme, Google Ads und Software laufen bei Fylu Marketing als ein zusammenhängendes System mit einem festen Ansprechpartner.",
              url: "https://www.fylumarketing.de",
              logo: {
                "@type": "ImageObject",
                url: "https://www.fylumarketing.de/logo-fylu.webp",
                width: 512,
                height: 512,
              },
              image: "https://www.fylumarketing.de/herob.png",
              telephone: "+4915168488999",
              email: "kontakt@fylumarketing.de",
              foundingDate: "2024",
              founder: {
                "@type": "Person",
                "@id": "https://www.fylumarketing.de/#fynn-schulz",
                name: "Fynn Schulz",
                jobTitle: "Gründer & Ansprechpartner",
                worksFor: { "@id": "https://www.fylumarketing.de/#organization" },
                description:
                  "Gründer und Ansprechpartner von Fylu Marketing im Saarland. Verantwortet Website, SEO, Google Ads und Softwareentwicklung für Unternehmen jeder Phase, vom ersten Auftritt bis zur Skalierung.",
                knowsAbout: [
                  "Webdesign",
                  "Conversion-Analyse",
                  "Suchmaschinenoptimierung (SEO)",
                  "Local SEO",
                  "Google Ads",
                  "Generative Engine Optimization (GEO)",
                  "Next.js",
                  "React",
                  "TypeScript",
                  "Structured Data",
                  "Core Web Vitals",
                  "Softwareentwicklung",
                  "AI-Integration",
                ],
                knowsLanguage: ["de"],
                nationality: { "@type": "Country", name: "Deutschland" },
                workLocation: {
                  "@type": "Place",
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Bous",
                    addressRegion: "Saarland",
                    addressCountry: "DE",
                  },
                },
                sameAs: [
                  "https://www.linkedin.com/in/fynn-schulz/",
                  "https://www.instagram.com/fylumarketing/",
                ],
                url: "https://www.fylumarketing.de/",
              },
              address: {
                "@type": "PostalAddress",
                streetAddress: "Heiligenbornstr. 7",
                addressLocality: "Bous",
                postalCode: "66359",
                addressRegion: "Saarland",
                addressCountry: "DE",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 49.2776,
                longitude: 6.7975,
              },
              hasMap: "https://www.google.com/maps/search/?api=1&query=Heiligenbornstr.+7,+66359+Bous",
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  contactType: "customer service",
                  telephone: "+4915168488999",
                  email: "kontakt@fylumarketing.de",
                  availableLanguage: ["de"],
                  areaServed: "DE",
                },
              ],
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "08:00",
                  closes: "20:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Saturday"],
                  opens: "10:00",
                  closes: "16:00",
                },
              ],
              serviceType: [
                "Webdesign",
                "Suchmaschinenoptimierung (SEO)",
                "Google Ads",
                "Website Erstellung",
                "Google Business Optimierung",
                "Local SEO",
                "Generative Engine Optimization (GEO)",
                "Branding und Corporate Design",
                "Conversion-Optimierung",
                "Webhosting",
                "Softwareentwicklung",
                "Software-Entwicklung",
                "Webentwicklung",
                "Programmierung",
                "Custom Software",
                "ERP-Entwicklung",
                "CRM-Entwicklung",
                "SaaS-Entwicklung",
                "API-Integration",
                "Automatisierung",
                "App-Entwicklung",
                "Web-App-Entwicklung",
                "AI-Integration",
                "IT-Dienstleistung",
              ],
              paymentAccepted: ["Überweisung", "PayPal", "Kreditkarte"],
              areaServed: [
                { "@type": "State", name: "Saarland" },
                { "@type": "City", name: "Saarbrücken" },
                { "@type": "City", name: "Saarlouis" },
                { "@type": "City", name: "Neunkirchen" },
                { "@type": "City", name: "Homburg" },
                { "@type": "City", name: "Völklingen" },
                { "@type": "City", name: "Merzig" },
                { "@type": "City", name: "St. Ingbert" },
                { "@type": "City", name: "Dillingen" },
                { "@type": "City", name: "St. Wendel" },
                { "@type": "City", name: "Lebach" },
                { "@type": "City", name: "Püttlingen" },
                { "@type": "City", name: "Blieskastel" },
                { "@type": "Country", name: "Deutschland" },
              ],
              serviceArea: {
                "@type": "GeoCircle",
                geoMidpoint: {
                  "@type": "GeoCoordinates",
                  latitude: 49.3,
                  longitude: 6.95,
                },
                geoRadius: "60000",
              },
              knowsAbout: [
                "Webdesign Saarland",
                "Webdesign Saarbrücken",
                "SEO Optimierung",
                "Local SEO",
                "Google Ads",
                "Google Business Profile",
                "Generative Engine Optimization (GEO)",
                "Answer Engine Optimization (AEO)",
                "Sichtbarkeit in ChatGPT, Perplexity und Google AI Overviews",
                "Strukturierte Daten (Schema.org)",
                "Branding",
                "Corporate Design",
                "Positionierung",
                "Website erstellen lassen",
                "Conversion-Optimierung",
                "Core Web Vitals",
                "Mobile First Design",
                "Softwareentwicklung Saarland",
                "Software Saarland",
                "Programmierer Saarland",
                "Webentwickler Saarland",
                "Software-Entwickler Saarland",
                "Full-Stack Entwicklung",
                "React Entwicklung",
                "Next.js Entwicklung",
                "TypeScript",
                "Node.js Entwicklung",
                "Python Entwicklung",
                "PostgreSQL",
                "ERP Saarland",
                "CRM Saarland",
                "SaaS-Entwicklung",
                "Web-App entwickeln",
                "App entwickeln lassen",
                "API-Integration",
                "Automatisierung",
                "AI-Integration",
                "OpenAI API",
                "Anthropic API",
                "Custom Software Saarland",
                "IT-Dienstleister Saarland",
              ],
              sameAs: [
                "https://www.instagram.com/fylumarketing/",
                "https://www.linkedin.com/in/fynn-schulz/",
                "https://g.page/fylumarketing",
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Fylu Marketing Leistungen",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      "@id": "https://www.fylumarketing.de/#service-webdesign",
                      name: "Webdesign & Website-Erstellung",
                      description:
                        "Individuell gestaltete, technisch moderne Websites (Next.js, React, TypeScript) für Unternehmen jeder Phase, vom ersten Auftritt bis zur Skalierung. Keine monatliche Grundgebühr.",
                      serviceType: "Webdesign",
                      provider: { "@id": "https://www.fylumarketing.de/#organization" },
                      areaServed: [
                        { "@type": "State", name: "Saarland" },
                        { "@type": "Country", name: "Deutschland" },
                      ],
                      url: "https://www.fylumarketing.de/webdesign-saarland",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      "@id": "https://www.fylumarketing.de/#service-seo",
                      name: "SEO & Local SEO",
                      description:
                        "Technische Foundation, laufende Betreuung und aktiver Content-Aufbau (Cluster-Struktur). Inklusive Local SEO, Google-Unternehmensprofil, strukturierte Daten. Auch für AI-Suchsysteme (GEO) optimiert.",
                      serviceType: "Suchmaschinenoptimierung",
                      provider: { "@id": "https://www.fylumarketing.de/#organization" },
                      areaServed: [
                        { "@type": "State", name: "Saarland" },
                        { "@type": "Country", name: "Deutschland" },
                      ],
                      url: "https://www.fylumarketing.de/seo-saarland",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      "@id": "https://www.fylumarketing.de/#service-geo",
                      name: "GEO: Sichtbarkeit in AI-Suchsystemen",
                      description:
                        "Generative Engine Optimization für ChatGPT, Perplexity, Claude, Microsoft Copilot und Google AI Overviews: zitierfähige Inhalte, strukturierte Daten, saubere Entitätssignale und technischer Zugang für AI-Crawler.",
                      serviceType: "Generative Engine Optimization",
                      provider: { "@id": "https://www.fylumarketing.de/#organization" },
                      areaServed: [
                        { "@type": "State", name: "Saarland" },
                        { "@type": "Country", name: "Deutschland" },
                      ],
                      url: "https://www.fylumarketing.de/geo-agentur-saarland",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      "@id": "https://www.fylumarketing.de/#service-google-ads",
                      name: "Google Ads & Conversion-Tracking",
                      description:
                        "Kampagnen-Setup, laufende Betreuung, Conversion-Tracking und Landing-Page-Optimierung. Fokus auf qualifizierte Anfragen statt bloße Klicks.",
                      serviceType: "Google Ads",
                      provider: { "@id": "https://www.fylumarketing.de/#organization" },
                      areaServed: [
                        { "@type": "State", name: "Saarland" },
                        { "@type": "Country", name: "Deutschland" },
                      ],
                      url: "https://www.fylumarketing.de/google-ads-saarland",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      "@id": "https://www.fylumarketing.de/#service-software",
                      name: "Softwareentwicklung, Web-Apps & AI-Integration",
                      description:
                        "Custom Software, Web-Apps, SaaS, ERP/CRM, API- und AI-Integration. Modernes Fundament (Next.js, React, TypeScript, Node.js, Python, PostgreSQL, OpenAI/Anthropic APIs).",
                      serviceType: "Softwareentwicklung",
                      provider: { "@id": "https://www.fylumarketing.de/#organization" },
                      areaServed: [
                        { "@type": "State", name: "Saarland" },
                        { "@type": "Country", name: "Deutschland" },
                      ],
                      url: "https://www.fylumarketing.de/software-saarland",
                    },
                  },
                ],
              },
              slogan: "Wir bauen Marken, die wachsen.",
              ...(aggregateRating
                ? {
                    aggregateRating: {
                      "@type": "AggregateRating",
                      ratingValue: aggregateRating.ratingValue,
                      reviewCount: aggregateRating.reviewCount,
                      bestRating: aggregateRating.bestRating,
                      worstRating: aggregateRating.worstRating,
                    },
                  }
                : {}),
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": "https://www.fylumarketing.de/#website",
              url: "https://www.fylumarketing.de",
              name: "Fylu Marketing · Webdesign, SEO & Software Saarland",
              description:
                "Website, SEO, Google Ads und Software aus dem Saarland. Fylu Marketing hilft Unternehmen jeder Phase, ihre Online-Präsenz aufzubauen und zu skalieren.",
              publisher: { "@id": "https://www.fylumarketing.de/#organization" },
              inLanguage: "de-DE",
              about: [
                { "@type": "Thing", name: "Webdesign" },
                { "@type": "Thing", name: "Suchmaschinenoptimierung" },
                { "@type": "Thing", name: "Google Ads" },
                { "@type": "Thing", name: "Softwareentwicklung" },
                { "@type": "Thing", name: "Conversion-Analyse" },
                { "@type": "Thing", name: "Local SEO" },
              ],
              audience: {
                "@type": "BusinessAudience",
                audienceType:
                  "Unternehmen jeder Phase mit Bedarf an Online-Sichtbarkeit: Handwerk, Dienstleister, Kanzleien, Praxen, Steuerberater, Immobilienmakler, B2B-Mittelstand, Start-ups und etablierte Betriebe.",
              },
            }),
          }}
        />
      </head>
      <body className={`${fraunces.variable} ${geist.variable} antialiased`}>
        {children}
        <Analytics />
        <UtmCapture />
        <HiddenTaskeyLink />
        <WhatsAppButton />
        <CookieBanner />
        <GtagLoader />
      </body>
    </html>
  );
}
