/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://bhartiyanairambulanceservices.in",
  generateRobotsTxt: true,
  exclude: ["/admin", "/admin/*", "/api/*", "/test"],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/private/", "/admin/", "/api/"],
      },
    ],
  },
  changefreq: "daily",
  priority: 0.7,
};
