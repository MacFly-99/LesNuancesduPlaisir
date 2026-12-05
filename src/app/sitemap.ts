import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const buildDate = new Date();

  return [
    {
      url: SITE_URL,
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: { "fr-FR": SITE_URL } },
    },
    {
      url: `${SITE_URL}/a-propos`,
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: { languages: { "fr-FR": `${SITE_URL}/a-propos` } },
    },
    {
      url: `${SITE_URL}/accompagnements`,
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: { languages: { "fr-FR": `${SITE_URL}/accompagnements` } },
    },
    {
      url: `${SITE_URL}/rendez-vous`,
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: { languages: { "fr-FR": `${SITE_URL}/rendez-vous` } },
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: { languages: { "fr-FR": `${SITE_URL}/contact` } },
    },
    // Pages légales : retirées volontairement (noindex côté metadata)
  ];
}
