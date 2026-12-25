import React from "react";
import Link from "next/link";
import {
  FaWhatsapp,
  FaBookOpen,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { SiVisa, SiMastercard } from "react-icons/si";

const Footer = () => {
  return (
    <footer className="bg-medical-dark text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex flex-col">
              <span className="text-2xl font-black text-medical-red tracking-tight leading-none">
                BHARAT
              </span>
              <span className="text-base font-bold text-white tracking-widest leading-none">
                AIR AMBULANCE
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Bharat Air Ambulance is a premier global medical repatriation and
              funeral service provider from India. We specialize in
              international ICU transfers and cross-border logistics, serving as
              a trusted lifeline for families worldwide.
            </p>
            <div className="flex space-x-4">
              <a
                href="tel:+919555325902"
                aria-label="Call 24/7 Emergency Helpline"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-medical-red transition-colors"
              >
                <FaPhoneAlt />
              </a>
              <a
                href="https://wa.me/919555325902"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp 24/7 Emergency Desk"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-green-600 transition-colors"
              >
                <FaWhatsapp />
              </a>
              <a
                href="mailto:bharatairambulanceservice@gmail.com"
                aria-label="Email Emergency Support"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-medical-blue transition-colors"
              >
                <FaEnvelope />
              </a>
              <Link
                href="/News"
                aria-label="Emergency Guides and Procedures"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-medical-red transition-colors"
              >
                <FaBookOpen />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-medical-red"></span>
            </h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  className="hover:text-white transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/ourwork"
                  className="hover:text-white transition-colors"
                >
                  Our Work
                </a>
              </li>
              <li>
                <a href="/News" className="hover:text-white transition-colors">
                  Emergency Guides & Cost
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-8 relative inline-block">
              Emergency Services
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-medical-red"></span>
            </h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li>
                <a
                  href="/services/air-ambulance"
                  className="hover:text-white transition-colors"
                >
                  Air Ambulance
                </a>
              </li>
              <li>
                <a
                  href="/services/repatriation-services"
                  className="hover:text-white transition-colors"
                >
                  International Repatriation
                </a>
              </li>
              <li>
                <a
                  href="/services/funeral-services"
                  className="hover:text-white transition-colors"
                >
                  Funeral & Cremation
                </a>
              </li>
              <li>
                <a
                  href="/services/freezer-box-services"
                  className="hover:text-white transition-colors"
                >
                  Dead Body Freezer Box
                </a>
              </li>
              <li>
                <a
                  href="/services/asthi-visarjan"
                  className="hover:text-white transition-colors"
                >
                  Asthi Visarjan
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-8 relative inline-block">
              Get in Touch
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-medical-red"></span>
            </h4>
            <div className="space-y-6 text-sm text-gray-400">
              <div className="flex gap-4">
                <FaPhoneAlt className="text-medical-red mt-1" />
                <div>
                  <p className="text-white font-bold">24/7 Helpline</p>
                  <a
                    href="tel:+919555325902"
                    className="block hover:text-white transition-colors"
                  >
                    +91 95553 25902
                  </a>
                  <a
                    href="tel:+918882383902"
                    className="block text-xs text-gray-400 hover:text-white transition-colors mt-1"
                  >
                    Air Dispatch Desk: +91 88823 83902
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <FaEnvelope className="text-medical-red mt-1" />
                <div>
                  <p className="text-white font-bold">Email Support</p>
                  <p>bharatairambulanceservice@gmail.com</p>
                </div>
              </div>
              <div className="flex gap-4">
                <FaMapMarkerAlt className="text-medical-red mt-1" />
                <div>
                  <p className="text-white font-bold">Main Office</p>
                  <p>Mahipalpur Extension, New Delhi 110037</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Major Services & Cities - Crawlable Internal Linking Matrix */}
        <div className="border-t border-white/10 pt-12 mb-16 space-y-8">
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Dead Body Transfer by Flight Cargo &amp; Intercity Ambulance
              (India &amp; Airport Hubs)
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-y-2 gap-x-4 text-xs text-gray-400">
              <a
                href="/dead-body-transportation-in-india"
                className="hover:text-medical-red transition-colors"
              >
                Body Transfer in India
              </a>
              <a
                href="/dead-body-transportation-in-igi-airport-delhi"
                className="hover:text-medical-red transition-colors"
              >
                IGI Airport Delhi Cargo
              </a>
              <a
                href="/dead-body-repatriation-in-delhi"
                className="hover:text-medical-red transition-colors"
              >
                International Repatriation Delhi
              </a>
              <a
                href="/dead-body-transportation-in-delhi-ncr"
                className="hover:text-medical-red transition-colors"
              >
                Body Transfer Delhi NCR
              </a>
              <a
                href="/dead-body-transportation-in-delhi"
                className="hover:text-medical-red transition-colors"
              >
                Body Transfer Delhi
              </a>
              <a
                href="/dead-body-transportation-in-gurgaon"
                className="hover:text-medical-red transition-colors"
              >
                Body Transfer Gurgaon
              </a>
              <a
                href="/dead-body-transportation-in-noida"
                className="hover:text-medical-red transition-colors"
              >
                Body Transfer Noida
              </a>
              <a
                href="/dead-body-transportation-in-mumbai"
                className="hover:text-medical-red transition-colors"
              >
                Body Transfer Mumbai
              </a>
              <a
                href="/dead-body-transportation-in-bangalore"
                className="hover:text-medical-red transition-colors"
              >
                Body Transfer Bangalore
              </a>
              <a
                href="/dead-body-transportation-in-hyderabad"
                className="hover:text-medical-red transition-colors"
              >
                Body Transfer Hyderabad
              </a>
              <a
                href="/dead-body-transportation-in-chennai"
                className="hover:text-medical-red transition-colors"
              >
                Body Transfer Chennai
              </a>
              <a
                href="/dead-body-transportation-in-patna"
                className="hover:text-medical-red transition-colors"
              >
                Body Transfer Patna
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Air Ambulance Services (Worldwide ↔ Delhi NCR &amp; All 28 States)
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-y-2 gap-x-4 text-xs text-gray-400">
              <a
                href="/air-ambulance-service-in-india"
                className="hover:text-medical-red transition-colors"
              >
                Air Ambulance India
              </a>
              <a
                href="/air-ambulance-service-in-delhi"
                className="hover:text-medical-red transition-colors"
              >
                Air Ambulance Delhi
              </a>
              <a
                href="/air-ambulance-service-in-delhi-ncr"
                className="hover:text-medical-red transition-colors"
              >
                Air Ambulance Delhi NCR
              </a>
              <a
                href="/air-ambulance-service-in-igi-airport-delhi"
                className="hover:text-medical-red transition-colors"
              >
                IGI Airport Delhi Air Ambulance
              </a>
              <a
                href="/air-ambulance-service-in-mumbai"
                className="hover:text-medical-red transition-colors"
              >
                Air Ambulance Mumbai
              </a>
              <a
                href="/air-ambulance-service-in-bangalore"
                className="hover:text-medical-red transition-colors"
              >
                Air Ambulance Bangalore
              </a>
              <a
                href="/air-ambulance-service-in-hyderabad"
                className="hover:text-medical-red transition-colors"
              >
                Air Ambulance Hyderabad
              </a>
              <a
                href="/air-ambulance-service-in-chennai"
                className="hover:text-medical-red transition-colors"
              >
                Air Ambulance Chennai
              </a>
              <a
                href="/air-ambulance-service-in-kolkata"
                className="hover:text-medical-red transition-colors"
              >
                Air Ambulance Kolkata
              </a>
              <a
                href="/air-ambulance-service-in-ahmedabad"
                className="hover:text-medical-red transition-colors"
              >
                Air Ambulance Ahmedabad
              </a>
              <a
                href="/air-ambulance-service-in-lucknow"
                className="hover:text-medical-red transition-colors"
              >
                Air Ambulance Lucknow
              </a>
              <a
                href="/air-ambulance-service-in-patna"
                className="hover:text-medical-red transition-colors"
              >
                Air Ambulance Patna
              </a>
              <a
                href="/air-ambulance-service-in-bhubaneswar"
                className="hover:text-medical-red transition-colors"
              >
                Air Ambulance Bhubaneswar
              </a>
              <a
                href="/air-ambulance-service-in-guwahati"
                className="hover:text-medical-red transition-colors"
              >
                Air Ambulance Guwahati
              </a>
              <a
                href="/air-ambulance-service-in-raipur"
                className="hover:text-medical-red transition-colors"
              >
                Air Ambulance Raipur
              </a>
              <a
                href="/air-ambulance-service-in-kochi"
                className="hover:text-medical-red transition-colors"
              >
                Air Ambulance Kochi
              </a>
              <a
                href="/air-ambulance-service-in-amritsar"
                className="hover:text-medical-red transition-colors"
              >
                Air Ambulance Amritsar
              </a>
              <a
                href="/air-ambulance-service-in-srinagar"
                className="hover:text-medical-red transition-colors"
              >
                Air Ambulance Srinagar
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              24/7 Road, ICU &amp; Ventilator Ambulance Services
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-y-2 gap-x-4 text-xs text-gray-400">
              <a
                href="/ambulance-service-in-delhi"
                className="hover:text-medical-red transition-colors"
              >
                Ambulance Delhi
              </a>
              <a
                href="/ambulance-service-in-delhi-ncr"
                className="hover:text-medical-red transition-colors"
              >
                Ambulance Delhi NCR
              </a>
              <a
                href="/ambulance-service-in-ahmedabad"
                className="hover:text-medical-red transition-colors"
              >
                Ambulance Ahmedabad
              </a>
              <a
                href="/ambulance-service-in-lucknow"
                className="hover:text-medical-red transition-colors"
              >
                Ambulance Lucknow
              </a>
              <a
                href="/ambulance-service-in-varanasi"
                className="hover:text-medical-red transition-colors"
              >
                Ambulance Varanasi
              </a>
              <a
                href="/ambulance-service-in-bhagalpur"
                className="hover:text-medical-red transition-colors"
              >
                Ambulance Bhagalpur
              </a>
              <a
                href="/ambulance-service-in-darbhanga"
                className="hover:text-medical-red transition-colors"
              >
                Ambulance Darbhanga
              </a>
              <a
                href="/ambulance-service-in-gorakhpur"
                className="hover:text-medical-red transition-colors"
              >
                Ambulance Gorakhpur
              </a>
              <a
                href="/ambulance-service-in-prayagraj"
                className="hover:text-medical-red transition-colors"
              >
                Ambulance Prayagraj
              </a>
              <a
                href="/ambulance-service-in-kanpur"
                className="hover:text-medical-red transition-colors"
              >
                Ambulance Kanpur
              </a>
              <a
                href="/ambulance-service-in-patna"
                className="hover:text-medical-red transition-colors"
              >
                Ambulance Patna
              </a>
              <a
                href="/ambulance-service-in-bhubaneswar"
                className="hover:text-medical-red transition-colors"
              >
                Ambulance Bhubaneswar
              </a>
              <a
                href="/ambulance-service-in-raipur"
                className="hover:text-medical-red transition-colors"
              >
                Ambulance Raipur
              </a>
              <a
                href="/ambulance-service-in-siliguri"
                className="hover:text-medical-red transition-colors"
              >
                Ambulance Siliguri
              </a>
              <a
                href="/ambulance-service-in-deoghar"
                className="hover:text-medical-red transition-colors"
              >
                Ambulance Deoghar
              </a>
              <a
                href="/ambulance-service-in-jodhpur"
                className="hover:text-medical-red transition-colors"
              >
                Ambulance Jodhpur
              </a>
              <a
                href="/ambulance-service-in-mumbai"
                className="hover:text-medical-red transition-colors"
              >
                Ambulance Mumbai
              </a>
              <a
                href="/ambulance-service-in-bangalore"
                className="hover:text-medical-red transition-colors"
              >
                Ambulance Bangalore
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Dead Body Freezer Box on Rent (Doorstep Delivery in 30 Mins)
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-y-2 gap-x-4 text-xs text-gray-400">
              <a
                href="/dead-body-freezer-box-in-delhi"
                className="hover:text-medical-red transition-colors"
              >
                Freezer Box Delhi
              </a>
              <a
                href="/dead-body-freezer-box-in-mumbai"
                className="hover:text-medical-red transition-colors"
              >
                Freezer Box Mumbai
              </a>
              <a
                href="/dead-body-freezer-box-in-bangalore"
                className="hover:text-medical-red transition-colors"
              >
                Freezer Box Bangalore
              </a>
              <a
                href="/dead-body-freezer-box-in-hyderabad"
                className="hover:text-medical-red transition-colors"
              >
                Freezer Box Hyderabad
              </a>
              <a
                href="/dead-body-freezer-box-in-chennai"
                className="hover:text-medical-red transition-colors"
              >
                Freezer Box Chennai
              </a>
              <a
                href="/dead-body-freezer-box-in-kolkata"
                className="hover:text-medical-red transition-colors"
              >
                Freezer Box Kolkata
              </a>
              <a
                href="/dead-body-freezer-box-in-pune"
                className="hover:text-medical-red transition-colors"
              >
                Freezer Box Pune
              </a>
              <a
                href="/dead-body-freezer-box-in-ahmedabad"
                className="hover:text-medical-red transition-colors"
              >
                Freezer Box Ahmedabad
              </a>
              <a
                href="/dead-body-freezer-box-in-lucknow"
                className="hover:text-medical-red transition-colors"
              >
                Freezer Box Lucknow
              </a>
              <a
                href="/dead-body-freezer-box-in-jaipur"
                className="hover:text-medical-red transition-colors"
              >
                Freezer Box Jaipur
              </a>
              <a
                href="/dead-body-freezer-box-in-chandigarh"
                className="hover:text-medical-red transition-colors"
              >
                Freezer Box Chandigarh
              </a>
              <a
                href="/dead-body-freezer-box-in-varanasi"
                className="hover:text-medical-red transition-colors"
              >
                Freezer Box Varanasi
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Hearse Van & Mortuary Transport Services
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-y-2 gap-x-4 text-xs text-gray-400">
              <a
                href="/hearse-van-service-in-delhi"
                className="hover:text-medical-red transition-colors"
              >
                Hearse Van Delhi
              </a>
              <a
                href="/hearse-van-service-in-mumbai"
                className="hover:text-medical-red transition-colors"
              >
                Hearse Van Mumbai
              </a>
              <a
                href="/hearse-van-service-in-bangalore"
                className="hover:text-medical-red transition-colors"
              >
                Hearse Van Bangalore
              </a>
              <a
                href="/hearse-van-service-in-hyderabad"
                className="hover:text-medical-red transition-colors"
              >
                Hearse Van Hyderabad
              </a>
              <a
                href="/hearse-van-service-in-chennai"
                className="hover:text-medical-red transition-colors"
              >
                Hearse Van Chennai
              </a>
              <a
                href="/hearse-van-service-in-kolkata"
                className="hover:text-medical-red transition-colors"
              >
                Hearse Van Kolkata
              </a>
              <a
                href="/hearse-van-service-in-pune"
                className="hover:text-medical-red transition-colors"
              >
                Hearse Van Pune
              </a>
              <a
                href="/hearse-van-service-in-ahmedabad"
                className="hover:text-medical-red transition-colors"
              >
                Hearse Van Ahmedabad
              </a>
              <a
                href="/hearse-van-service-in-lucknow"
                className="hover:text-medical-red transition-colors"
              >
                Hearse Van Lucknow
              </a>
              <a
                href="/hearse-van-service-in-jaipur"
                className="hover:text-medical-red transition-colors"
              >
                Hearse Van Jaipur
              </a>
              <a
                href="/hearse-van-service-in-patna"
                className="hover:text-medical-red transition-colors"
              >
                Hearse Van Patna
              </a>
              <a
                href="/hearse-van-service-in-indore"
                className="hover:text-medical-red transition-colors"
              >
                Hearse Van Indore
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Cremation Services & Antim Sanskar Management
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-y-2 gap-x-4 text-xs text-gray-400">
              <a
                href="/cremation-services-in-delhi"
                className="hover:text-medical-red transition-colors"
              >
                Cremation in Delhi
              </a>
              <a
                href="/cremation-services-in-mumbai"
                className="hover:text-medical-red transition-colors"
              >
                Cremation in Mumbai
              </a>
              <a
                href="/cremation-services-in-bangalore"
                className="hover:text-medical-red transition-colors"
              >
                Cremation in Bangalore
              </a>
              <a
                href="/cremation-services-in-hyderabad"
                className="hover:text-medical-red transition-colors"
              >
                Cremation in Hyderabad
              </a>
              <a
                href="/cremation-services-in-chennai"
                className="hover:text-medical-red transition-colors"
              >
                Cremation in Chennai
              </a>
              <a
                href="/cremation-services-in-kolkata"
                className="hover:text-medical-red transition-colors"
              >
                Cremation in Kolkata
              </a>
              <a
                href="/cremation-services-in-pune"
                className="hover:text-medical-red transition-colors"
              >
                Cremation in Pune
              </a>
              <a
                href="/cremation-services-in-ahmedabad"
                className="hover:text-medical-red transition-colors"
              >
                Cremation in Ahmedabad
              </a>
              <a
                href="/cremation-services-in-lucknow"
                className="hover:text-medical-red transition-colors"
              >
                Cremation in Lucknow
              </a>
              <a
                href="/cremation-services-in-varanasi"
                className="hover:text-medical-red transition-colors"
              >
                Cremation in Varanasi
              </a>
              <a
                href="/cremation-services-in-haridwar"
                className="hover:text-medical-red transition-colors"
              >
                Cremation in Haridwar
              </a>
              <a
                href="/asthi-visarjan-services-in-varanasi"
                className="hover:text-medical-red transition-colors"
              >
                Asthi Visarjan Kashi
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Delhi NCR & Mumbai Micro-Neighborhood Dispatch Hubs
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-y-2 gap-x-4 text-xs text-gray-400">
              <a
                href="/dead-body-freezer-box-in-noida"
                className="hover:text-medical-red transition-colors"
              >
                Freezer Box Noida
              </a>
              <a
                href="/hearse-van-service-in-noida"
                className="hover:text-medical-red transition-colors"
              >
                Hearse Van Noida
              </a>
              <a
                href="/dead-body-freezer-box-in-gurgaon"
                className="hover:text-medical-red transition-colors"
              >
                Freezer Box Gurgaon
              </a>
              <a
                href="/hearse-van-service-in-gurgaon"
                className="hover:text-medical-red transition-colors"
              >
                Hearse Van Gurgaon
              </a>
              <a
                href="/dead-body-freezer-box-in-faridabad"
                className="hover:text-medical-red transition-colors"
              >
                Freezer Box Faridabad
              </a>
              <a
                href="/dead-body-freezer-box-in-ghaziabad"
                className="hover:text-medical-red transition-colors"
              >
                Freezer Box Ghaziabad
              </a>
              <a
                href="/dead-body-freezer-box-in-dwarka"
                className="hover:text-medical-red transition-colors"
              >
                Freezer Box Dwarka
              </a>
              <a
                href="/dead-body-freezer-box-in-south-delhi"
                className="hover:text-medical-red transition-colors"
              >
                Freezer Box South Delhi
              </a>
              <a
                href="/hearse-van-service-in-navi-mumbai"
                className="hover:text-medical-red transition-colors"
              >
                Hearse Van Navi Mumbai
              </a>
              <a
                href="/hearse-van-service-in-thane"
                className="hover:text-medical-red transition-colors"
              >
                Hearse Van Thane
              </a>
              <a
                href="/dead-body-freezer-box-in-andheri"
                className="hover:text-medical-red transition-colors"
              >
                Freezer Box Andheri
              </a>
              <a
                href="/dead-body-freezer-box-in-whitefield"
                className="hover:text-medical-red transition-colors"
              >
                Freezer Box Whitefield
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Emergency Procedures, Flight Cargo & NRI Repatriation Guides
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-y-2 gap-x-4 text-xs text-gray-400">
              <a
                href="/News/delhi-ncr-hospitals-air-ambulance-flight-body-transfer-guide"
                className="hover:text-medical-red transition-colors"
              >
                Delhi NCR Hospitals Air &amp; Flight Transfer
              </a>
              <a
                href="/News/indigo-air-india-commercial-flight-stretcher-medif-guide"
                className="hover:text-medical-red transition-colors"
              >
                IndiGo / Air India Stretcher (MEDIF)
              </a>
              <a
                href="/News/international-air-ambulance-worldwide-india-guide"
                className="hover:text-medical-red transition-colors"
              >
                Worldwide Air Ambulance ↔ India
              </a>
              <a
                href="/News/air-ambulance-service-cost-by-flight-india"
                className="hover:text-medical-red transition-colors"
              >
                Air Ambulance Service &amp; Cost India
              </a>
              <a
                href="/News/icu-road-ambulance-cost-per-km-india"
                className="hover:text-medical-red transition-colors"
              >
                Road ICU Ambulance Cost Per Km India
              </a>
              <a
                href="/News/dead-body-transportation-by-flight-guide"
                className="hover:text-medical-red transition-colors"
              >
                Dead Body Transport by Flight Cost
              </a>
              <a
                href="/News/igi-airport-delhi-dead-body-cargo-apho-clearance-guide"
                className="hover:text-medical-red transition-colors"
              >
                IGI Airport Delhi Cargo &amp; APHO Guide
              </a>
              <a
                href="/News/dead-body-transport-by-road-train-vs-flight-india"
                className="hover:text-medical-red transition-colors"
              >
                Road vs Train vs Flight Body Transfer
              </a>
              <a
                href="/News/cremation-grounds-delhi-ncr-list-timings"
                className="hover:text-medical-red transition-colors"
              >
                Delhi NCR Cremation Grounds &amp; Timings
              </a>
              <a
                href="/News/dead-body-freezer-box-at-home-guide"
                className="hover:text-medical-red transition-colors"
              >
                Freezer Box at Home Usage & FAQs
              </a>
              <a
                href="/News/international-repatriation-mortal-remains-india"
                className="hover:text-medical-red transition-colors"
              >
                International Repatriation Checklist
              </a>
              <a
                href="/News/uae-dubai-to-india-dead-body-repatriation-guide"
                className="hover:text-medical-red transition-colors"
              >
                Dubai / UAE to India Repatriation
              </a>
              <a
                href="/News/usa-to-india-dead-body-repatriation-guide"
                className="hover:text-medical-red transition-colors"
              >
                USA to India Dead Body Transport
              </a>
              <a
                href="/News/uk-canada-to-india-dead-body-repatriation-guide"
                className="hover:text-medical-red transition-colors"
              >
                UK & Canada to India Repatriation
              </a>
              <a
                href="/News/varanasi-manikarnika-harishchandra-ghat-cremation-hearse-guide"
                className="hover:text-medical-red transition-colors"
              >
                Varanasi Ghat Cremation &amp; Shav Vahan
              </a>
              <a
                href="/News/varanasi-dead-body-freezer-box-shav-vahan-cost-guide"
                className="hover:text-medical-red transition-colors"
              >
                Varanasi Freezer Box &amp; Shav Vahan Cost
              </a>
              <a
                href="/News/ahmedabad-cremation-grounds-funeral-hearse-van-guide"
                className="hover:text-medical-red transition-colors"
              >
                Ahmedabad Cremation &amp; Hearse Guide
              </a>
              <a
                href="/News/gurgaon-funeral-services-cremation-grounds-cost-guide"
                className="hover:text-medical-red transition-colors"
              >
                Gurgaon Funeral &amp; Cremation Cost
              </a>
              <a
                href="/News/lucknow-funeral-services-bhaisakund-gulala-ghat-guide"
                className="hover:text-medical-red transition-colors"
              >
                Lucknow Bhainsa Kund &amp; Gulala Ghat
              </a>
              <a
                href="/News/delhi-ncr-funeral-service-package-cost-antim-sanskar-checklist"
                className="hover:text-medical-red transition-colors"
              >
                Delhi NCR Funeral Package Cost
              </a>
              <a
                href="/News/dead-body-embalming-zinc-coffin-charges-india-guide"
                className="hover:text-medical-red transition-colors"
              >
                Embalming &amp; Zinc Coffin Charges India
              </a>
              <a
                href="/News/air-ambulance-vs-commercial-stretcher-when-to-choose-india"
                className="hover:text-medical-red transition-colors"
              >
                Air Ambulance vs Commercial Stretcher
              </a>
              <a
                href="/News/patna-to-delhi-air-ambulance-cost-time-guide"
                className="hover:text-medical-red transition-colors"
              >
                Patna to Delhi Air Ambulance Cost
              </a>
              <a
                href="/News/nagpur-to-delhi-air-ambulance-cost-time-guide"
                className="hover:text-medical-red transition-colors"
              >
                Nagpur to Delhi Air Ambulance Cost
              </a>
              <a
                href="/News/guwahati-kolkata-to-delhi-air-ambulance-guide"
                className="hover:text-medical-red transition-colors"
              >
                Guwahati &amp; Kolkata to Delhi Air Amb.
              </a>
              <a
                href="/News/bangalore-mumbai-to-delhi-air-ambulance-guide"
                className="hover:text-medical-red transition-colors"
              >
                Bangalore &amp; Mumbai to Delhi Air Amb.
              </a>
              <a
                href="/News"
                className="hover:text-medical-red transition-colors font-semibold text-white/80"
              >
                All Emergency Guides →
              </a>
            </div>
          </div>

          <p className="mt-4 text-[10px] text-gray-500">
            * 24/7 dedicated command center coordination serving all 50+ major
            cities and towns across India.
          </p>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-xs">
            © 2026 Bharat Air Ambulance and Funeral Services. All Rights
            Reserved.
          </p>
          <div className="flex items-center gap-6">
            <SiVisa
              size={40}
              className="text-gray-500 hover:text-white transition-colors"
            />
            <SiMastercard
              size={40}
              className="text-gray-500 hover:text-white transition-colors"
            />
          </div>
          <div className="flex gap-6 text-xs text-gray-500">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="hover:text-white transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
