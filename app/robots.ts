import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
      },
      {
        userAgent: [
          "OAI-SearchBot",
          "Claude-SearchBot",
          "PerplexityBot",
          "Googlebot",
          "Bingbot",
        ],
        allow: "/",
        disallow: "/api/",
      },
    ],
    sitemap: "https://www.sensixglobal.com/sitemap.xml",
  };
}
