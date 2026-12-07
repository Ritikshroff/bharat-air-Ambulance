/** @type {import('next').NextConfig} */
const ALL_PREFIXES = [
  "air-ambulance-service-in-",
  "ambulance-service-in-",
  "dead-body-freezer-box-in-",
  "hearse-van-service-in-",
  "cremation-services-in-",
  "dead-body-transportation-in-",
  "dead-body-repatriation-in-",
  "funeral-services-in-",
  "asthi-visarjan-services-in-",
];

const AIRPORT_ELIGIBLE_PREFIXES = [
  "air-ambulance-service-in-",
  "ambulance-service-in-",
  "dead-body-transportation-in-",
  "dead-body-repatriation-in-",
  "hearse-van-service-in-",
];

const NON_AIRPORT_PREFIXES = [
  "cremation-services-in-",
  "asthi-visarjan-services-in-",
  "funeral-services-in-",
  "dead-body-freezer-box-in-",
];

const nextConfig = {
  async redirects() {
    const redirects = [];

    // Consolidate Mahipalpur doorway clones -> Delhi HQ canonical pages (Delhi page covers Mahipalpur HQ)
    for (const prefix of ALL_PREFIXES) {
      redirects.push({
        source: `/${prefix}mahipalpur`,
        destination: `/${prefix}delhi`,
        permanent: true,
      });

      // Consolidate duplicate delhi-airport -> igi-airport-delhi (or delhi for non-airport rituals)
      const airportTarget = AIRPORT_ELIGIBLE_PREFIXES.includes(prefix)
        ? "igi-airport-delhi"
        : "delhi";
      redirects.push({
        source: `/${prefix}delhi-airport`,
        destination: `/${prefix}${airportTarget}`,
        permanent: true,
      });
    }

    // Enforce non-www canonical domain (fixes split indexing on www.bhartiyanairambulanceservices.in)
    redirects.push({
      source: "/:path*",
      has: [{ type: "host", value: "www.bhartiyanairambulanceservices.in" }],
      destination: "https://bhartiyanairambulanceservices.in/:path*",
      permanent: true,
    });

    // Legacy prayer-hall service slug -> funeral-services canonical (fixes GSC Soft-404 impressions)
    redirects.push({
      source: "/services/prayer-hall",
      destination: "/services/funeral-services",
      permanent: true,
    });

    // Redirect illogical cremation/ritual URLs at IGI Airport -> Delhi canonical
    for (const prefix of NON_AIRPORT_PREFIXES) {
      redirects.push({
        source: `/${prefix}igi-airport-delhi`,
        destination: `/${prefix}delhi`,
        permanent: true,
      });

      // Redirect local ritual URLs on national "india" hub -> Delhi NCR / Varanasi canonical
      const nationalTarget =
        prefix === "asthi-visarjan-services-in-" ? "varanasi" : "delhi-ncr";
      redirects.push({
        source: `/${prefix}india`,
        destination: `/${prefix}${nationalTarget}`,
        permanent: true,
      });
    }

    return redirects;
  },
};

export default nextConfig;
