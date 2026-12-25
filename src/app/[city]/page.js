import React from "react";
import { cities, getCityData } from "@/data/cities";
import {
  servicesData,
  serviceToPrefixMap,
  resolveServiceFromSlug,
  getServiceFaqs,
  isValidServiceCityCombo,
  getServiceCityContent,
  LIVING_PATIENT_SERVICES,
} from "@/data/servicesData";
import {
  FaPhoneAlt,
  FaClock,
  FaCheckCircle,
  FaMapMarkerAlt,
  FaBuilding,
  FaArrowRight,
  FaWhatsapp,
  FaShieldAlt,
  FaStar,
  FaHospital,
  FaFire,
  FaLanguage,
  FaInfoCircle,
  FaPlane,
  FaRupeeSign,
} from "react-icons/fa";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TrackedCallLink, TrackedWhatsAppLink } from "@/components/TrackedCTA";

export async function generateStaticParams() {
  const params = [];
  for (const [serviceId, prefix] of Object.entries(serviceToPrefixMap)) {
    for (const city of cities) {
      if (isValidServiceCityCombo(serviceId, city.slug)) {
        params.push({
          city: `${prefix}${city.slug}`,
        });
      }
    }
  }
  return params;
}

export async function generateMetadata({ params }) {
  const fullSlug = params.city;
  const resolution = resolveServiceFromSlug(fullSlug);

  if (!resolution.isValid || !isValidServiceCityCombo(resolution.serviceId, resolution.citySlug)) {
    return { title: "Page Not Found" };
  }

  const { service, citySlug } = resolution;
  const cityData = getCityData(citySlug);
  const cityName = cityData.name;

  const varanasiOverrides =
    citySlug === "varanasi"
      ? {
          "hearse-van-services": {
            title: "Hearse Van & Shav Vahan in Varanasi | 24/7 Care",
            desc: "24/7 Shav Vahan & AC Hearse Van in Varanasi (BHU, Lanka, Sigra to Manikarnika & Harishchandra Ghat). 20-min dispatch. Call +91 95553 25902.",
          },
          "cremation-services": {
            title: "Cremation Services in Varanasi | Manikarnika Ghat",
            desc: "24/7 Cremation & Antim Sanskar at Manikarnika & Harishchandra Ghat, Varanasi. Electric/Wood slot, Samagri & Pandit. Call +91 95553 25902.",
          },
          "funeral-services": {
            title: "Funeral Services in Varanasi | 24/7 Antim Sanskar",
            desc: "24/7 End-to-End Funeral Management in Varanasi. Freezer Box, Shav Vahan, Ghat Slot, Samagri & Pandit. Call +91 95553 25902.",
          },
          "freezer-box-services": {
            title: "Dead Body Freezer Box in Varanasi | 30-Min Care",
            desc: "24/7 -10°C Dead Body Freezer Box on rent in Varanasi (Lanka, Sigra, Bhelupur, BHU). 30-min doorstep setup. Call +91 95553 25902.",
          },
          "asthi-visarjan": {
            title: "Asthi Visarjan in Varanasi | Kashi Ganga Ghats",
            desc: "Sacred Asthi Visarjan at Varanasi Ganga Ghats with Vedic Purohit, boat, samagri & courier/video option. Call +91 95553 25902.",
          },
        }[service.id]
      : null;

  const rawTitle =
    service.id === "air-ambulance"
      ? `Air Ambulance Service in ${cityName} | 24/7`
      : service.id === "ambulance-service"
      ? `Ambulance Service in ${cityName} | 24/7 ICU`
      : `${service.name} in ${cityName} | 24/7 Care`;
  const pageTitle = varanasiOverrides
    ? varanasiOverrides.title
    : rawTitle.length <= 60
    ? rawTitle
    : service.id === "air-ambulance"
    ? `Air Ambulance Service in ${cityName}`
    : `${service.name} in ${cityName}`;

  const zonesBrief = cityData.zones?.slice(0, 2).join(", ") || cityName;
  const rawDesc =
    service.id === "air-ambulance"
      ? `24/7 Air Ambulance & Flight ICU in ${cityName}. Delhi NCR & Pan-India charter & stretcher. Call +91 95553 25902.`
      : service.id === "ambulance-service"
      ? `24/7 Road ICU, Ventilator & BLS Ambulance in ${cityName} (${zonesBrief}). 15-min dispatch. Call +91 95553 25902.`
      : `24/7 ${service.name} in ${cityName} (${zonesBrief}). Fast dispatch & transparent rates. Call +91 95553 25902.`;
  const pageDesc = varanasiOverrides
    ? varanasiOverrides.desc
    : rawDesc.length <= 155
    ? rawDesc
    : `24/7 ${service.name} in ${cityName}. 15-30 min dispatch & transparent rates. Call +91 95553 25902.`;

  return {
    title: pageTitle,
    description: pageDesc,
    keywords: `${service.name.toLowerCase()} service in ${cityName}, ${service.name.toLowerCase()} in ${cityName}, ambulance service in ${cityName}, ambulance service by flight, ${service.name.toLowerCase()} near me, ${service.alternateNames ? service.alternateNames.join(", ") : ""}`,
    alternates: {
      canonical: `https://bhartiyanairambulanceservices.in/${fullSlug}`,
    },
    openGraph: {
      title: pageTitle,
      description: pageDesc,
      url: `https://bhartiyanairambulanceservices.in/${fullSlug}`,
      type: "website",
      images: [{ url: service.imgSrc || "/images/slide1.jpg" }],
    },
  };
}

export default function DynamicProgrammaticLandingPage({ params }) {
  const fullSlug = params.city;
  const resolution = resolveServiceFromSlug(fullSlug);

  if (!resolution.isValid || !isValidServiceCityCombo(resolution.serviceId, resolution.citySlug)) {
    notFound();
  }

  const { service, citySlug } = resolution;
  const cityData = getCityData(citySlug);

  if (!cityData) {
    notFound();
  }

  const cityName = cityData.name;
  const faqs = getServiceFaqs(service.id, cityData, cityName);
  const isLivingPatientService = LIVING_PATIENT_SERVICES.includes(service.id);
  const { directAnswer, overviewText, operationSummary, pricingRows, localizedFeatures } =
    getServiceCityContent(service, cityData);

  const schemaDescription = isLivingPatientService
    ? `24/7 Emergency ${service.name} (${service.hindiName || ""}) in ${cityName}. Fast ICU & ventilator dispatch, hospital-to-hospital & ${cityData.airport} transfer with transparent pricing.`
    : service.id === "dead-body-transportation" || service.id === "repatriation-services"
    ? `24/7 ${service.name} (${service.hindiName || ""}) in ${cityName}. Certified embalming, sealed zinc coffins, ${cityData.airport} cargo & APHO clearances with transparent pricing.`
    : `24/7 ${service.name} (${service.hindiName || ""}) in ${cityName}. 15-30 minute dispatch, hospital & cremation ground coordination with transparent pricing.`;

  // Google Schema.org Structured Data: EmergencyService + FAQPage + BreadcrumbList + Speakable (AEO & GEO optimized)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EmergencyService",
        "@id": `https://bhartiyanairambulanceservices.in/${fullSlug}#service`,
        name: `Bharat ${service.name} in ${cityName}`,
        alternateName: [
          service.hindiName || service.name,
          ...(service.alternateNames || []),
        ],
        description: schemaDescription,
        url: `https://bhartiyanairambulanceservices.in/${fullSlug}`,
        image: `https://bhartiyanairambulanceservices.in${service.imgSrc || "/images/slide1.jpg"}`,
        telephone: "+919555325902",
        priceRange: "₹₹",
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
        areaServed: {
          "@type": "City",
          name: cityName,
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: cityName,
          addressRegion: cityName,
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: cityData.geo?.latitude || 28.6139,
          longitude: cityData.geo?.longitude || 77.209,
        },
        provider: {
          "@type": "Organization",
          name: "Bharat Air Ambulance and Funeral Logistics",
          url: "https://bhartiyanairambulanceservices.in",
          telephone: "+919555325902",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `https://bhartiyanairambulanceservices.in/${fullSlug}#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `https://bhartiyanairambulanceservices.in/${fullSlug}#breadcrumb`,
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
          {
            "@type": "ListItem",
            position: 4,
            name: `${service.name} in ${cityName}`,
            item: `https://bhartiyanairambulanceservices.in/${fullSlug}`,
          },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `https://bhartiyanairambulanceservices.in/${fullSlug}#webpage`,
        url: `https://bhartiyanairambulanceservices.in/${fullSlug}`,
        name: `${service.name} in ${cityName}`,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [
            ".aeo-quick-answer",
            ".aeo-faq-question",
            ".aeo-faq-answer",
          ],
        },
      },
    ],
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Bharat Emergency Support, I need immediate assistance for ${service.name} in ${cityName}. Please contact me.`
  );

  return (
    <div className="bg-white overflow-x-hidden">
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:py-28 bg-medical-blue overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={service.imgSrc || "/images/slide1.jpg"}
            alt={`${service.name} in ${cityName}`}
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-medical-blue/90 via-medical-blue/95 to-medical-blue lg:bg-gradient-to-r"></div>
        </div>

        <div className="container mx-auto px-5 relative z-10 text-center lg:text-left">
          {/* Breadcrumb path */}
          <nav className="flex items-center justify-center lg:justify-start gap-2 text-white/60 text-xs md:text-sm mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <span>/</span>
            <span className="text-white font-semibold">
              {service.name} in {cityName}
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row items-center gap-10 md:gap-16">
            <div className="lg:w-3/5">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-medical-red rounded-full text-white text-[10px] md:text-xs font-black tracking-widest uppercase mb-4 animate-pulse shadow-lg shadow-medical-red/40">
                <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
                24/7 Verified Dispatch &bull; 15-30 Min Arrival
              </div>

              {/* Vernacular Label Badge */}
              {service.hindiName && (
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-lg text-white/90 text-xs font-bold mb-4 ml-0 lg:ml-2">
                  <FaLanguage className="text-medical-red-light" />
                  {service.hindiName}
                </div>
              )}

              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
                {service.name} <br className="hidden sm:block" />
                <span className="text-medical-red-light">in {cityName}</span>
              </h1>

              <p className="text-base md:text-xl text-white/90 mb-8 max-w-2xl leading-relaxed font-medium">
                Dignified, prompt, and licensed 24/7 support across {cityName}.
                Coordinated by experienced command center specialists with direct
                hospital and ground network access.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start max-w-md mx-auto lg:mx-0">
                <TrackedCallLink
                  href="tel:+919555325902"
                  serviceName={service.name}
                  cityName={cityName}
                  className="flex items-center justify-center gap-3 bg-white text-medical-blue hover:bg-medical-red hover:text-white px-8 py-4 md:py-5 rounded-2xl font-black text-lg md:text-xl transition-all shadow-2xl active:scale-95 group w-full sm:w-auto"
                >
                  <FaPhoneAlt className="group-hover:rotate-12 transition-transform text-medical-red group-hover:text-white" />
                  +91-95553 25902
                </TrackedCallLink>
                <TrackedWhatsAppLink
                  href={`https://wa.me/919555325902?text=${whatsappMessage}`}
                  serviceName={service.name}
                  cityName={cityName}
                  className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white px-8 py-4 md:py-5 rounded-2xl font-black text-lg md:text-xl transition-all shadow-2xl active:scale-95 w-full sm:w-auto"
                >
                  <FaWhatsapp size={24} />
                  WhatsApp
                </TrackedWhatsAppLink>
              </div>

              <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4 text-white/80 text-[10px] md:text-xs font-bold uppercase tracking-wider">
                <span className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-400" /> Transparent Pricing
                </span>
                <span className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-400" /> Pan-{cityName} Coverage
                </span>
                <span className="flex items-center gap-2">
                  <FaShieldAlt className="text-green-400" /> Government & Hospital Compliant
                </span>
              </div>
            </div>

            {/* Quick Status Box */}
            <div className="w-full lg:w-2/5">
              <div className="bg-white/10 backdrop-blur-xl p-6 md:p-8 rounded-[2rem] border border-white/20 shadow-2xl text-white space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <span className="text-xs font-bold uppercase tracking-widest text-white/70">
                    City Hub
                  </span>
                  <span className="font-black text-base md:text-lg">{cityName} Central</span>
                </div>
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <span className="text-xs font-bold uppercase tracking-widest text-white/70">
                    Avg Response
                  </span>
                  <span className="font-black text-base md:text-lg text-green-300">
                    15-30 Mins
                  </span>
                </div>
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <span className="text-xs font-bold uppercase tracking-widest text-white/70">
                    Availability
                  </span>
                  <span className="font-black text-base md:text-lg text-medical-red-light">
                    24 Hours / 365 Days
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-white/70">
                    Operational Base
                  </span>
                  <span className="font-bold text-xs md:text-sm text-right max-w-[200px]">
                    {cityData.zones ? cityData.zones.slice(0, 2).join(", ") : cityName}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AEO & GEO Direct Answer Summary Block (AI Overviews & Perplexity Target) */}
      <section className="bg-medical-grey py-8 border-b border-gray-200">
        <div className="container mx-auto px-5 max-w-5xl">
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-medical-blue/10 shadow-md">
            <div className="flex items-center gap-3 text-medical-blue mb-3 font-black text-sm uppercase tracking-wider">
              <FaInfoCircle className="text-lg" />
              <span>Direct Answer &bull; {service.name} in {cityName}</span>
            </div>
            <p className="aeo-quick-answer text-base md:text-lg font-medium text-gray-800 leading-relaxed mb-6">
              {directAnswer}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-bold pt-4 border-t border-gray-100">
              <div className="p-3 bg-medical-grey rounded-xl">
                <span className="text-gray-400 block mb-1 uppercase text-[10px]">Response Time</span>
                <span className="text-medical-dark text-sm">15-30 Minutes</span>
              </div>
              <div className="p-3 bg-medical-grey rounded-xl">
                <span className="text-gray-400 block mb-1 uppercase text-[10px]">Vernacular Term</span>
                <span className="text-medical-dark text-sm truncate block">{service.hindiName?.split("(")[0] || service.name}</span>
              </div>
              <div className="p-3 bg-medical-grey rounded-xl">
                <span className="text-gray-400 block mb-1 uppercase text-[10px]">Key Hospital</span>
                <span className="text-medical-dark text-sm truncate block">{cityData.hospitals[0]}</span>
              </div>
              <div className="p-3 bg-medical-grey rounded-xl">
                <span className="text-gray-400 block mb-1 uppercase text-[10px]">Emergency Line</span>
                <span className="text-medical-red text-sm font-black">+91 95553 25902</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Details & Features */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-5">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-black text-medical-blue tracking-widest uppercase mb-2 block">
                Standard of Care in {cityName}
              </span>
              <h2 className="text-3xl md:text-5xl font-black text-medical-dark mb-6 leading-tight">
                Why Families Trust Our <br />
                <span className="text-medical-red">{service.name}</span>
              </h2>
              <p className="text-gray-600 text-base md:text-lg mb-8 leading-relaxed">
                {overviewText}
              </p>

              <div className="space-y-4">
                {(localizedFeatures || service.features).map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-4 p-4 bg-medical-grey rounded-2xl border border-gray-100"
                  >
                    <FaCheckCircle className="text-medical-red text-xl shrink-0 mt-0.5" />
                    <span className="font-bold text-medical-dark text-sm md:text-base">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative space-y-6">
              <div className="relative h-[300px] md:h-[400px] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-medical-grey">
                <img
                  src={service.imgSrc || "/images/slide1.jpg"}
                  alt={`${service.name} execution in ${cityName}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 right-4 bg-medical-dark/95 text-white px-5 py-3.5 rounded-2xl shadow-xl flex items-center gap-3">
                  <div className="w-10 h-10 bg-medical-red rounded-xl flex items-center justify-center shrink-0">
                    <FaStar className="text-white text-lg" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-400">Delhi NCR &amp; Pan-India</p>
                    <p className="text-sm font-black">15,000+ Cases Handled</p>
                  </div>
                </div>
              </div>

              {/* Transparent Rate & Package Card */}
              <div className="bg-medical-grey rounded-3xl p-6 md:p-7 border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <h3 className="text-lg font-black text-medical-dark flex items-center gap-2">
                    <FaRupeeSign className="text-medical-red" />
                    Estimated {service.name} Cost ({cityName})
                  </h3>
                  <span className="text-[11px] font-bold text-medical-blue bg-white px-3 py-1 rounded-full border border-medical-blue/20">
                    No Hidden Fees
                  </span>
                </div>
                <div className="space-y-3">
                  {pricingRows.map((row, rIdx) => (
                    <div
                      key={rIdx}
                      className="bg-white p-3.5 rounded-2xl border border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <p className="text-sm font-bold text-medical-dark">{row.label}</p>
                        <p className="text-xs text-gray-500">{row.note}</p>
                      </div>
                      <span className="text-sm font-black text-medical-blue shrink-0">
                        {row.range}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-gray-500 mt-3 font-medium">
                  *Exact quote shared on call (+91 95553 25902) within 5 minutes based on distance, medical equipment, or airline sector.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Infrastructure: Hospitals & Cremation Grounds in City */}
      <section className="py-16 md:py-24 bg-medical-grey">
        <div className="container mx-auto px-5">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-black text-medical-blue tracking-widest uppercase mb-2 block">
              Local Network
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-medical-dark mb-4">
              {cityName} Local Operational Reach
            </h2>
            <p className="text-gray-600 text-sm md:text-base">
              {cityData.localContext}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Hospitals Card */}
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <div className="w-12 h-12 bg-medical-blue/10 rounded-2xl flex items-center justify-center text-medical-blue text-2xl mb-6">
                <FaHospital />
              </div>
              <h3 className="text-xl font-black text-medical-dark mb-4">
                Hospital Tie-ups & Coordination
              </h3>
              <p className="text-xs text-gray-500 mb-6">
                Direct bedside handover and emergency paperwork clearance in {cityName}:
              </p>
              <ul className="space-y-3">
                {cityData.hospitals.slice(0, 4).map((hosp, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm font-bold text-gray-700">
                    <span className="w-2 h-2 bg-medical-blue rounded-full"></span>
                    {hosp}
                  </li>
                ))}
              </ul>
            </div>

            {/* Conditional 2nd Card: ICU Equipment & Air Corridor for Living Patients, Cremation/Mortuaries for Funeral/Cargo */}
            {isLivingPatientService ? (
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-medical-red/10 rounded-2xl flex items-center justify-center text-medical-red text-2xl mb-6">
                  <FaPlane />
                </div>
                <h3 className="text-xl font-black text-medical-dark mb-4">
                  ICU Equipment &amp; Flight Corridor
                </h3>
                <p className="text-xs text-gray-500 mb-6">
                  Onboard critical-care readiness via {cityData.airport} &amp; Delhi NCR Hub:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2 text-sm font-bold text-gray-700">
                    <span className="w-2 h-2 bg-medical-red rounded-full"></span>
                    ICU Transport Ventilator, BiPAP &amp; Oxygen Manifold
                  </li>
                  <li className="flex items-center gap-2 text-sm font-bold text-gray-700">
                    <span className="w-2 h-2 bg-medical-red rounded-full"></span>
                    Multipara Monitor, Defibrillator &amp; Syringe Pumps
                  </li>
                  <li className="flex items-center gap-2 text-sm font-bold text-gray-700">
                    <span className="w-2 h-2 bg-medical-red rounded-full"></span>
                    Critical Care Doctor &amp; Trained ICU Paramedics
                  </li>
                  <li className="flex items-center gap-2 text-sm font-bold text-gray-700">
                    <span className="w-2 h-2 bg-medical-red rounded-full"></span>
                    Direct Transfer via {cityData.airport} &amp; Delhi IGI
                  </li>
                </ul>
              </div>
            ) : (
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-medical-red/10 rounded-2xl flex items-center justify-center text-medical-red text-2xl mb-6">
                  <FaFire />
                </div>
                <h3 className="text-xl font-black text-medical-dark mb-4">
                  {service.id === "dead-body-transportation" || service.id === "repatriation-services"
                    ? "Mortuary & Airport Cargo Hubs"
                    : "Cremation Grounds & Ghats"}
                </h3>
                <p className="text-xs text-gray-500 mb-6">
                  {service.id === "dead-body-transportation" || service.id === "repatriation-services"
                    ? `Certified cold storage, embalming & cargo dispatch in ${cityName}:`
                    : "Slot booking, samagri setup, and hearse van transport to:"}
                </p>
                <ul className="space-y-3">
                  {(service.id === "dead-body-transportation" || service.id === "repatriation-services"
                    ? [
                        cityData.airport,
                        ...(cityData.mortuaries || [`Civil Hospital Mortuary ${cityName}`]),
                      ]
                    : cityData.cremationGrounds || [
                        `Municipal Cremation Ground ${cityName}`,
                        `Electric Crematorium ${cityName}`,
                      ]
                  )
                    .slice(0, 4)
                    .map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm font-bold text-gray-700">
                        <span className="w-2 h-2 bg-medical-red rounded-full"></span>
                        {item}
                      </li>
                    ))}
                </ul>
              </div>
            )}

            {/* Areas / Zones Card */}
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <div className="w-12 h-12 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-600 text-2xl mb-6">
                <FaMapMarkerAlt />
              </div>
              <h3 className="text-xl font-black text-medical-dark mb-4">
                Priority Local Delivery Zones
              </h3>
              <p className="text-xs text-gray-500 mb-6">
                Guaranteed 15 to 30-minute rapid dispatch across:
              </p>
              <div className="flex flex-wrap gap-2">
                {(cityData.zones || [cityName, "Central", "North", "South", "East", "West"]).map(
                  (zone, i) => (
                    <span
                      key={i}
                      className="bg-medical-grey px-3 py-1.5 rounded-lg text-xs font-bold text-gray-700 border border-gray-200"
                    >
                      {zone}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service-Matched Local Case Study */}
      <section className="py-16 md:py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-5">
          <div className="bg-medical-dark rounded-[2.5rem] md:rounded-[3.5rem] p-8 md:p-16 text-white relative shadow-2xl">
            <div className="relative z-10 max-w-3xl">
              <span className="text-medical-red text-xs font-black tracking-widest uppercase mb-4 block">
                {operationSummary.tag} &bull; {cityName}
              </span>
              <h3 className="text-2xl md:text-4xl font-black mb-6">
                {operationSummary.title}
              </h3>
              <p className="text-gray-300 text-base md:text-xl font-medium leading-relaxed italic mb-8">
                &ldquo;{operationSummary.detail}&rdquo;
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-400">
                <span>Origin: {operationSummary.from}</span>
                <span>&bull;</span>
                <span>Destination: {operationSummary.to}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local FAQs Section (Google FAQ Schema Powered + Speakable) */}
      {faqs.length > 0 && (
        <section className="py-16 md:py-24 bg-medical-grey">
          <div className="container mx-auto px-5 max-w-4xl">
            <div className="text-center mb-12">
              <span className="text-xs font-black text-medical-blue tracking-widest uppercase mb-2 block">
                Got Questions?
              </span>
              <h2 className="text-3xl md:text-5xl font-black text-medical-dark leading-tight">
                Frequently Asked Questions &bull; {cityName}
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm"
                >
                  <h3 className="aeo-faq-question text-lg md:text-xl font-black text-medical-dark mb-3 flex items-start gap-3">
                    <span className="bg-medical-blue text-white w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 text-xs">
                      ?
                    </span>
                    {faq.q}
                  </h3>
                  <p className="aeo-faq-answer text-gray-600 text-sm md:text-base leading-relaxed pl-10">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Internal Linking Mesh: Other Services in This City & Same Service in Other Cities */}
      <section className="py-16 md:py-24 bg-medical-dark text-white">
        <div className="container mx-auto px-5">
          {/* Services in this city */}
          <div className="mb-14">
            <h3 className="text-xl md:text-2xl font-black mb-6 text-center md:text-left">
              Other 24/7 Services in <span className="text-medical-red">{cityName}</span>
            </h3>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              {Object.entries(serviceToPrefixMap)
                .filter(([id]) => id !== service.id && isValidServiceCityCombo(id, citySlug))
                .map(([id, prefix]) => {
                  const s = servicesData.find((item) => item.id === id);
                  if (!s) return null;
                  return (
                    <Link
                      key={id}
                      href={`/${prefix}${citySlug}`}
                      className="bg-white/10 hover:bg-medical-red border border-white/10 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
                    >
                      {s.name} in {cityName}
                    </Link>
                  );
                })}
            </div>
          </div>

          {/* Same service in other major cities */}
          <div className="pt-10 border-t border-white/10">
            <h3 className="text-xl md:text-2xl font-black mb-6 text-center md:text-left">
              {service.name} in Other Major Indian Cities &amp; Neighborhoods
            </h3>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              {cities
                .filter((c) => c.slug !== citySlug && isValidServiceCityCombo(service.id, c.slug))
                .slice(0, 22)
                .map((c) => (
                  <Link
                    key={c.slug}
                    href={`/${serviceToPrefixMap[service.id]}${c.slug}`}
                    className="bg-white/5 hover:bg-medical-blue border border-white/10 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
                  >
                    {service.name} in {c.name}
                  </Link>
                ))}
            </div>
          </div>

          {/* Essential Cost, Cargo & Legal Procedure Guides */}
          <div className="mt-10 pt-10 border-t border-white/10">
            <h3 className="text-xl md:text-2xl font-black mb-6 text-center md:text-left">
              Cost Breakdown, Airport Cargo &amp; Legal Procedure Guides
            </h3>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              {citySlug === "varanasi" && (
                <>
                  <Link
                    href="/News/varanasi-manikarnika-harishchandra-ghat-cremation-hearse-guide"
                    className="bg-medical-red/30 hover:bg-medical-red border border-medical-red/50 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
                  >
                    Varanasi Manikarnika &amp; Harishchandra Ghat Guide
                  </Link>
                  <Link
                    href="/News/varanasi-dead-body-freezer-box-shav-vahan-cost-guide"
                    className="bg-medical-red/30 hover:bg-medical-red border border-medical-red/50 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
                  >
                    Varanasi Freezer Box &amp; Shav Vahan Cost
                  </Link>
                </>
              )}
              {citySlug === "ahmedabad" && (
                <Link
                  href="/News/ahmedabad-cremation-grounds-funeral-hearse-van-guide"
                  className="bg-medical-red/30 hover:bg-medical-red border border-medical-red/50 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
                >
                  Ahmedabad Cremation Grounds &amp; Hearse Guide
                </Link>
              )}
              {citySlug === "gurgaon" && (
                <Link
                  href="/News/gurgaon-funeral-services-cremation-grounds-cost-guide"
                  className="bg-medical-red/30 hover:bg-medical-red border border-medical-red/50 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
                >
                  Gurgaon Funeral Services &amp; Cost Guide
                </Link>
              )}
              {citySlug === "lucknow" && (
                <Link
                  href="/News/lucknow-funeral-services-bhaisakund-gulala-ghat-guide"
                  className="bg-medical-red/30 hover:bg-medical-red border border-medical-red/50 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
                >
                  Lucknow Bhainsa Kund &amp; Gulala Ghat Guide
                </Link>
              )}
              {["delhi", "delhi-ncr", "noida", "ghaziabad", "faridabad", "gurgaon"].includes(citySlug) && (
                <Link
                  href="/News/delhi-ncr-funeral-service-package-cost-antim-sanskar-checklist"
                  className="bg-medical-red/25 hover:bg-medical-red border border-medical-red/45 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
                >
                  Delhi NCR Funeral Package Cost &amp; Checklist
                </Link>
              )}
              {["patna", "bhagalpur", "darbhanga"].includes(citySlug) && (
                <Link
                  href="/News/patna-to-delhi-air-ambulance-cost-time-guide"
                  className="bg-medical-red/30 hover:bg-medical-red border border-medical-red/50 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
                >
                  Patna to Delhi Air Ambulance Cost &amp; Time
                </Link>
              )}
              {citySlug === "nagpur" && (
                <Link
                  href="/News/nagpur-to-delhi-air-ambulance-cost-time-guide"
                  className="bg-medical-red/30 hover:bg-medical-red border border-medical-red/50 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
                >
                  Nagpur to Delhi Air Ambulance Cost &amp; Time
                </Link>
              )}
              {["guwahati", "kolkata", "siliguri"].includes(citySlug) && (
                <Link
                  href="/News/guwahati-kolkata-to-delhi-air-ambulance-guide"
                  className="bg-medical-red/30 hover:bg-medical-red border border-medical-red/50 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
                >
                  Guwahati &amp; Kolkata to Delhi Air Ambulance
                </Link>
              )}
              {["bangalore", "mumbai", "whitefield", "koramangala", "andheri", "bandra", "navi-mumbai", "thane"].includes(citySlug) && (
                <Link
                  href="/News/bangalore-mumbai-to-delhi-air-ambulance-guide"
                  className="bg-medical-red/30 hover:bg-medical-red border border-medical-red/50 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
                >
                  Bangalore &amp; Mumbai to Delhi Air Ambulance
                </Link>
              )}
              {(service.id === "dead-body-transportation" || service.id === "repatriation-services") && (
                <Link
                  href="/News/dead-body-embalming-zinc-coffin-charges-india-guide"
                  className="bg-medical-blue/40 hover:bg-medical-blue border border-medical-blue/60 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
                >
                  Embalming &amp; Zinc Coffin Charges India
                </Link>
              )}
              {service.id === "air-ambulance" && (
                <Link
                  href="/News/air-ambulance-vs-commercial-stretcher-when-to-choose-india"
                  className="bg-medical-blue/40 hover:bg-medical-blue border border-medical-blue/60 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
                >
                  Air Ambulance vs Commercial Stretcher Guide
                </Link>
              )}
              <Link
                href="/News/delhi-ncr-hospitals-air-ambulance-flight-body-transfer-guide"
                className="bg-medical-red/20 hover:bg-medical-red border border-medical-red/40 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
              >
                Delhi NCR Hospitals Air Ambulance &amp; Flight Transfer
              </Link>
              <Link
                href="/News/indigo-air-india-commercial-flight-stretcher-medif-guide"
                className="bg-medical-blue/30 hover:bg-medical-blue border border-medical-blue/40 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
              >
                IndiGo &amp; Air India Flight Stretcher (MEDIF) Guide
              </Link>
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
                Dead Body Transport by Flight Cost &amp; NOC Rules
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
                International Repatriation Embassy NOC Checklist
              </Link>
              <Link
                href="/News/dead-body-freezer-box-at-home-guide"
                className="bg-white/5 hover:bg-medical-blue border border-white/10 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
              >
                Dead Body Freezer Box Temperature &amp; Rental Guide
              </Link>
              <Link
                href="/News/cremation-grounds-delhi-ncr-list-timings"
                className="bg-white/5 hover:bg-medical-blue border border-white/10 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all"
              >
                Delhi NCR Cremation Grounds &amp; Timings
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Emergency Action Banner */}
      <section className="py-12 bg-medical-red text-white text-center">
        <div className="container mx-auto px-5">
          <h2 className="text-2xl md:text-4xl font-black mb-4">
            Need {service.name} in {cityName} Right Now?
          </h2>
          <p className="text-white/90 text-sm md:text-lg max-w-xl mx-auto mb-8 font-medium">
            Our 24/7 dispatch coordinator is ready to assist you immediately. No waiting, no delays.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <TrackedCallLink
              href="tel:+919555325902"
              serviceName={service.name}
              cityName={cityName}
              className="bg-white text-medical-dark hover:bg-gray-100 px-8 py-4 rounded-2xl font-black text-lg transition-transform active:scale-95 shadow-xl flex items-center justify-center gap-3"
            >
              <FaPhoneAlt /> Call +91 95553 25902
            </TrackedCallLink>
            <TrackedWhatsAppLink
              href={`https://wa.me/919555325902?text=${whatsappMessage}`}
              serviceName={service.name}
              cityName={cityName}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-2xl font-black text-lg transition-transform active:scale-95 shadow-xl flex items-center justify-center gap-3"
            >
              <FaWhatsapp size={22} /> WhatsApp Helpline
            </TrackedWhatsAppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
