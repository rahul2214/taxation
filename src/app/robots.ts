import { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Only the API is blocked. Private pages (/admin, /dashboard, /auth, /login, /signup,
        // /refer) are kept out of search with noindex (meta tag or X-Robots-Tag header, see
        // next.config.ts); blocking them here would stop crawlers from ever seeing that noindex,
        // and Google can still list a blocked URL that other pages link to.
        disallow: ["/api/"],
      },
      {
        // SEO-scraper and dataset crawlers that send heavy traffic and bring no visitors.
        // Google, Bing, DuckDuckGo and AI assistants (GPTBot, ClaudeBot, PerplexityBot) are
        // still allowed. Remove AhrefsBot / SemrushBot here if you use those SEO tools.
        userAgent: [
          "AhrefsBot",
          "SemrushBot",
          "MJ12bot",
          "DotBot",
          "PetalBot",
          "Bytespider",
          "CCBot",
          "DataForSeoBot",
          "BLEXBot",
          "barkrowler",
          "SeekportBot",
        ],
        disallow: "/",
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
