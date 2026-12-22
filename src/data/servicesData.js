import {
  FaAmbulance,
  FaBox,
  FaChurch,
  FaMapMarkerAlt,
  FaHandsHelping,
  FaStarOfLife,
  FaPlane,
  FaGlobe,
  FaHospitalSymbol,
  FaUserMd,
} from "react-icons/fa";

export const servicesData = [
  {
    id: "air-ambulance",
    name: "Air Ambulance",
    hindiName: "हवाई एम्बुलेंस सेवा (Air Ambulance Service)",
    alternateNames: [
      "Air Ambulance Service",
      "Ambulance Service by Flight",
      "ICU Ambulance Service in Delhi",
      "Medical Flight Transfer",
      "ICU Air Charter",
      "Commercial Stretcher Flight Ambulance",
      "Aero-Medical Evacuation",
      "हवाई एम्बुलेंस",
    ],
    slugPrefix: "air-ambulance-service-in-",
    title: "24/7 Air Ambulance Service & Medical Transfer by Flight",
    quickAnswer:
      "Our Air Ambulance service provides 24/7 bed-to-bed emergency ambulance transfer by flight (ICU Charter Aircraft & Commercial Airline Stretcher) plus ground ICU ambulance support across Delhi NCR, India, and internationally. Equipped with ventilators and specialist doctors, takeoff is activated within 2 to 4 hours.",
    imgSrc: "/images/slide1.jpg",
    icon: <FaStarOfLife className="text-medical-red" />,
    shortDesc:
      "24/7 ICU Air Ambulance service & ambulance transfer by flight across India and globally.",
    fullDesc:
      "Our Air Ambulance service provides rapid bed-to-bed ambulance transportation by flight for critical ICU, trauma, cardiac, and transplant patients across India and abroad. Whether booking a private ICU charter aircraft or an affordable commercial flight stretcher with ground ICU ambulance coordination in Delhi NCR and major metros, our aero-medical doctors manage every step safely.",
    features: [
      "Advanced ICU Charter & Commercial Flight Stretcher Ambulance",
      "Specialized Aero-Medical Doctor & Paramedic Crew",
      "24/7 Ground ICU Ambulance Bed-to-Bed Support in Delhi & All Cities",
      "Global Network for International Medical Repatriation",
      "Fastest DGCA & Airport Runway Clearance Handling",
    ],
  },
  {
    id: "ambulance-service",
    name: "Road & ICU Ambulance",
    hindiName: "24/7 आईसीयू एवं रोड एम्बुलेंस सेवा (Road & ICU Ambulance)",
    alternateNames: [
      "ICU Ambulance Service",
      "Ventilator Ambulance",
      "ALS & BLS Ambulance",
      "Cardiac Ambulance Service",
      "Outstation Patient Transfer Ambulance",
      "रोड एवं वेंटिलेटर एम्बुलेंस",
    ],
    slugPrefix: "ambulance-service-in-",
    title: "24/7 Road, ICU Ventilator, ALS & BLS Ambulance Service",
    quickAnswer:
      "Our Road & ICU Ambulance service dispatches ALS Ventilator, Cardiac, Oxygen, and BLS ambulances within 15 to 20 minutes across Delhi NCR and all major Indian states. Includes trained paramedics, ICU doctors on request, multipara monitors, and hospital-to-hospital or airport transfers.",
    imgSrc: "/images/slide2.jpg",
    icon: <FaHospitalSymbol className="text-medical-red" />,
    shortDesc:
      "24/7 ALS Ventilator, Cardiac, BLS & outstation patient transfer ambulances across India.",
    fullDesc:
      "We operate GPS-tracked BLS, ACLS, Ventilator ICU, and Cardiac road ambulances for intra-city emergencies, hospital bed-to-bed shifts, airport runway pickups (Delhi IGI & state airports), and long-distance interstate transfers connecting AIIMS, Medanta, Apollo, Max, and regional medical colleges.",
    features: [
      "15–20 Minute Local Dispatch Across Major Hospital Corridors",
      "Full ICU Ventilator, Multipara Monitor, BiPAP & Infusion Pumps",
      "Trained Critical Care Paramedics & Emergency Physicians on Call",
      "Delhi NCR ↔ Any State Outstation Patient Transfer Support",
      "Direct Tarmac & Terminal Transfer for Air Ambulance Connections",
    ],
  },
  {
    id: "freezer-box-services",
    name: "Dead Body Freezer Box",
    hindiName: "डेड बॉडी फ्रीज़र बॉक्स (Dead Body Freezer Box on Rent)",
    alternateNames: [
      "Mobile Mortuary Cabinet",
      "Dead Body Cold Storage Box",
      "फ्रीजर बॉक्स रेंट",
      "शव सुरक्षित पेटी",
    ],
    slugPrefix: "dead-body-freezer-box-in-",
    title: "Dead Body Freezer Box Services on Rent",
    quickAnswer:
      "A dead body freezer box is a portable stainless steel mortuary cooling cabinet maintaining sub-zero temperatures (-2°C to -15°C) to preserve mortal remains safely at home for 24 to 72+ hours. Delivery and installation are completed within 30 to 45 minutes 24/7.",
    imgSrc: "/images/Freezer-Box.jpg",
    icon: <FaBox />,
    shortDesc:
      "High-quality mobile mortuary cabinets to preserve your loved ones with dignity at home.",
    fullDesc:
      "We provide state-of-the-art mobile mortuary freezer boxes (Dead Body Freezer Boxes) on rent to preserve the mortal remains of your loved ones at home or during transit. Our cabinets feature hygienic stainless steel interiors, sub-zero digital cooling, and transparent glass viewing lids.",
    features: [
      "Sub-Zero Digital Temperature Cooling (-2°C to -15°C)",
      "100% Stainless Steel Hygienic Cabinets",
      "24/7 Home Delivery within 30 Minutes",
      "Crystal-Clear Glass Viewing Lid",
      "Portable & Low Noise Power Unit",
    ],
  },
  {
    id: "hearse-van-services",
    name: "Hearse Van Services",
    hindiName: "शव वाहन सेवा (Hearse Van Service / Shav Vahan)",
    alternateNames: [
      "Shav Vahan",
      "Moksha Vahini",
      "Mortuary Ambulance",
      "Funeral Van",
      "शव वाहन",
    ],
    slugPrefix: "hearse-van-service-in-",
    title: "Dignified Hearse Van & Mortuary Vehicle Services",
    quickAnswer:
      "Hearse van service provides dignified, respectful transportation of deceased persons from hospital or residence to cremation grounds, burial sites, or hometowns. Available 24/7 in AC and non-AC formats with specialized stretcher trays, floral decor, and family seating.",
    imgSrc: "/images/hearse-van.jpeg",
    icon: <FaAmbulance />,
    shortDesc: "Professional and respectful mortuary transportation for the departed.",
    fullDesc:
      "Our specialized hearse van services provide a peaceful and respectful final journey. We operate AC and non-AC mortuary vehicles with stretcher loaders, floral decoration options, and seating for accompanying family members across city and interstate routes.",
    features: [
      "AC & Non-AC Hearse Vehicles with Specialized Stretcher Trays",
      "Professional, Compassionate & Trained Drivers",
      "Traditional Floral Decoration & Sacred Emblems",
      "Interstate Mortuary Body Transportation with State Road Permits",
      "Direct Coordination with Hospitals, Mortuaries & Ghats",
    ],
  },
  {
    id: "cremation-services",
    name: "Cremation Services",
    hindiName: "अंतिम संस्कार सेवा (Antim Sanskar / Cremation Services)",
    alternateNames: [
      "Antim Sanskar Seva",
      "Electric Cremation Booking",
      "Funeral Rites Management",
      "दाह संस्कार सेवा",
    ],
    slugPrefix: "cremation-services-in-",
    title: "Complete Antim Sanskar & Cremation Management",
    quickAnswer:
      "Cremation services provide end-to-end management for Hindu, Sikh, Jain, and all traditional last rites. We coordinate electric crematorium and wood pyre slot booking, deliver authentic Vedic samagri kits, arrange learned priests, and assist with municipal death documentation.",
    imgSrc: "/images/cremation1.jpeg",
    icon: <FaChurch />,
    shortDesc:
      "End-to-end assistance for traditional wood and eco-friendly electric cremation rites.",
    fullDesc:
      "We provide comprehensive antim sanskar management, ensuring all rituals are performed with complete Vedic sanctity. From booking cremation slots at major ghats to arranging authentic samagri kits and learned pandits, we manage every detail with reverence.",
    features: [
      "Cremation Ground & Electric Crematorium Slot Booking",
      "Authentic Vedic Samagri Kit (Ghee, Wood, Kapur, Ganga Jal)",
      "Learned Priests / Pandits for All Religious Traditions",
      "Eco-Friendly Green Cremation & CNG Options",
      "Post-Cremation Support (Asthi Collection & Chautha)",
    ],
  },
  {
    id: "dead-body-transportation",
    name: "Dead Body Transportation",
    hindiName: "शव परिवहन सेवा (Dead Body Transport Road / Train / Flight)",
    alternateNames: [
      "Dead Body Transport by Flight",
      "Interstate Mortuary Ambulance",
      "Dead Body Train Cargo",
      "शव ले जाने वाली एम्बुलेंस",
    ],
    slugPrefix: "dead-body-transportation-in-",
    title: "Interstate Dead Body Transportation by Road, Train & Flight",
    quickAnswer:
      "Dead body transportation provides legally compliant transfer of deceased individuals across Indian states via dedicated AC mortuary ambulances, airline cargo flights, or Indian Railways. Includes mandatory clinical embalming, hermetically sealed zinc coffins, and police NOC clearances.",
    imgSrc: "/images/dead-body-transportation.jpeg",
    icon: <FaAmbulance />,
    shortDesc: "Safe, legal, and timely transportation of the deceased across Indian states.",
    fullDesc:
      "We specialize in long-distance transportation of deceased persons across India via specialized mortuary ambulances, railway cargo, and commercial airlines. Our team handles embalming, coffin packaging, and police/hospital NOC clearances.",
    features: [
      "Temperature-Controlled Mortuary Ambulances for 500-2000+ KM",
      "Certified Embalming by Registered Medical Practitioners",
      "IATA-Approved Hermetically Sealed Coffin Boxes",
      "Airline & Indian Railways Cargo Clearance Support",
      "Live GPS Tracking for Traveling Family Members",
    ],
  },
  {
    id: "repatriation-services",
    name: "International Repatriation",
    hindiName: "अंतर्राष्ट्रीय शव प्रत्यावर्तन (International Repatriation)",
    alternateNames: [
      "Mortal Remains Repatriation",
      "Body Repatriation from Abroad",
      "Dead Body Flight Cargo Customs",
      "विदेश से शव लाना",
    ],
    slugPrefix: "dead-body-repatriation-in-",
    title: "International & Domestic Mortal Remains Repatriation",
    quickAnswer:
      "International repatriation manages the diplomatic, medical, and airline cargo logistics to bring mortal remains into or out of India. Services include Indian Embassy NOC, Ministry of External Affairs clearance, Airport Health Organization (APHO) customs quarantine, and IATA coffin transport.",
    imgSrc: "/images/slide1.jpg",
    icon: <FaGlobe className="text-medical-blue" />,
    shortDesc:
      "Global logistics for bringing deceased loved ones home across international borders.",
    fullDesc:
      "Recognized as India's premier international repatriation authority, we handle complex diplomatic, consular, and customs requirements for transporting mortal remains into or out of India. We manage embassy NOCs, quarantine clearances, and airline booking smoothly.",
    features: [
      "Embassy, High Commission & Consulate Clearance",
      "Airport Health Organization (APHO) Clearance in India",
      "IATA Standard Zinc-Lined Hermetic Coffin Sealing",
      "Certified Multi-Lingual Embalming Documentation",
      "Global Network Covering UAE, USA, UK, Europe & SE Asia",
    ],
  },
  {
    id: "funeral-services",
    name: "Funeral Services",
    hindiName: "संपूर्ण अंतिम संस्कार प्रबंधन (Funeral Management)",
    alternateNames: [
      "Complete Funeral Management",
      "Memorial Services Coordination",
      "Shraddhanjali Samagri",
      "अंतिम यात्रा सेवा",
    ],
    slugPrefix: "funeral-services-in-",
    title: "End-to-End Dignified Funeral Management",
    quickAnswer:
      "Funeral services offer compassionate 360-degree support for bereaved families. We manage the hearse van, mortuary freezer box, cremation/burial ground booking, floral tributes, priest services, and memorial prayer hall arrangements.",
    imgSrc: "/images/hearse-van.jpeg",
    icon: <FaHandsHelping />,
    shortDesc: "Compassionate planning and coordination for a dignified farewell.",
    fullDesc:
      "Our funeral management service supports grieving families through every step of loss. We coordinate the hearse, freezer box, cremation/burial ground, priest, floral tributes, and memorial arrangements so you can focus on emotional remembrance.",
    features: [
      "A-Z Funeral Coordination with Dedicated Care Manager",
      "Floral Tribute Setup, Photo Framing & Garlands",
      "Multi-Faith Ritual Support (Hindu, Sikh, Christian, Jain)",
      "Obituary & Digital Remembrance Notice Support",
      "24/7 Empathetic Ground Support at Your Doorstep",
    ],
  },
  {
    id: "asthi-visarjan",
    name: "Asthi Visarjan",
    hindiName: "पवित्र अस्थि विसर्जन सेवा (Asthi Visarjan Services)",
    alternateNames: [
      "Holy Ash Immersion",
      "Asthi Visarjan Kashi Haridwar",
      "Vedic Pind Daan",
      "अस्थि विसर्जन गंगा",
    ],
    slugPrefix: "asthi-visarjan-services-in-",
    title: "Sacred Asthi Visarjan Services (Holy Immersion)",
    quickAnswer:
      "Asthi Visarjan service facilitates sacred holy immersion rituals at Varanasi (Ganga Ghats), Haridwar (Har Ki Pauri), Prayagraj (Triveni Sangam), and Rameswaram. We provide verified teerth purohits, ritual samagri, boat arrangements, and domestic/international asthi courier services.",
    imgSrc: "/images/asthi-visarjan.jpeg",
    icon: <FaChurch />,
    shortDesc:
      "Facilitating the sacred ritual of holy immersion in holy rivers across India.",
    fullDesc:
      "We provide end-to-end sacred Asthi Visarjan services at sacred locations like Varanasi (Ganga), Haridwar, Prayagraj Sangam, Rishikesh, and Rameswaram. We handle travel, boat arrangements, Vedic teerth priests, and ritual puja samagri.",
    features: [
      "End-to-End Travel & Accommodation Coordination",
      "Learned Teerth Purohits for Authentic Shradh Rites",
      "Sacred Puja Samagri, Kalash & Boat Arrangements",
      "Domestic & Global Asthi Courier Service with Live Tracking",
      "Assistance at Har Ki Pauri, Manikarnika Ghat & Triveni Sangam",
    ],
  },
];

// Separate FAQ generator to prevent functions from being passed to Client Components
export const serviceFaqMap = {
  "air-ambulance": (city, cityName) => [
    {
      q: `What is the activation time for an air ambulance service in ${cityName}?`,
      a: `Inquiry response is within 15 minutes. Flight takeoff from ${city.airport} (especially between ${cityName} and Delhi NCR / metro super-speciality hubs) is typically activated within 2 to 4 hours post medical clearance and aviation permits.`,
    },
    {
      q: `Do you provide ambulance service by flight and ground ICU transfer in ${cityName}?`,
      a: `Yes, we provide complete bed-to-bed ambulance service by flight (both private ICU charter aircraft and cost-effective commercial airline medical stretchers), including ground ICU ambulance pickup from ${city.hospitals?.slice(0, 2).join(" or ") || `any hospital in ${cityName}`}.`,
    },
    {
      q: `Can family members travel with the patient on the air ambulance from ${cityName}?`,
      a: `Yes, up to 1-2 attendants can accompany the patient depending on the aircraft type (King Air / Learjet / Commercial Stretcher) and ICU equipment load.`,
    },
  ],
  "ambulance-service": (city, cityName) => [
    {
      q: `How fast can an ICU ventilator or BLS ambulance reach hospitals in ${cityName}?`,
      a: `Our nearest GPS-tracked fleet hub serving ${city.zones?.slice(0, 3).join(", ") || cityName} dispatches within 15 to 20 minutes to ${city.hospitals?.slice(0, 2).join(", ") || "major hospitals"} and residential sectors.`,
    },
    {
      q: `Do you provide outstation ICU road ambulance from ${cityName} to Delhi NCR or AIIMS hubs?`,
      a: `Yes, we run 24/7 interstate ventilator and cardiac ambulances between ${cityName} and AIIMS Delhi, Medanta Gurgaon, Max, Apollo, and state super-speciality centers with an emergency paramedic or ICU doctor onboard.`,
    },
    {
      q: `What types of road ambulances are available in ${cityName}?`,
      a: `We provide Basic Life Support (BLS with oxygen), Advanced Life Support (ALS with ICU ventilator, defibrillator, syringe pumps), Neonatal/Pediatric NICU transfers, and Airport Transfer ambulances connecting ${city.airport}.`,
    },
  ],
  "freezer-box-services": (city, cityName) => [
    {
      q: `How quickly can a dead body freezer box be delivered in ${cityName}?`,
      a: `We maintain active fleet hubs across ${city.zones?.slice(0, 3).join(", ") || cityName} to deliver and install the freezer box at your doorstep within 30 to 45 minutes.`,
    },
    {
      q: `How long can the body be preserved in the freezer box?`,
      a: `Our high-performance cooling system safely preserves the body for 24 to 72+ hours, allowing distant relatives and NRI family members sufficient travel time.`,
    },
    {
      q: `What power supply is required for the freezer box?`,
      a: `It runs seamlessly on standard household 220V AC power sockets and can also operate via inverter or backup generator.`,
    },
  ],
  "hearse-van-services": (city, cityName) => [
    {
      q: `What is the cost of a hearse van in ${cityName}?`,
      a: `Hearse van charges depend on vehicle type (Standard AC vs Premium Floral Van) and transit distance. We offer transparent flat-rate local city packages with zero hidden charges.`,
    },
    {
      q: `Can the hearse van transport to nearby states or cities from ${cityName}?`,
      a: `Yes, we provide long-distance interstate hearse van transfers across India with full documentation and toll/state permit handling.`,
    },
    {
      q: `Can family members sit inside the hearse van?`,
      a: `Yes, our hearse vehicles include dedicated seating for 4 to 8 family members alongside the deceased.`,
    },
  ],
  "cremation-services": (city, cityName) => [
    {
      q: `Which cremation grounds do you serve in ${cityName}?`,
      a: `We provide complete coordination at all major grounds in ${cityName}, including ${city.cremationGrounds?.slice(0, 3).join(", ") || "municipal crematoriums"}.`,
    },
    {
      q: `What documents are needed for cremation in ${cityName}?`,
      a: `A Doctor's Death Certificate / Hospital Discharge Card and photo ID of the deceased and family representative are required for ground registration.`,
    },
    {
      q: `Do you provide complete antim sanskar samagri and pandit?`,
      a: `Yes, we deliver the complete ritual samagri kit and arrange experienced pandits fluent in your community's customs.`,
    },
  ],
  "dead-body-transportation": (city, cityName) => [
    {
      q: `How to transport a dead body from ${cityName} to another state?`,
      a: `We provide 3 options: (1) Direct AC Mortuary Ambulance by road, (2) Airline Cargo via ${city.airport}, or (3) Train Cargo. We handle the required Embalming Certificate, Coffin Box Certificate, and Police NOC.`,
    },
    {
      q: `Is embalming mandatory for body transport by flight?`,
      a: `Yes, airlines mandate certified embalming and hermetically sealed coffins for all air cargo transit. We arrange embalming at government or certified centers.`,
    },
    {
      q: `What is the fastest way to transport a deceased person to a hometown?`,
      a: `Air cargo or dedicated long-distance AC ambulance are the fastest. We initiate transit protocols within hours of paperwork completion.`,
    },
  ],
  "repatriation-services": (city, cityName) => [
    {
      q: `What is the procedure for international dead body repatriation through ${cityName}?`,
      a: `Through ${city.airport}, we coordinate Death Certificate, Embassy NOC, Embalming Certificate, Coffin Sealing Certificate, Police NOC, and APHO customs quarantine clearance.`,
    },
    {
      q: `How many days does international repatriation take?`,
      a: `Typically 2 to 4 working days, depending on embassy working hours and flight availability.`,
    },
    {
      q: `Do you receive bodies arriving from abroad at ${city.airport}?`,
      a: `Yes, our ground team meets the flight cargo, clears APHO customs, and provides direct hearse van transfer to your residence or hometown.`,
    },
  ],
  "funeral-services": (city, cityName) => [
    {
      q: `What is included in a complete funeral package in ${cityName}?`,
      a: `Our package includes hearse vehicle, freezer box, cremation ground booking, sacred samagri, pandit/priest, floral decor, and assistance with death registration.`,
    },
    {
      q: `Do you cater to different religious traditions in ${cityName}?`,
      a: `Yes, we respect and conduct rituals according to Hindu, Sikh, Christian, Jain, and other cultural traditions.`,
    },
  ],
  "asthi-visarjan": (city, cityName) => [
    {
      q: `Can you conduct Asthi Visarjan on our behalf if we cannot travel?`,
      a: `Yes, we offer our Sacred Asthi Courier & Immersion Service. You can courier the mortal ashes, and our learned priests perform the rites with live video streaming for the family.`,
    },
    {
      q: `Which locations are supported for holy immersion?`,
      a: `We organize ceremonies at Haridwar (Har Ki Pauri), Varanasi (Ganga Ghats), Prayagraj (Triveni Sangam), Rishikesh, and Rameswaram.`,
    },
  ],
};

export const getServiceFaqs = (serviceId, city, cityName) => {
  const faqFn = serviceFaqMap[serviceId];
  if (faqFn) return faqFn(city, cityName);
  return [];
};

// Mapping helpers to resolve any incoming programmatic slug
export const serviceSlugMap = {
  "air-ambulance-service-in-": "air-ambulance",
  "ambulance-service-in-": "ambulance-service",
  "dead-body-freezer-box-in-": "freezer-box-services",
  "hearse-van-service-in-": "hearse-van-services",
  "cremation-services-in-": "cremation-services",
  "dead-body-transportation-in-": "dead-body-transportation",
  "dead-body-repatriation-in-": "repatriation-services",
  "funeral-services-in-": "funeral-services",
  "asthi-visarjan-services-in-": "asthi-visarjan",
};

export const serviceToPrefixMap = {
  "air-ambulance": "air-ambulance-service-in-",
  "ambulance-service": "ambulance-service-in-",
  "freezer-box-services": "dead-body-freezer-box-in-",
  "hearse-van-services": "hearse-van-service-in-",
  "cremation-services": "cremation-services-in-",
  "dead-body-transportation": "dead-body-transportation-in-",
  "repatriation-services": "dead-body-repatriation-in-",
  "funeral-services": "funeral-services-in-",
  "asthi-visarjan": "asthi-visarjan-services-in-",
};

export const LIVING_PATIENT_SERVICES = ["air-ambulance", "ambulance-service"];

const CONSOLIDATED_OVERLAPPING_CITIES = ["mahipalpur", "delhi-airport"];
const AIRPORT_AND_NATIONAL_SERVICES = [
  "air-ambulance",
  "ambulance-service",
  "dead-body-transportation",
  "repatriation-services",
  "hearse-van-services",
];

/**
 * Single source of truth for static params, dynamic route guards, and sitemap.js.
 * Prevents doorway overlap and illogical airport/national cremation/funeral combinations.
 */
export const isValidServiceCityCombo = (serviceId, citySlug) => {
  if (!serviceId || !citySlug) return false;
  if (CONSOLIDATED_OVERLAPPING_CITIES.includes(citySlug)) return false;
  if (
    (citySlug === "igi-airport-delhi" || citySlug === "india") &&
    !AIRPORT_AND_NATIONAL_SERVICES.includes(serviceId)
  ) {
    return false;
  }
  return true;
};

/**
 * Generates genuinely localized, service-matched copy, pricing estimates,
 * and mission highlights for [city]/page.js so zero doorway clones occur.
 */
export const getServiceCityContent = (service, cityData) => {
  const cityName = cityData.name;
  const primaryHospital = cityData.hospitals?.[0] || `leading hospitals in ${cityName}`;
  const secondaryHospital = cityData.hospitals?.[1] || `emergency wards across ${cityName}`;
  const primaryGhat = cityData.cremationGrounds?.[0] || `authorized cremation grounds in ${cityName}`;
  const primaryMortuary = cityData.mortuaries?.[0] || `government mortuary cold storage in ${cityName}`;
  const primaryZones = cityData.zones?.slice(0, 3).join(", ") || cityName;
  const isDelhiBase = ["delhi", "delhi-ncr", "igi-airport-delhi"].includes(cityData.slug);

  if (service.id === "air-ambulance") {
    const directAnswer = isDelhiBase
      ? `Our ${cityName} Air Ambulance hub (stationed 5 mins from IGI Airport DEL) operates 24/7 ICU charter aircraft and commercial flight stretchers connecting ${cityName} with every Indian state and international hospital. Ground-to-tarmac dispatch via ${primaryHospital} & ${secondaryHospital} activates within 2–4 hours.`
      : `Our 24/7 Air Ambulance in ${cityName} connects ${primaryHospital} and ${secondaryHospital} directly via ${cityData.airport} to AIIMS Delhi, Medanta Gurgaon, Apollo, and international hospitals. Both private ICU charter flights and commercial airline stretchers activate within 2–4 hours.`;

    const overviewText = isDelhiBase
      ? `${cityData.localContext} Whether a critical patient requires evacuation outbound from ${primaryHospital} to Mumbai, Chennai, Hyderabad, Bangalore, Dubai, or Singapore — or inbound to Delhi NCR super-speciality hospitals from any Tier-2 city — our aero-medical flight doctors, ECMO specialists, and tarmac ICU ambulances handle end-to-end bed-to-bed shifting.`
      : `${cityData.localContext} Our aero-medical command center coordinates bedside ICU pickup from ${primaryHospital} and nearby sectors (${primaryZones}), runway ambulance clearance at ${cityData.airport}, and guaranteed ICU bed admission in Delhi NCR or metro centers.`;

    const operationSummary = {
      tag: "Verified Air Ambulance Flight Corridor",
      title: isDelhiBase ? `${cityName} ↔ Pan-India / Global Charter` : `${cityName} → Delhi NCR / Metro Air Shift`,
      from: cityData.caseStudy?.from || primaryHospital,
      to: cityData.caseStudy?.to || "AIIMS / Medanta / Super-Speciality Hub",
      detail:
        cityData.caseStudy?.detail && /charter|flight|air|ecmo|evacuation|stretch/i.test(cityData.caseStudy.detail)
          ? cityData.caseStudy.detail
          : `Transferred ventilator-dependent ICU patient from ${primaryHospital} via ${cityData.airport} with critical care doctor onboard and zero tarmac delay.`,
    };

    const pricingRows = [
      { label: "Commercial Flight Medical Stretcher", range: "~₹1.8L – ₹4.5L", note: "Scheduled IndiGo / Air India with 4–6 seat stretcher & medical escort" },
      { label: "Dedicated Turbo-Prop Charter (King Air)", range: "~₹3.5L – ₹7.5L", note: "Full private ICU setup, 2–4 hour departure from " + cityData.airport },
      { label: "Long-Range Jet / International ICU Flight", range: "Custom Quote", note: "ECMO / pediatric / global medevac (Delhi DEL ↔ UAE, UK, USA, SG)" },
    ];

    const localizedFeatures = [
      `Direct Bed-to-Bed Pickup at ${primaryHospital} & ${secondaryHospital}`,
      `2–4 Hour Charter & Commercial Stretcher Activation via ${cityData.airport}`,
      isDelhiBase
        ? `Delhi IGI (DEL) Hub ↔ Every Indian State & Global ICU Evacuation`
        : `${cityName} ↔ AIIMS Delhi, Medanta & Metro Super-Speciality Transfer`,
      `Aero-Medical Critical Care Doctor, Flight Nurse & ICU Ventilator Setup`,
      `Complete DGCA, MEDIF Airline Clearance & Tarmac Ground Ambulance`,
    ];

    return { directAnswer, overviewText, operationSummary, pricingRows, localizedFeatures };
  }

  if (service.id === "ambulance-service") {
    const directAnswer = `Our 24/7 Road & ICU Ambulance in ${cityName} dispatches BLS, Oxygen, Cardiac ACLS, and Ventilator ambulances in 15–20 minutes across ${primaryZones}. Serving bed-to-bed shifts at ${primaryHospital}, ${secondaryHospital}, ${cityData.airport}, and interstate Delhi NCR routes.`;

    const overviewText = `${cityData.localContext} Every ${cityName} ICU ambulance carries multipara patient monitors, transport ventilators, suction units, infusion syringe pumps, and experienced paramedics — ideal for intra-city emergencies, hospital discharge, railway/airport transfers, or long-distance transfers to Delhi NCR and metro trauma centers.`;

    const operationSummary = {
      tag: "Live Ground ICU Dispatch Protocol",
      title: `${cityName} Road ICU & Outstation Transfer`,
      from: `${primaryHospital} (${primaryZones.split(",")[0].trim()})`,
      to: isDelhiBase ? "IGI Airport DEL / NCR Hospitals" : "Regional Super-Speciality / Delhi NCR",
      detail: `Dispatched GPS-tracked ACLS ventilator ambulance within 18 minutes of call with trained ICU technician, continuous SpO2/ECG monitoring, and seamless hospital ER handover.`,
    };

    const isNcrHub = [
      "delhi", "delhi-ncr", "igi-airport-delhi", "noida", "gurgaon",
      "faridabad", "ghaziabad", "greater-noida", "south-delhi", "dwarka", "rohini",
    ].includes(cityData.slug);

    const pricingRows = isNcrHub
      ? [
          { label: "Delhi NCR Local / Oxygen BLS Ambulance", range: "~₹2,000 – ₹4,000", note: `Anywhere in ${cityName} & all Delhi NCR hospitals` },
          { label: "Delhi NCR Cardiac ICU (Ventilator + Doctor)", range: "~₹4,500 – ₹9,500", note: "Full ICU monitor, BiPAP, defibrillator & paramedic" },
          { label: "Outstation Interstate Transfer (Delhi ↔ Any State)", range: "~₹20 – ₹45 / km", note: "Transparent highway quote + optional ICU specialist" },
        ]
      : [
          { label: "Airport Tarmac & ICU Hospital Transfer", range: "~₹4,500 – ₹9,500", note: `Ventilator / Cardiac ambulance to ${cityData.airport} & major ICUs` },
          { label: "Outstation Interstate ICU (↔ Delhi NCR)", range: "~₹22 – ₹45 / km", note: `Long-distance ICU transfer connecting ${cityName} with AIIMS / Medanta Delhi` },
          { label: "Commercial Flight Stretcher Ground Bridge", range: "Included in Air Pkg", note: "Bed-to-bed ground ICU support with flight ambulance" },
        ];

    const localizedFeatures = [
      `15–20 Min GPS Dispatch Across ${primaryZones}`,
      `Bedside Shifting for ${primaryHospital} & ${secondaryHospital}`,
      `ICU Ventilator, Multipara ECG Monitor, BiPAP & Infusion Pumps Onboard`,
      `Direct Airport Runway & Terminal Transfer at ${cityData.airport}`,
      `24/7 Interstate ICU Transfers Connecting ${cityName} ↔ Delhi NCR & Metros`,
    ];

    return { directAnswer, overviewText, operationSummary, pricingRows, localizedFeatures };
  }

  if (service.id === "dead-body-transportation" || service.id === "repatriation-services") {
    const directAnswer = `${service.quickAnswer} In ${cityName}, our coordinators operate 24/7 around ${primaryMortuary}, ${primaryHospital}, and ${cityData.airport} to complete Embalming, Sealed Zinc Coffins, Police NOC, and Airline/APHO cargo clearances.`;

    const overviewText = `${cityData.localContext} Whether transporting mortal remains by IndiGo/Air India HUM cargo flight through ${cityData.airport}, clearing inbound international arrivals with APHO & Customs, or arranging 24/7 AC mortuary ambulances for 500–2,000 km interstate journeys, families receive one dedicated coordinator from first call to hometown arrival.`;

    const operationSummary = {
      tag: "Compliant Cargo & Repatriation Desk",
      title: `${cityName} Air Cargo / AC Mortuary Transit`,
      from: `${primaryHospital} / ${primaryMortuary}`,
      to: `${cityData.airport} ↔ Hometown`,
      detail: `Completed clinical embalming certification, IATA hermetically sealed zinc-lined coffin packaging, Police NOC, and airport cargo booking with live tracking for family members.`,
    };

    const isNortheastOrLeh = ["guwahati", "siliguri"].includes(cityData.slug);
    const airCargoRange = isNortheastOrLeh
      ? "~₹35,000 – ₹40,000"
      : "~₹28,000 – ₹32,000";

    const pricingRows = service.id === "repatriation-services"
      ? [
          { label: "DEL / Airport APHO Inbound Arrival Clearance", range: "~₹8,000 – ₹22,000", note: "Customs + APHO quarantine clearance + terminal AC hearse pickup" },
          { label: "Domestic Flight Cargo (Delhi ↔ Major Cities)", range: airCargoRange, note: "Air cargo freight (Northeast / Guwahati / Leh: ~₹35k–₹40k)" },
          { label: "International Outbound / Inbound Repatriation", range: "Embassy + Air Quote", note: "UAE, USA, UK, Canada, Singapore, Europe end-to-end" },
        ]
      : [
          { label: "Domestic Flight Cargo (Delhi ↔ City)", range: airCargoRange, note: "Approx. air cargo charges (Northeast / Guwahati / Leh: ~₹35k–₹40k)" },
          { label: "Road Ambulance / AC Mortuary Van (Separate)", range: "~₹12 – ₹25 / km", note: "Varies by ambulance type (BLS / ICU / AC Van), location & route" },
          { label: "Embalming + Zinc Coffin + Police NOC", range: "~₹12,000 – ₹20,000", note: "Certified documentation for airline cargo transit" },
        ];

    const localizedFeatures = [
      `24/7 Mortuary Collection from ${primaryHospital} & ${primaryMortuary}`,
      `Airline HUM Cargo & APHO Clearance at ${cityData.airport}`,
      `Certified Embalming & IATA Zinc-Lined Hermetic Coffin Sealing`,
      `Complete Police NOC, Hospital Certificate & Embassy Paperwork Support`,
      `GPS-Tracked Long-Distance AC Mortuary Vans Across ${primaryZones} & Highways`,
    ];

    return { directAnswer, overviewText, operationSummary, pricingRows, localizedFeatures };
  }

  // Local Mortuary Cooling, Hearse, Cremation, Funeral, Asthi Services
  const isUrbanFuneralMetro = [
    "delhi", "delhi-ncr", "gurgaon", "noida", "south-delhi", "dwarka",
    "mumbai", "navi-mumbai", "thane", "andheri", "bandra",
    "bangalore", "whitefield", "koramangala", "hyderabad", "gachibowli",
    "chennai", "pune", "kolkata", "ahmedabad", "chandigarh", "jaipur", "lucknow",
  ].includes(cityData.slug);

  const directAnswer =
    service.id === "funeral-services" && isUrbanFuneralMetro
      ? `Our End-to-End Urban Funeral Management in ${cityName} handles everything under one roof: 30-min Freezer Box, AC/Floral Hearse Van, Electric/Wood Cremation Slot at ${primaryGhat}, Vedic Pandit, Samagri Kit, Prayer Hall/Chautha & Death Certificate guidance across ${primaryZones}.`
      : `${service.quickAnswer} Our ${cityName} fleet operates across ${primaryZones} with 30–45 minute support near ${primaryHospital}, ${primaryMortuary}, and ${primaryGhat}.`;

  const overviewText =
    service.id === "funeral-services" && isUrbanFuneralMetro
      ? `${cityData.localContext} Urban families in ${cityName} rely on our complete A-to-Z Funeral Care Manager so they don't have to coordinate separate vendors during grief — covering home freezer setup, hearse transport, ${primaryGhat} slot booking, samagri, pandit/priest, floral tribute, and Chautha arrangements.`
      : `${cityData.localContext} For families in ${cityName}, we assign one compassionate manager who coordinates ${service.name.toLowerCase()} logistics seamlessly around ${primaryZones} and major grounds including ${primaryGhat}, ensuring dignified care with transparent pricing.`;

  const operationSummary = {
    tag: `Verified ${cityName} Dignified Care`,
    title: `${service.name} in ${cityName}`,
    from: `${primaryZones.split(",")[0].trim()} / ${primaryHospital}`,
    to: service.id === "asthi-visarjan" ? "Haridwar / Varanasi / Prayagraj Sangam" : primaryGhat,
    detail: `Provided prompt local arrival in ${cityName}, clean equipment & dignified staff support, and complete coordination with ${primaryGhat} without burdening the grieving family.`,
  };

  const pricingMap = {
    "freezer-box-services": [
      { label: "Standard Dead Body Freezer Box (24 Hours)", range: "~₹2,500 – ₹4,500", note: `Free delivery & setup across ${cityName}` },
      { label: "VIP Glass Top -10°C Freezer Box (24 Hours)", range: "~₹4,000 – ₹6,500", note: "Dual compressor backup for extended preservation" },
      { label: "Multi-Day Waiting Extension", range: "Discounted / Day", note: "Flexible retention for NRI relatives traveling" },
    ],
    "hearse-van-services": [
      { label: "Standard AC Mortuary Van (Local City)", range: "~₹2,500 – ₹5,000", note: `Hospital / Home to ${primaryGhat}` },
      { label: "VIP Floral & Glass Showcase Hearse", range: "~₹6,500 – ₹14,000", note: "Fresh marigold/rose decoration + family seating" },
      { label: "Outstation Interstate Hearse Van", range: "~₹18 – ₹28 / km", note: "24/7 long-route drivers with cold-box option" },
    ],
    "cremation-services": [
      { label: "Electric / CNG Crematorium Slot & Samagri", range: "~₹7,500 – ₹15,000", note: `Coordination at ${primaryGhat}` },
      { label: "Traditional Wood Antim Sanskar + Pandit", range: "~₹14,000 – ₹28,000", note: "Includes wood, samagri kit & Vedic priest" },
      { label: "End-to-End Cremation + Asthi Collection", range: "~₹22,000 – ₹45,000", note: "Hearse + Freezer Box + Samagri + Pandit" },
    ],
    "funeral-services": [
      { label: "Essential Dignified Farewell Package", range: "~₹15,000 – ₹25,000", note: "Freezer box + Hearse + Samagri + Coordinator" },
      { label: "Complete A-Z Multi-Faith Funeral Management", range: "~₹28,000 – ₹55,000", note: "Floral decor, ground booking, priest & Chautha setup" },
    ],
    "asthi-visarjan": [
      { label: "Video-Streamed Vedic Asthi Visarjan", range: "~₹5,500 – ₹11,000", note: "Trusted courier pickup + live Ganga Ghat immersion by Purohit" },
      { label: "Family Escorted Holy Immersion Package", range: "~₹12,000 – ₹25,000", note: "Haridwar / Varanasi / Prayagraj Sangam Purohit, boat & Pind Daan" },
    ],
  };

  const localizedFeatures = [
    `30–45 Min Rapid Response Across ${primaryZones}`,
    `Direct Coordination Around ${primaryHospital} & ${primaryMortuary}`,
    service.id === "asthi-visarjan"
      ? `Vedic Purohit Immersion at Haridwar, Varanasi (Kashi) & Prayagraj Sangam`
      : `Full Ground & Slot Coordination at ${primaryGhat}`,
    service.id === "freezer-box-services"
      ? `Digital -2°C to -15°C Stainless Steel Cabinets with Power Backup`
      : `Dedicated Care Manager, Sanitized Fleet & Multi-Faith Respect`,
    `Zero Hidden Charges — Clear Written Estimate on Call (+91 95553 25902)`,
  ];

  return {
    directAnswer,
    overviewText,
    operationSummary,
    pricingRows: pricingMap[service.id] || [
      { label: `Standard ${service.name} (${cityName})`, range: "~₹2,500+", note: "Instant transparent breakdown on call" },
    ],
    localizedFeatures,
  };
};

export const resolveServiceFromSlug = (fullSlug) => {
  for (const [prefix, serviceId] of Object.entries(serviceSlugMap)) {
    if (fullSlug.startsWith(prefix)) {
      const citySlug = fullSlug.replace(prefix, "");
      const service = servicesData.find((s) => s.id === serviceId);
      return {
        isValid: true,
        service,
        serviceId,
        prefix,
        citySlug,
      };
    }
  }

  return { isValid: false };
};
