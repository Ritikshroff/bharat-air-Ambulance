import React from "react";
import { guidesData } from "@/data/guidesData";
import Link from "next/link";
import { TrackedCallLink } from "@/components/TrackedCTA";
import {
  FaClock,
  FaCalendarAlt,
  FaArrowRight,
  FaBookOpen,
  FaPhoneAlt,
  FaShieldAlt,
} from "react-icons/fa";

export const metadata = {
  title: "Air Ambulance & Body Transfer Guides India | 24/7",
  description:
    "Guides on Worldwide & Domestic Air Ambulance, Road ICU rates, Flight Body Cargo, APHO customs & cremation in India. Call +91 95553 25902.",
  alternates: {
    canonical: "https://bhartiyanairambulanceservices.in/News",
  },
};

const GUIDE_GROUPS = [
  {
    title: "Most Read Cost & Procedure Guides",
    subtitle: "Top guides used by families across India for flight cargo, Road ICU & airport clearances.",
    match: (g) =>
      [
        "dead-body-transportation-by-flight-guide",
        "icu-road-ambulance-cost-per-km-india",
        "air-ambulance-service-cost-by-flight-india",
        "dead-body-embalming-zinc-coffin-charges-india-guide",
      ].includes(g.slug),
  },
  {
    title: "Varanasi, Ahmedabad, Gurgaon, Lucknow & Delhi NCR Local Guides",
    subtitle: "City-specific cremation ghats, funeral packages, hearse van (shav vahan), freezer box & hospital transfer guides.",
    match: (g) =>
      [
        "varanasi-manikarnika-harishchandra-ghat-cremation-hearse-guide",
        "varanasi-dead-body-freezer-box-shav-vahan-cost-guide",
        "ahmedabad-cremation-grounds-funeral-hearse-van-guide",
        "gurgaon-funeral-services-cremation-grounds-cost-guide",
        "lucknow-funeral-services-bhaisakund-gulala-ghat-guide",
        "delhi-ncr-funeral-service-package-cost-antim-sanskar-checklist",
        "cremation-grounds-delhi-ncr-list-timings",
        "delhi-ncr-hospitals-air-ambulance-flight-body-transfer-guide",
      ].includes(g.slug),
  },
  {
    title: "Air Ambulance Routes & Commercial Stretcher Guides",
    subtitle: "City-to-Delhi flight times, MEDIF stretcher rules, and worldwide evacuation guides.",
    match: (g) =>
      [
        "patna-to-delhi-air-ambulance-cost-time-guide",
        "nagpur-to-delhi-air-ambulance-cost-time-guide",
        "guwahati-kolkata-to-delhi-air-ambulance-guide",
        "bangalore-mumbai-to-delhi-air-ambulance-guide",
        "air-ambulance-vs-commercial-stretcher-when-to-choose-india",
        "indigo-air-india-commercial-flight-stretcher-medif-guide",
        "international-air-ambulance-worldwide-india-guide",
      ].includes(g.slug),
  },
  {
    title: "International Repatriation, Freezer Box & Transit Guides",
    subtitle: "Embassy NOC, APHO customs clearance, UAE/USA/UK/Canada repatriation & home freezer guides.",
    match: () => true,
  },
];

function GuideCard({ guide }) {
  return (
    <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group">
      <div>
        <div className="flex items-center justify-between text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
          <span className="bg-medical-blue/10 text-medical-blue px-3 py-1 rounded-full">
            {guide.category}
          </span>
          <span className="flex items-center gap-1">
            <FaClock /> {guide.readTime}
          </span>
        </div>

        <h3 className="text-xl md:text-2xl font-black text-medical-dark mb-4 group-hover:text-medical-blue transition-colors leading-snug">
          {guide.title}
        </h3>

        <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
          {guide.summary}
        </p>
      </div>

      <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
        <span className="text-xs text-gray-400 font-medium">
          By {guide.author}
        </span>
        <Link
          href={`/News/${guide.slug}`}
          className="inline-flex items-center gap-2 text-medical-red font-black text-sm hover:translate-x-1 transition-transform"
        >
          Read Guide <FaArrowRight />
        </Link>
      </div>
    </div>
  );
}

export default function GuidesAndNewsPage() {
  const used = new Set();
  const grouped = GUIDE_GROUPS.map((group) => {
    const items = guidesData.filter((g) => {
      if (used.has(g.slug)) return false;
      if (group.match(g)) {
        used.add(g.slug);
        return true;
      }
      return false;
    });
    return { ...group, items };
  }).filter((group) => group.items.length > 0);

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-medical-dark text-white py-20 md:py-28 relative overflow-hidden">
        <div className="container mx-auto px-5 relative z-10 text-center max-w-3xl">
          <span className="text-xs font-black text-medical-red tracking-widest uppercase mb-3 block">
            Emergency Knowledge Hub
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight">
            Legal Procedures & <br />
            <span className="text-medical-red">Medical Guides</span>
          </h1>
          <p className="text-gray-300 text-base md:text-xl font-medium leading-relaxed">
            Clear, transparent, and verified guides for Air Ambulance routes,
            Dead Body Flight Cargo, Varanasi &amp; Ahmedabad cremation ghats,
            Road ICU pricing, and international repatriation.
          </p>
        </div>
      </section>

      {/* Topic-Clustered Guides */}
      <section className="py-16 md:py-24 bg-medical-grey">
        <div className="container mx-auto px-5 max-w-6xl space-y-16">
          {grouped.map((group) => (
            <div key={group.title}>
              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-black text-medical-dark mb-2">
                  {group.title}
                </h2>
                <p className="text-gray-600 text-sm md:text-base">
                  {group.subtitle}
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                {group.items.map((guide) => (
                  <GuideCard key={guide.slug} guide={guide} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Emergency Help Banner */}
      <section className="py-16 bg-medical-blue text-white text-center">
        <div className="container mx-auto px-5">
          <h2 className="text-2xl md:text-4xl font-black mb-4">
            Need Immediate Help with Documentation or Cargo?
          </h2>
          <p className="text-white/80 text-sm md:text-base max-w-xl mx-auto mb-8">
            Our 24/7 command center coordinates directly with airlines, police,
            hospitals, and municipal authorities.
          </p>
          <TrackedCallLink
            href="tel:+919555325902"
            serviceName="News & Guides Hub - Documentation Help"
            cityName="Pan-India"
            className="inline-flex items-center gap-3 bg-medical-red hover:bg-medical-red-dark text-white px-8 py-4 rounded-xl font-black text-lg transition-transform active:scale-95 shadow-xl"
          >
            <FaPhoneAlt /> Call +91 95553 25902
          </TrackedCallLink>
        </div>
      </section>
    </div>
  );
}
