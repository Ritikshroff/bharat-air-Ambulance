"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { trackFormSubmit, trackWhatsAppClick, trackCallClick } from "@/utils/analytics";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    requirements: "",
  });
  const [status, setStatus] = useState("idle"); // idle | submitting | succeeded | error
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          source: "Global Contact / Callback Form",
          pagePath: typeof window !== "undefined" ? window.location.pathname : "/",
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Submission failed. Please call +91 95553 25902.");
      }

      setStatus("succeeded");
      // Only fire generate_lead after verified successful backend submission
      trackFormSubmit("Global Contact / Callback Form", {
        service_name: formData.service || "General Emergency",
      });
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err.message || "Unable to send request. Please call +91 95553 25902 immediately."
      );
    }
  };

  const whatsappSummary = encodeURIComponent(
    `Hello Bharat Emergency Team, I just requested a callback.\nPhone: ${formData.phone}${formData.name ? `\nName: ${formData.name}` : ""}${formData.service ? `\nService: ${formData.service}` : ""}${formData.requirements ? `\nDetails: ${formData.requirements}` : ""}`
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="p-6 md:p-10 bg-white rounded-[2.5rem] shadow-2xl w-full max-w-xl mx-auto border border-gray-100"
    >
      <div className="mb-8 text-center">
        <h2 className="text-2xl md:text-3xl font-black text-medical-dark mb-2">
          Request Immediate Callback
        </h2>
        <p className="text-gray-500 font-medium text-sm md:text-base">
          Just share your phone number — our 24/7 team calls back in minutes.
        </p>
      </div>

      {status === "succeeded" ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-8 bg-green-50 text-green-800 rounded-3xl text-center border border-green-100 space-y-5"
        >
          <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto text-2xl">
            ✓
          </div>
          <div>
            <p className="font-bold text-xl mb-2">Request Sent Successfully</p>
            <p className="text-sm text-green-700">
              Our emergency team has received your number and will call within 10-15 minutes. For faster dispatch, connect directly on WhatsApp or Phone below:
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <a
              href={`https://wa.me/919555325902?text=${whatsappSummary}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("Contact Form Confirmation", "Pan-India")}
              className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <FaWhatsapp size={18} /> Send Details on WhatsApp
            </a>
            <a
              href="tel:+919555325902"
              onClick={() => trackCallClick("Contact Form Confirmation", "Pan-India")}
              className="bg-medical-red hover:bg-medical-red-dark text-white px-5 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <FaPhoneAlt size={14} /> Call +91 95553 25902
            </a>
          </div>
        </motion.div>
      ) : (
        <form className="space-y-5" onSubmit={handleSubmit}>
          {status === "error" && (
            <div className="p-4 bg-red-50 text-red-700 rounded-2xl text-sm font-semibold border border-red-100">
              {errorMessage}
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label
                htmlFor="phone"
                className="text-sm font-bold text-medical-dark ml-1"
              >
                Phone Number <span className="text-medical-red">*</span>
              </label>
              <input
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98XXX XXXXX"
                className="w-full px-5 py-4 bg-medical-grey border-transparent rounded-2xl focus:bg-white focus:ring-2 focus:ring-medical-blue focus:border-transparent outline-none transition-all placeholder:text-gray-400 font-medium"
                required
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="name"
                className="text-sm font-bold text-medical-dark ml-1"
              >
                Your Name <span className="text-gray-400 font-normal">(Optional)</span>
              </label>
              <input
                type="text"
                autoComplete="name"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Rahul Sharma"
                className="w-full px-5 py-4 bg-medical-grey border-transparent rounded-2xl focus:bg-white focus:ring-2 focus:ring-medical-blue focus:border-transparent outline-none transition-all placeholder:text-gray-400 font-medium"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="service"
              className="text-sm font-bold text-medical-dark ml-1"
            >
              Required Service <span className="text-gray-400 font-normal">(Optional)</span>
            </label>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="w-full px-5 py-4 bg-medical-grey border-transparent rounded-2xl focus:bg-white focus:ring-2 focus:ring-medical-blue focus:border-transparent outline-none transition-all font-medium appearance-none"
            >
              <option value="">General Emergency / Not Sure Yet</option>
              <option value="air-ambulance">Air Ambulance</option>
              <option value="freezer-box">Dead Body Freezer Box on Rent</option>
              <option value="hearse-van">AC Hearse Van (Shav Vahan)</option>
              <option value="funeral">Funeral &amp; Cremation Services</option>
              <option value="repatriation">Domestic / International Repatriation</option>
              <option value="asthi-visarjan">Asthi Visarjan</option>
            </select>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="requirements"
              className="text-sm font-bold text-medical-dark ml-1"
            >
              City or Details <span className="text-gray-400 font-normal">(Optional)</span>
            </label>
            <textarea
              id="requirements"
              name="requirements"
              value={formData.requirements}
              onChange={handleChange}
              rows="2"
              placeholder="Optional: City, hospital name, or route..."
              className="w-full px-5 py-4 bg-medical-grey border-transparent rounded-2xl focus:bg-white focus:ring-2 focus:ring-medical-blue focus:border-transparent outline-none transition-all placeholder:text-gray-400 font-medium resize-none"
            ></textarea>
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-5 bg-medical-blue hover:bg-medical-blue-dark text-white font-black rounded-2xl shadow-xl shadow-blue-100 transition-all flex items-center justify-center gap-3 text-lg disabled:opacity-60"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Sending..." : "Get Immediate Callback"}
            {status !== "submitting" && (
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                ></path>
              </svg>
            )}
          </motion.button>

          <p className="text-center text-xs text-gray-400 font-medium">
            Your data is protected. By submitting, you agree to our{" "}
            <Link href="/privacy-policy" className="underline hover:text-medical-blue">
              privacy policy
            </Link>
            .
          </p>
        </form>
      )}
    </motion.div>
  );
};

export default ContactForm;
