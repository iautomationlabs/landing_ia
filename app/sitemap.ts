import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://iautomationlabs.com";
  const lastUpdated = new Date("2026-03-23");

  return [
    {
      url: baseUrl,
      lastModified: lastUpdated,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/aviso-legal`,
      lastModified: new Date("2024-01-01"),
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${baseUrl}/politica-de-privacidad`,
      lastModified: new Date("2024-01-01"),
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${baseUrl}/politica-de-cookies`,
      lastModified: new Date("2024-01-01"),
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
