import React from "react";
import Link from "next/link";
import { FaFileContract, FaPhoneAlt, FaArrowLeft } from "react-icons/fa";
import { TrackedCallLink } from "@/components/TrackedCTA";

export const metadata = {
  title: "Terms of Service | Bharat Air Ambulance & Funeral Logistics",
  description:
    "Terms of Service governing emergency Air Ambulance dispatch, Hearse Van rentals, Dead Body Freezer Box services, and Domestic/International Repatriation.",
  alternates: {
    canonical: "https://bhartiyanairambulanceservices.in/terms-of-service",
  },
};

export default function TermsOfServicePage() {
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
          <FaFileContract /> Service Standards &amp; Compliance
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-medical-dark mb-4">
          Terms of Service
        </h1>
        <p className="text-sm text-gray-500 font-medium mb-12">
          Last Updated: December 2026 &bull; Bharat Air Ambulance &amp; Funeral
          Logistics
        </p>

        <div className="space-y-8 text-gray-700 leading-relaxed text-base md:text-lg">
          <section className="space-y-3">
            <h2 className="text-2xl font-black text-medical-dark">
              1. Scope of Emergency &amp; Logistics Services
            </h2>
            <p>
              Bharat Air Ambulance &amp; Funeral Logistics coordinates emergency
              ICU air charter transfers, commercial stretcher escorts, domestic
              and international mortal remains repatriation, AC/Non-AC Hearse
              Vans, dead body freezer box rentals, cremation arrangements, and
              Asthi Visarjan support across India.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-black text-medical-dark">
              2. Statutory Documentation &amp; Regulatory Clearances
            </h2>
            <p>
              All air ambulance and mortal remains cargo operations strictly
              adhere to DGCA, IATA, airline cargo, Ministry of External Affairs
              (MEA), Airport Health Organization (APHO), and local
              municipal/police guidelines. Families or authorized
              representatives must provide authentic government ID, hospital
              death certificates, and required clearances before transport
              activation.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-black text-medical-dark">
              3. Pricing, Quotes &amp; Dispatch Timelines
            </h2>
            <p>
              Dispatch estimates (15–30 minutes for urban ground units; 2–4
              hours for aircraft activation) depend on traffic, weather, airport
              slot permissions, and hospital readiness. Final pricing estimates
              are communicated transparently prior to dispatch confirmation with
              no hidden charges.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-black text-medical-dark">
              4. Inquiries &amp; Support
            </h2>
            <p>
              For booking confirmations, documentation help, or billing support,
              contact our 24/7 command center at{" "}
              <strong>+91 95553 25902</strong> or email{" "}
              <strong>bharatairambulanceservice@gmail.com</strong>.
            </p>
          </section>
        </div>

        <div className="mt-12 bg-medical-blue text-white p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-black mb-1">24/7 Dispatch Desk</h3>
            <p className="text-white/80 text-sm">
              Speak directly with an operations coordinator anytime.
            </p>
          </div>
          <TrackedCallLink
            href="tel:+919555325902"
            serviceName="Terms of Service Emergency CTA"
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
