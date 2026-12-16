import type { MetadataRoute } from "next";

const BASE = "https://b2stack.com";

const portfolioSlugs = [
  "ai-ecommerce-chatbot",
  "b2c-b2b-delivery-app",
  "back-office-dashboard",
  "fonitix-ai",
  "linkshop-ai",
  "mriacrm-crm-system",
  "renting-clothes-app",
  "tesla-vip-trip",
  "warehouse-inventory-management",
  "xproid",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "/about", "/contact", "/portfolio"];
  return [
    ...pages.map((p) => ({
      url: `${BASE}${p}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.8,
    })),
    ...portfolioSlugs.map((s) => ({
      url: `${BASE}/portfolio/${s}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
