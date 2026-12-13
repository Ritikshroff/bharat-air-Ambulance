import "./globals.css";
import Head from "next/head";
import Script from "next/script";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import WhatsAppButton from "../components/WhatsAppButton";
import { ThemeModeScript } from "flowbite-react";
import CreativeEffect from "@/components/CreativeEffect";
import ContactForm from "@/components/ContactForm";
import HeroCarousel from "@/components/HeroCarousel";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import EmergencyStickyBar from "@/components/EmergencyStickyBar";

export const metadata = {
  metadataBase: new URL("https://bhartiyanairambulanceservices.in"),
  title: "Air Ambulance India & Worldwide | Road ICU & Cargo (24/7)",
  description:
    "24/7 Air Ambulance Worldwide & Pan-India from Delhi IGI Airport. Road ICU Ambulance & Dead Body Flight Cargo/Repatriation. Call +91 95553 25902.",
  keywords:
    "air ambulance india, international air ambulance, worldwide medical evacuation india, delhi air ambulance, road icu ambulance, ventilator ambulance, dead body transport by flight, international repatriation india",
  openGraph: {
    title:
      "Bharat Air Ambulance | Worldwide & Pan-India ICU Flight & Logistics",
    description:
      "24/7 Worldwide & Interstate Air Ambulance, Road ICU Ventilator Ambulance, and Mortal Remains Flight Cargo from Delhi IGI (DEL).",
    url: "https://bhartiyanairambulanceservices.in",
    type: "website",
    images: [{ url: "/images/slide1.jpg" }],
  },
  alternates: {
    canonical: "https://bhartiyanairambulanceservices.in",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bharat Air Ambulance Worldwide & Pan-India ICU Dispatch",
    description:
      "24/7 Worldwide & All-India Air Ambulance, Road ICU Ventilator Transfer, Dead Body Flight Cargo & Repatriation.",
    images: ["/images/slide1.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const globalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalOrganization",
      "@id": "https://bhartiyanairambulanceservices.in/#organization",
      name: "Bharat Air Ambulance & Funeral Logistics",
      url: "https://bhartiyanairambulanceservices.in",
      logo: "https://bhartiyanairambulanceservices.in/images/slide1.jpg",
      telephone: "+919555325902",
      email: "bharatairambulanceservice@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Mahipalpur Extension",
        addressLocality: "New Delhi",
        postalCode: "110037",
        addressCountry: "IN",
      },
      areaServed: [
        "India",
        "United Arab Emirates",
        "Saudi Arabia",
        "Qatar",
        "Kuwait",
        "Oman",
        "United States",
        "United Kingdom",
        "Canada",
        "Singapore",
        "Australia",
        "Germany",
        "Thailand",
        "Nepal",
        "Bangladesh",
      ],
    },
    {
      "@type": "EmergencyService",
      "@id": "https://bhartiyanairambulanceservices.in/#emergency-service",
      name: "Bharat 24/7 Worldwide Air Ambulance, Road ICU & Dead Body Repatriation",
      url: "https://bhartiyanairambulanceservices.in",
      image: "https://bhartiyanairambulanceservices.in/images/slide1.jpg",
      telephone: "+919555325902",
      priceRange: "₹₹",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Mahipalpur Extension, Near IGI Airport (DEL)",
        addressLocality: "New Delhi",
        addressRegion: "Delhi",
        postalCode: "110037",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 28.545,
        longitude: 77.1205,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://bhartiyanairambulanceservices.in/#website",
      url: "https://bhartiyanairambulanceservices.in",
      name: "Bharat Air Ambulance",
      publisher: {
        "@id": "https://bhartiyanairambulanceservices.in/#organization",
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <ThemeModeScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalSchema) }}
        />
      </head>
      <body className="bg-medical-grey text-medical-dark font-sans antialiased">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-M6QBKLCQ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/* Google Tag Manager */}
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-M6QBKLCQ');
            `,
          }}
        />

        <Navbar />
        <main className="min-h-screen pt-20">
          {children}

          {/* Global Trust & Contact Section */}
          <section
            id="quote"
            className="py-24 bg-white border-t border-gray-100"
          >
            <div className="container mx-auto px-4">
              <div className="grid lg:grid-cols-2 gap-12 items-stretch">
                <CreativeEffect />
                <ContactForm />
              </div>
            </div>
          </section>

          <Analytics />
          <SpeedInsights />
        </main>
        <Footer />
        <EmergencyStickyBar />
        <WhatsAppButton />
      </body>
    </html>
  );
}
