"use client";
import React, { useState } from "react";
import { trackCallClick } from "@/utils/analytics";

const faqData = [
  {
    question: "How fast can an Air Ambulance be arranged in India & Worldwide?",
    answer:
      "Our aero-medical team stationed near Delhi IGI Airport (DEL) activates domestic ICU Air Ambulance charters and commercial flight stretchers within 2 to 4 hours across all 28 Indian states, and 4 to 12 hours globally (UAE, Saudi, Qatar, USA, UK, Canada, Singapore, Australia) with critical care doctors, ventilators, and bed-to-bed ground ICU support.",
  },
  {
    question: "Do you arrange International Air Ambulance & Dead Body Repatriation from abroad to India?",
    answer:
      "Yes. We specialize in bringing both critical ICU patients (via private medevac jets or international airline stretchers) and mortal remains back to Delhi NCR or any hometown across India from Dubai/UAE, Saudi Arabia, Qatar, Kuwait, USA, UK, Canada, Singapore, Europe, and Australia — handling MEDIF permits, Embassy NOC, and APHO customs clearance.",
  },
  {
    question: "What is the cost of Road & ICU Ventilator Ambulance across India?",
    answer:
      "We dispatch 24/7 GPS-tracked BLS (₹1,500–₹3,500 local) and ICU Ventilator/Cardiac ACLS ambulances (₹22–₹45/km outstation) across Delhi NCR and all Indian states within 15–25 minutes for local hospital shifts, airport transfers, and long-distance highway transfers.",
  },
  {
    question: "What is the cost of transporting a dead body by flight in India?",
    answer:
      "Domestic air cargo freight for mortal remains on IndiGo, Air India, or SpiceJet typically ranges from ₹25,000 to ₹65,000 depending on route distance and gross coffin weight (80–120 KG), plus embalming, hermetically sealed zinc-lined coffin box, and police NOC coordination.",
  },
  {
    question: "Are your Air Ambulance, Road Ambulance, Hearse Van & Freezer Box services available in every state?",
    answer:
      "Yes, we accept 24/7 bookings from all 28 Indian states and Union Territories — including Delhi NCR, UP, Bihar, Odisha, Maharashtra, Gujarat, Karnataka, Tamil Nadu, Telangana, West Bengal, Rajasthan, Punjab, Kerala, Chhattisgarh, Jharkhand, Assam/Northeast, J&K, and Uttarakhand.",
  },
  {
    question: "How long does a Dead Body Freezer Box preserve mortal remains at home?",
    answer:
      "Our stainless steel mobile mortuary freezer boxes maintain sub-zero temperatures between -2°C and -15°C to safely preserve the body at home for 48 to 72 hours on a standard domestic 220V power socket. Home delivery and setup take 30 to 45 minutes.",
  },
  {
    question: "Can you coordinate complete cremation and Asthi Visarjan arrangements?",
    answer:
      "Yes. From booking electric, CNG, or traditional wood cremation slots at municipal ghats (such as Nigambodh Ghat, Lodhi Road, Banganga, Wilson Garden, and local shamshan ghats) to providing pandit ji, antim sanskar samagri, and sacred Asthi Visarjan in Haridwar, Varanasi, or Prayagraj Sangam, our team handles every ritual respectfully.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-sm font-black text-medical-blue tracking-widest uppercase mb-4">
            Questions?
          </h2>
          <p className="text-4xl lg:text-5xl font-black text-medical-dark">
            Frequently Asked <span className="text-medical-red">Questions</span>
          </p>
        </div>

        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className={`border rounded-3xl transition-all duration-300 ${activeIndex === index ? "border-medical-blue shadow-lg shadow-blue-50 bg-medical-blue-light/10" : "border-gray-100 bg-white hover:border-gray-200"}`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 text-left flex justify-between items-center gap-4 focus:outline-none"
              >
                <span className="aeo-faq-question text-lg font-bold text-medical-dark">
                  {faq.question}
                </span>
                <span
                  className={`text-2xl transition-transform duration-300 ${activeIndex === index ? "rotate-45 text-medical-blue" : "text-medical-dark/30"}`}
                >
                  +
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${activeIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
              >
                <div className="px-6 pb-6">
                  <p className="aeo-faq-answer text-gray-600 leading-relaxed mb-6">
                    {faq.answer}
                  </p>
                  <a
                    href="tel:+919555325902"
                    onClick={() => trackCallClick(`FAQ: ${faq.question}`, "Pan-India")}
                    className="inline-flex items-center gap-2 font-bold text-medical-blue hover:underline"
                  >
                    Speak to an expert
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      ></path>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
