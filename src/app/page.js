import Link from "next/link";
import HeroSection from "../components/HeroSection";
import ServiceCards from "../components/ServiceCards";
import Statistics from "../components/Statistics";
import FAQ from "../components/FAQ";
import Tetomonial from "../components/Tetomonial";
import { TrackedCallLink } from "@/components/TrackedCTA";
import {
  FaPhoneAlt,
  FaClock,
  FaCheckCircle,
  FaGlobeAmericas,
} from "react-icons/fa";

export const metadata = {
  title: "Air Ambulance India & Worldwide | Road ICU & Cargo (24/7)",
  description:
    "24/7 Air Ambulance Worldwide & Pan-India from Delhi IGI Airport. Road ICU Ambulance & Dead Body Flight Cargo/Repatriation. Call +91 95553 25902.",
  alternates: {
    canonical: "https://bhartiyanairambulanceservices.in",
  },
};

const ALL_INDIAN_STATES_AND_UTS = [
  "Delhi NCR", "Maharashtra", "Uttar Pradesh", "Bihar", "Gujarat", "Rajasthan",
  "Karnataka", "Tamil Nadu", "Telangana", "West Bengal", "Odisha", "Madhya Pradesh",
  "Chhattisgarh", "Jharkhand", "Assam", "Punjab", "Haryana", "Kerala",
  "Uttarakhand", "Himachal Pradesh", "Jammu & Kashmir", "Andhra Pradesh", "Goa",
  "Tripura", "Manipur", "Meghalaya", "Nagaland", "Mizoram", "Arunachal Pradesh",
  "Sikkim", "Chandigarh", "Puducherry", "Ladakh",
];

export default function Home() {
  const globalCorridors = [
    { label: "Worldwide Air Ambulance Guide", href: "/News/international-air-ambulance-worldwide-india-guide" },
    { label: "Delhi ↔ Pan-India Air Ambulance", href: "/News/air-ambulance-service-cost-by-flight-india" },
    { label: "UAE / Dubai ↔ India", href: "/News/uae-dubai-to-india-dead-body-repatriation-guide" },
    { label: "USA ↔ Delhi / India", href: "/News/usa-to-india-dead-body-repatriation-guide" },
    { label: "UK & Canada ↔ India", href: "/News/uk-canada-to-india-dead-body-repatriation-guide" },
    { label: "Singapore, Saudi & Qatar", href: "/News/international-repatriation-mortal-remains-india" },
    { label: "Road ICU Ambulance Cost/Km", href: "/News/icu-road-ambulance-cost-per-km-india" },
    { label: "All Air Ambulance Services", href: "/services/air-ambulance" },
  ];

  return (
    <main className="bg-white">
      <HeroSection />

      {/* Trust Bar - Mobile Scrollable, Desktop Fixed */}
      <div className="bg-medical-blue py-6">
        <div className="container mx-auto px-4 flex items-center justify-between gap-8 md:gap-4 overflow-x-auto scrollbar-hide">
          {[
            { icon: <FaClock />, text: "24/7 Flight & Ground Dispatch" },
            { icon: <FaCheckCircle />, text: "Charter Jet & Road ICU" },
            { icon: <FaGlobeAmericas />, text: "All 28 States & Worldwide Support" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 text-white shrink-0"
            >
              <span className="text-xl md:text-2xl opacity-60">
                {item.icon}
              </span>
              <span className="font-bold text-sm md:text-base">
                {item.text}
              </span>
            </div>
          ))}
          <TrackedCallLink
            href="tel:+919555325902"
            serviceName="Homepage Trust Bar"
            cityName="Pan-India"
            className="hidden lg:flex items-center gap-3 border-l border-white/20 pl-6 h-8 font-black text-lg text-white hover:text-medical-red-light transition-colors"
          >
            <FaPhoneAlt className="text-sm" />
            Call: +9195553 25902
          </TrackedCallLink>
        </div>
      </div>

      {/* Services Section */}
      <section className="py-20 md:py-32 bg-medical-grey">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-20">
            <h2 className="text-sm font-black text-medical-blue tracking-widest uppercase mb-4">
              Our Expertise
            </h2>
            <p className="text-3xl md:text-5xl lg:text-6xl font-black text-medical-dark leading-tight">
              Comprehensive <span className="text-medical-red">Medical</span>{" "}
              Services
            </p>
          </div>
          <ServiceCards />
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-black text-medical-dark mb-8 md:mb-12 leading-[1.1]">
                Worldwide Air Ambulance &amp; <br />
                <span className="text-medical-blue">All-India Interstate Dispatch</span>
              </h2>
              <div className="space-y-10 md:space-y-12">
                {[
                  {
                    step: "01",
                    title: "24/7 Global & Delhi NCR Command",
                    desc: "Call from any Indian state or abroad (Dubai, Saudi, Qatar, USA, UK, Canada, Singapore, Europe) with hospital & patient details.",
                  },
                  {
                    step: "02",
                    title: "Flight Permits, Stretcher & Airport Clearances",
                    desc: "Immediate MEDIF airline stretcher / Charter Jet takeoff permits, DGCA routing, Embassy NOC, or APHO customs clearance.",
                  },
                  {
                    step: "03",
                    title: "Bed-to-Bed ICU Flight or Road Transfer",
                    desc: "Critical-care doctors onboard Charter/Commercial flights, GPS Road ICU Ventilator vans, or dignified mortal remains transit across every Indian state.",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6 md:gap-8 items-start">
                    <div className="text-5xl md:text-7xl font-black text-medical-blue/10 leading-none shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="text-lg md:text-2xl font-bold text-medical-dark mb-2 md:mb-3">
                        {item.title}
                      </h3>
                      <p className="text-gray-500 text-sm md:text-base leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative mt-12 lg:mt-0">
              <div className="bg-medical-blue-light rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-14 relative z-10 border border-medical-blue/5">
                <h3 className="text-2xl md:text-3xl font-black text-medical-blue mb-4">
                  Worldwide &amp; All-28-States Reach
                </h3>
                <p className="text-medical-dark/70 mb-6 md:mb-8 font-medium text-sm md:text-lg">
                  Direct <strong>Delhi IGI (DEL)</strong> &amp; metro airport corridors connecting{" "}
                  <strong>UAE, Saudi, Qatar, USA, UK, Canada, Singapore &amp; Australia</strong>{" "}
                  with every state &amp; UT across India.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 md:gap-y-4 gap-x-4 mb-8">
                  {globalCorridors.map((corridor) => (
                    <li key={corridor.label}>
                      <Link
                        href={corridor.href}
                        className="flex items-center gap-2 md:gap-3 font-bold text-medical-blue hover:text-medical-red transition-colors text-sm md:text-base"
                      >
                        <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-medical-red rounded-full shrink-0"></span>
                        {corridor.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="pt-6 border-t border-medical-blue/10">
                  <p className="text-xs font-black uppercase tracking-wider text-medical-dark/60 mb-3">
                    Accepting 24/7 Calls From All Indian States &amp; UTs:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {ALL_INDIAN_STATES_AND_UTS.map((st) => (
                      <span
                        key={st}
                        className="bg-white/80 text-medical-dark px-2.5 py-1 rounded-lg text-[11px] font-bold border border-medical-blue/10"
                      >
                        {st}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-medical-red/5 rounded-full blur-3xl hidden md:block"></div>
              <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-medical-blue/5 rounded-full blur-3xl hidden md:block"></div>
            </div>
          </div>
        </div>
      </section>

      <Statistics />
      <Tetomonial />
      <FAQ />
    </main>
  );
}
