import React from "react";
import { guidesData, getGuideBySlug } from "@/data/guidesData";
import { notFound } from "next/navigation";
import Link from "next/link";
import { TrackedCallLink, TrackedWhatsAppLink } from "@/components/TrackedCTA";
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaClock,
  FaCalendarAlt,
  FaUserShield,
  FaArrowLeft,
  FaArrowRight,
  FaQuestionCircle,
} from "react-icons/fa";

export async function generateStaticParams() {
  return guidesData.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({ params }) {
  const guide = getGuideBySlug(params.slug);

  if (!guide) {
    return { title: "Guide Not Found" };
  }

  const guideImage = guide.image || "/images/slide1.jpg";
  const pageTitle = guide.metaTitle.length <= 48 ? `${guide.metaTitle} | Bharat` : guide.metaTitle;

  return {
    title: pageTitle,
    description: guide.metaDescription,
    alternates: {
      canonical: `https://bhartiyanairambulanceservices.in/News/${guide.slug}`,
    },
    openGraph: {
      title: pageTitle,
      description: guide.metaDescription,
      url: `https://bhartiyanairambulanceservices.in/News/${guide.slug}`,
      type: "article",
      publishedTime: guide.publishedDate,
      authors: [guide.author],
      images: [{ url: guideImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: guide.metaDescription,
      images: [guideImage],
    },
  };
}

function renderFormattedBody(body) {
  const lines = String(body || "").split("\n");
  const blocks = [];
  let bullets = [];

  const flushBullets = (keyPrefix) => {
    if (bullets.length === 0) return;
    blocks.push(
      <ul key={`${keyPrefix}-ul`} className="list-disc pl-6 space-y-2.5 text-gray-700">
        {bullets.map((item, i) => {
          const colonIdx = item.indexOf(":");
          if (colonIdx > 0 && colonIdx <= 60) {
            return (
              <li key={i} className="leading-relaxed">
                <strong className="text-medical-dark font-bold">
                  {item.slice(0, colonIdx + 1)}
                </strong>
                {item.slice(colonIdx + 1)}
              </li>
            );
          }
          return (
            <li key={i} className="leading-relaxed">
              {item}
            </li>
          );
        })}
      </ul>
    );
    bullets = [];
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushBullets(`b-${idx}`);
      return;
    }
    if (line.startsWith("• ") || line.startsWith("- ")) {
      bullets.push(line.slice(2).trim());
      return;
    }
    flushBullets(`p-${idx}`);
    blocks.push(
      <p key={`p-${idx}`} className="leading-relaxed text-gray-700">
        {line}
      </p>
    );
  });

  flushBullets("end");
  return <div className="space-y-4 text-base md:text-lg">{blocks}</div>;
}

export default function GuideDetailPage({ params }) {
  const guide = getGuideBySlug(params.slug);

  if (!guide) {
    notFound();
  }

  const pageUrl = `https://bhartiyanairambulanceservices.in/News/${guide.slug}`;
  const guideImageUrl = `https://bhartiyanairambulanceservices.in${guide.image || "/images/slide1.jpg"}`;

  const schemaGraph = [
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      headline: guide.title,
      description: guide.metaDescription,
      image: [guideImageUrl],
      datePublished: guide.publishedDate,
      dateModified: guide.publishedDate,
      author: {
        "@type": "Organization",
        name: guide.author,
        url: "https://bhartiyanairambulanceservices.in",
      },
      publisher: {
        "@type": "Organization",
        name: "Bharat Air Ambulance and Funeral Logistics",
        logo: {
          "@type": "ImageObject",
          url: "https://bhartiyanairambulanceservices.in/images/slide1.jpg",
        },
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": pageUrl,
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [".aeo-quick-answer", ".aeo-faq-question", ".aeo-faq-answer"],
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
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
          name: "Emergency Guides",
          item: "https://bhartiyanairambulanceservices.in/News",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: guide.title,
          item: pageUrl,
        },
      ],
    },
  ];

  if (guide.faqs && guide.faqs.length > 0) {
    schemaGraph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: guide.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    });
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": schemaGraph,
  };

  return (
    <div className="bg-white min-h-screen py-16 md:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="container mx-auto px-5 max-w-4xl">
        {/* Back Link */}
        <Link
          href="/News"
          className="inline-flex items-center gap-2 text-medical-blue font-bold text-sm mb-8 hover:underline"
        >
          <FaArrowLeft /> Back to All Guides & Procedures
        </Link>

        {/* Category & Read Time */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">
          <span className="bg-medical-blue/10 text-medical-blue px-3 py-1 rounded-full">
            {guide.category}
          </span>
          <span className="flex items-center gap-1.5">
            <FaClock /> {guide.readTime}
          </span>
          <span className="flex items-center gap-1.5">
            <FaCalendarAlt /> Verified {guide.publishedDate}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-medical-dark leading-tight mb-8">
          {guide.title}
        </h1>

        {/* Quick Answer Box (AEO / AI Overview Optimized) */}
        {guide.quickAnswer && (
          <div className="aeo-quick-answer bg-blue-50/70 p-6 md:p-8 rounded-3xl border border-medical-blue/20 mb-8">
            <p className="text-xs font-black text-medical-blue uppercase tracking-widest mb-2">
              Quick Verified Answer
            </p>
            <p className="text-base md:text-lg text-medical-dark leading-relaxed font-semibold">
              {guide.quickAnswer}
            </p>
          </div>
        )}

        {/* Summary Card */}
        <div className="bg-medical-grey p-6 md:p-8 rounded-3xl border-l-4 border-medical-red mb-12">
          <p className="text-base md:text-lg text-gray-700 leading-relaxed font-medium">
            {guide.summary}
          </p>
        </div>

        {/* Emergency Assistance Box Inside Article */}
        <div className="bg-medical-blue text-white p-6 md:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div>
            <h3 className="text-xl font-black mb-1">
              Need Exact Route Cost or Urgent Cargo Booking?
            </h3>
            <p className="text-white/80 text-sm">
              24/7 command center for IndiGo/Air India cargo, embalming, NOC &amp;
              ambulance dispatch.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <TrackedCallLink
              href="tel:+919555325902"
              serviceName={`Emergency Guide: ${guide.title}`}
              cityName="Pan-India"
              className="bg-medical-red hover:bg-medical-red-dark text-white px-6 py-3.5 rounded-xl font-black text-base flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-lg"
            >
              <FaPhoneAlt /> +91-95553 25902
            </TrackedCallLink>
            <TrackedWhatsAppLink
              href={`https://wa.me/919555325902?text=${encodeURIComponent(`Hello Bharat Emergency Team, I need route cost and assistance regarding: ${guide.title}`)}`}
              serviceName={`Emergency Guide: ${guide.title}`}
              cityName="Pan-India"
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-3.5 rounded-xl font-black text-base flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-lg"
            >
              <FaWhatsapp size={20} /> WhatsApp Cost
            </TrackedWhatsAppLink>
          </div>
        </div>

        {/* Structured Cost / Comparison Table (GEO / Featured Snippet) */}
        {guide.comparisonTable && (
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-black text-medical-dark mb-5">
              {guide.comparisonTable.heading}
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
              <table className="w-full text-left border-collapse text-sm md:text-base">
                <thead>
                  <tr className="bg-medical-dark text-white">
                    {guide.comparisonTable.columns.map((col, idx) => (
                      <th key={idx} className="p-4 font-bold">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {guide.comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-gray-50">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`p-4 ${cIdx === 0 ? "font-bold text-medical-dark" : "text-gray-700"}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 p-4 md:p-5 bg-green-50 border border-green-100 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm font-bold text-medical-dark text-center sm:text-left">
                Want exact today&apos;s charges for your city-to-city route?
              </p>
              <div className="flex flex-wrap gap-2.5 justify-center shrink-0">
                <TrackedWhatsAppLink
                  href={`https://wa.me/919555325902?text=${encodeURIComponent(`Hello Bharat Team, please share exact cost for my route from guide: ${guide.title}`)}`}
                  serviceName={`Guide Table CTA: ${guide.title}`}
                  cityName="Pan-India"
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-1.5"
                >
                  <FaWhatsapp size={16} /> Get Quote on WhatsApp
                </TrackedWhatsAppLink>
                <a
                  href="#quote"
                  className="bg-medical-blue hover:bg-medical-blue-dark text-white px-4 py-2 rounded-xl font-bold text-xs sm:text-sm"
                >
                  Request Callback
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Content Sections */}
        <div className="space-y-10 text-gray-800 leading-relaxed">
          {guide.contentSections.map((sec, idx) => (
            <section key={idx} className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-black text-medical-dark">
                {sec.heading}
              </h2>
              {renderFormattedBody(sec.body)}
            </section>
          ))}
        </div>

        {/* Frequently Asked Questions */}
        {guide.faqs && guide.faqs.length > 0 && (
          <div className="mt-14 pt-10 border-t border-gray-100">
            <h2 className="text-2xl md:text-3xl font-black text-medical-dark mb-6 flex items-center gap-3">
              <FaQuestionCircle className="text-medical-red" />
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {guide.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-medical-grey p-6 rounded-2xl border border-gray-100"
                >
                  <h3 className="aeo-faq-question text-lg font-black text-medical-dark mb-2">
                    {faq.q}
                  </h3>
                  <p className="aeo-faq-answer text-gray-700 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contextual Related Services & City Links */}
        {guide.relatedLinks && guide.relatedLinks.length > 0 && (
          <div className="mt-12 p-6 md:p-8 bg-gray-50 rounded-3xl border border-gray-100">
            <h3 className="text-lg font-black text-medical-dark mb-4">
              Related Emergency Services & Guides
            </h3>
            <div className="flex flex-wrap gap-3">
              {guide.relatedLinks.map((item, idx) => (
                <Link
                  key={idx}
                  href={item.href}
                  className="inline-flex items-center gap-2 bg-white hover:bg-medical-blue hover:text-white text-medical-dark border border-gray-200 px-4 py-2.5 rounded-xl text-sm font-bold transition-all shadow-sm"
                >
                  {item.label} <FaArrowRight className="text-xs" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* E-E-A-T Author & Review Box */}
        <div className="mt-12 pt-8 border-t border-gray-100 flex items-center gap-4 text-xs text-gray-500">
          <div className="w-10 h-10 bg-medical-dark text-white rounded-full flex items-center justify-center font-black">
            <FaUserShield size={20} />
          </div>
          <div>
            <p className="font-bold text-medical-dark">
              Written & Verified by {guide.author}
            </p>
            <p>
              Prepared by Bharat Operations Desk based on 24/7 Indian hospital,
              airport cargo, and municipal coordination experience.
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
