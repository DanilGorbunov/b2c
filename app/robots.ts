import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://b2stack.com/sitemap.xml",
    host: "https://b2stack.com",
  };
}
