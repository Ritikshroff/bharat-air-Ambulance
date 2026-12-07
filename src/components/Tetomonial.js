"use client";

import React from "react";

const testimonials = [
  {
    name: "Rajeshwar Prasad",
    context: "Air Ambulance: Patna → AIIMS Delhi",
    feedback:
      "My father needed urgent ventilator shifting from Patna to AIIMS New Delhi. Their Mahipalpur flight team arranged bed-to-bed ICU charter transfer within 3.5 hours.",
    rating: "5.0",
  },
  {
    name: "Ananya Deshmukh",
    context: "ICU Road Ambulance: Ahmedabad",
    feedback:
      "Needed a cardiac ventilator ambulance at midnight near SG Highway. The GPS vehicle arrived in 18 minutes with a skilled critical care paramedic.",
    rating: "4.9",
  },
  {
    name: "Vikramaditya Mehta",
    context: "Flight Cargo: Dubai (DXB) → IGI Airport Delhi",
    feedback:
      "When our relative passed away abroad, Bharat team cleared APHO and Customs at IGI Airport Cargo Terminal smoothly and arranged dignified transport home.",
    rating: "5.0",
  },
  {
    name: "Saurabh Mishra",
    context: "ICU Transfer: Bhagalpur → Delhi NCR",
    feedback:
      "From JLNMCH Bhagalpur to Delhi Super-Speciality ICU, they coordinated road ventilator support to airport and direct IGI pickup without any hidden fee.",
    rating: "5.0",
  },
  {
    name: "Pooja Tiwari",
    context: "Freezer Box & Cremation: Lucknow",
    feedback:
      "Freezer box reached Gomti Nagar within 35 minutes of calling. Their coordinator managed Baikunth Dham slots and hearse van with genuine compassion.",
    rating: "4.9",
  },
];

const Tetomonial = () => {
  return (
    <div className="bg-medical-grey py-24 overflow-hidden">
      <div className="container mx-auto px-4 mb-16 text-center">
        <h2 className="text-sm font-black text-medical-blue tracking-widest uppercase mb-4">
          Verified Families Served
        </h2>
        <p className="text-4xl font-black text-medical-dark">
          What Families Say About Us
        </p>
      </div>
      <div className="flex animate-marquee hover:pause-animation">
        {testimonials.concat(testimonials).map((testimonial, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[300px] md:w-[450px] p-6 md:p-10 bg-white rounded-[2rem] shadow-sm border border-gray-100 mx-3 md:mx-6"
          >
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                ))}
              </div>
              <span className="text-[11px] font-bold text-medical-red bg-medical-red/10 px-2.5 py-1 rounded-full">
                {testimonial.rating} ★
              </span>
            </div>
            <p className="text-lg font-medium text-gray-600 mb-6 leading-relaxed">
              &ldquo;{testimonial.feedback}&rdquo;
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-medical-blue-light rounded-full flex items-center justify-center text-medical-blue font-bold">
                {testimonial.name[0]}
              </div>
              <div>
                <p className="text-md font-bold text-medical-dark">
                  {testimonial.name}
                </p>
                <p className="text-xs text-medical-blue font-bold">
                  {testimonial.context}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .pause-animation {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default Tetomonial;
