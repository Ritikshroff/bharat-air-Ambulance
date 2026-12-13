import React from "react";
import Link from "next/link";
import { FaShieldAlt, FaPhoneAlt, FaArrowLeft } from "react-icons/fa";
import { TrackedCallLink } from "@/components/TrackedCTA";

export const metadata = {
  title: "Privacy Policy | Bharat Air Ambulance & Funeral Logistics",
  description:
    "Privacy Policy for Bharat Air Ambulance & Funeral Services. How we protect sensitive medical, patient, family, and repatriation documentation.",
  alternates: {
    canonical: "https://bhartiyanairambulanceservices.in/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white min-h-screen py-16 md:py-24">
      <div className="container mx-auto px-5 max-w-4xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-medical-blue font-bold text-sm mb-8 hover:underline"
        >
          <FaArrowLeft /> Back to Home
        </Link>

        <div className="flex items-center gap-3 text-medical-red font-black text-xs uppercase tracking-widest mb-4">
          <FaShieldAlt /> Confidentiality & Data Protection
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-medical-dark mb-4">
          Privacy Policy
        </h1>
        <p className="text-sm text-gray-500 font-medium mb-12">
          Last Updated: December 2026 &bull; Bharat Air Ambulance &amp; Funeral
          Logistics
        </p>

        <div className="space-y-8 text-gray-700 leading-relaxed text-base md:text-lg">
          <section className="space-y-3">
            <h2 className="text-2xl font-black text-medical-dark">
              1. Information We Collect
            </h2>
            <p>
              When you contact our 24/7 emergency helpline, submit a callback
              request, or coordinate medical/mortuary transport, we collect only
              the details necessary to execute your request quickly and safely:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Contact details (caller name, phone number, email, and
                pickup/destination address).
              </li>
              <li>
                Patient medical transfer requirements or mortuary logistics
                information required for hospital, police, airline cargo, or
                municipal clearances.
              </li>
              <li>
                Basic website analytics (page views and CTA interactions) via
                Google Tag Manager to improve emergency response accessibility.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-black text-medical-dark">
              2. How We Use &amp; Protect Family Information
            </h2>
            <p>
              We treat every medical and bereavement case with strict
              confidentiality and dignity. Your information is shared strictly
              with verified operational personnel — including attending
              aviation/hospital medical teams, airport cargo officers,
              embassy/consulate authorities (for international repatriation), or
              municipal cremation/burial coordinators directly involved in your
              case.
            </p>
            <p>
              We never sell, rent, or distribute caller phone numbers or family
              records to third-party marketing agencies.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-black text-medical-dark">
              3. Data Retention &amp; Contact
            </h2>
            <p>
              Operational records are retained only as long as required for
              legal aviation, hospital, or municipal compliance. To request
              correction or deletion of your inquiry details, contact our
              Mahipalpur Extension, New Delhi headquarters:
            </p>
            <div className="bg-medical-grey p-6 rounded-2xl border border-gray-100 space-y-2 text-sm md:text-base">
              <p>
                <strong>Email:</strong> bharatairambulanceservice@gmail.com
              </p>
              <p>
                <strong>24/7 Helpline:</strong> +91 95553 25902
              </p>
              <p>
                <strong>Address:</strong> Mahipalpur Extension, New Delhi
                110037, India
              </p>
            </div>
          </section>
        </div>

        <div className="mt-12 bg-medical-blue text-white p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-black mb-1">
              Need Immediate Emergency Assistance?
            </h3>
            <p className="text-white/80 text-sm">
              Our 24/7 command center is available around the clock.
            </p>
          </div>
          <TrackedCallLink
            href="tel:+919555325902"
            serviceName="Privacy Policy Emergency CTA"
            cityName="Pan-India"
            className="bg-medical-red hover:bg-medical-red-dark text-white px-7 py-3.5 rounded-xl font-black flex items-center gap-2 shrink-0"
          >
            <FaPhoneAlt /> +91 95553 25902
          </TrackedCallLink>
        </div>
      </div>
    </div>
  );
}
