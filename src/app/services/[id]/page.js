import React from "react";
import { servicesData, serviceToPrefixMap, isValidServiceCityCombo } from "@/data/servicesData";
import { cities } from "@/data/cities";
import ServiceClient from "./ServiceClient";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaMapMarkerAlt } from "react-icons/fa";

export async function generateMetadata({ params }) {
  const { id } = params;
  const service = servicesData.find((s) => s.id === id);

  if (!service) return { title: "Service Not Found" };

  const rawTitle = `24/7 ${service.name} India | Clear Rates`;
  const title = rawTitle.length <= 60 ? rawTitle : `${service.name} India | 24/7`;
  const rawDesc = `${service.shortDesc} 24/7 dispatch from Delhi IGI across India. Call +91 95553 25902.`;
  const description =
    rawDesc.length <= 155
      ? rawDesc
      : `24/7 ${service.name} across Delhi NCR & Pan-India. Instant dispatch. Call +91 95553 25902.`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://bhartiyanairambulanceservices.in/services/${service.id}`,
    },
    openGraph: {
      title: `24/7 ${service.name} India | Bharat Emergency Dispatch`,
      description: `${service.shortDesc} Call +91 95553 25902 for immediate booking.`,
      url: `https://bhartiyanairambulanceservices.in/services/${service.id}`,
      images: [{ url: service.imgSrc || "/images/slide1.jpg" }],
    },
  };
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    id: service.id,
  }));
}

export default function Page({ params }) {
  const { id } = params;
  const service = servicesData.find((s) => s.id === id);

  if (!service) {
    notFound();
  }

  const prefix = serviceToPrefixMap[service.id];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `https://bhartiyanairambulanceservices.in/services/${service.id}#service`,
        name: service.title,
        serviceType: service.name,
        description: service.fullDesc,
        image: `https://bhartiyanairambulanceservices.in${service.imgSrc || "/images/slide1.jpg"}`,
        termsOfService: "https://bhartiyanairambulanceservices.in/terms-of-service",
        provider: {
          "@type": "Organization",
          name: "Bharat Air Ambulance and Funeral Logistics",
          url: "https://bhartiyanairambulanceservices.in",
          telephone: "+919555325902",
        },
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${service.name} Offerings`,
          itemListElement: service.features.map((feat) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: feat,
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `https://bhartiyanairambulanceservices.in/services/${service.id}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://bhartiyanairambulanceservices.in",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: "https://bhartiyanairambulanceservices.in/services",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.name,
            item: `https://bhartiyanairambulanceservices.in/services/${service.id}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceClient service={service} />

      {/* Internal Linking: Cities where this service is active */}
      {prefix && (
        <section className="py-16 bg-medical-dark text-white border-t border-white/10">
          <div className="container mx-auto px-5">
            <div className="text-center md:text-left mb-8">
              <span className="text-xs font-black text-medical-red tracking-widest uppercase block mb-2">
                Pan-India Availability
              </span>
              <h2 className="text-2xl md:text-3xl font-black">
                {service.name} Available Across Major Indian Cities
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {cities
                .filter((city) => isValidServiceCityCombo(service.id, city.slug))
                .map((city) => (
                  <Link
                    key={city.slug}
                    href={`/${prefix}${city.slug}`}
                    className="bg-white/5 hover:bg-medical-red border border-white/10 p-3 rounded-xl text-xs font-bold transition-all flex items-center gap-2 group"
                  >
                    <FaMapMarkerAlt className="text-medical-red group-hover:text-white shrink-0" />
                    <span className="truncate">{city.name}</span>
                  </Link>
                ))}
            </div>

            <div className="mt-10 p-6 md:p-8 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-base md:text-lg font-black text-white mb-2">
                24/7 Service Active Across All 28 Indian States, UTs &amp; Global Countries
              </h3>
              <p className="text-xs md:text-sm text-gray-300 leading-relaxed mb-3">
                <strong>Interstate All-India:</strong> Delhi NCR, Uttar Pradesh, Bihar, Maharashtra, Gujarat, Rajasthan, Karnataka, Tamil Nadu, Telangana, West Bengal, Odisha, Madhya Pradesh, Chhattisgarh, Jharkhand, Punjab, Haryana, Kerala, Assam, Uttarakhand, Himachal Pradesh, J&amp;K, Goa, Andhra Pradesh, Tripura, Manipur, Meghalaya, Nagaland, Mizoram, Arunachal Pradesh, Sikkim &amp; all UTs.
              </p>
              <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                <strong>Worldwide Corridors (↔ India / Delhi DEL):</strong> UAE (Dubai, Abu Dhabi, Sharjah), Saudi Arabia (Riyadh, Jeddah), Qatar, Kuwait, Oman, Bahrain, USA, UK, Canada, Singapore, Australia, Germany, Thailand, Nepal &amp; Bangladesh.
              </p>
            </div>

            <div className="mt-12 pt-10 border-t border-white/10">
              <h3 className="text-xl md:text-2xl font-black mb-5">
                Helpful Cost, Airline Cargo &amp; Legal Procedure Guides
              </h3>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/News/international-air-ambulance-worldwide-india-guide"
                  className="bg-medical-red/20 hover:bg-medical-red border border-medical-red/40 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
                >
                  Worldwide Air Ambulance (Dubai, USA, UK, SG ↔ India)
                </Link>
                <Link
                  href="/News/air-ambulance-service-cost-by-flight-india"
                  className="bg-medical-blue/30 hover:bg-medical-blue border border-medical-blue/40 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
                >
                  Air Ambulance Service &amp; Flight Transfer Cost India
                </Link>
                <Link
                  href="/News/icu-road-ambulance-cost-per-km-india"
                  className="bg-medical-blue/30 hover:bg-medical-blue border border-medical-blue/40 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
                >
                  Road ICU &amp; Ventilator Ambulance Cost Per Km India
                </Link>
                <Link
                  href="/News/dead-body-transportation-by-flight-guide"
                  className="bg-medical-red/20 hover:bg-medical-red border border-medical-red/30 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
                >
                  Dead Body Transport by Flight Cost (IndiGo &amp; Air India)
                </Link>
                <Link
                  href="/News/igi-airport-delhi-dead-body-cargo-apho-clearance-guide"
                  className="bg-white/5 hover:bg-medical-blue border border-white/10 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
                >
                  IGI Airport Delhi Cargo &amp; APHO Clearance
                </Link>
                <Link
                  href="/News/dead-body-transport-by-road-train-vs-flight-india"
                  className="bg-white/5 hover:bg-medical-blue border border-white/10 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
                >
                  Road Ambulance vs Flight vs Train Cost
                </Link>
                <Link
                  href="/News/international-repatriation-mortal-remains-india"
                  className="bg-white/5 hover:bg-medical-blue border border-white/10 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
                >
                  International Repatriation Embassy NOC Guide
                </Link>
                <Link
                  href="/News/dead-body-freezer-box-at-home-guide"
                  className="bg-white/5 hover:bg-medical-blue border border-white/10 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
                >
                  Freezer Box Temperature &amp; Rental FAQs
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
