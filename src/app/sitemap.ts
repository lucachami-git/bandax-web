import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { productos } from "@/data/productos";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Home (es + en) con alternates hreflang
  const home: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          "es-AR": `${SITE_URL}/`,
          en: `${SITE_URL}/en`,
        },
      },
    },
    {
      url: `${SITE_URL}/en`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          "es-AR": `${SITE_URL}/`,
          en: `${SITE_URL}/en`,
        },
      },
    },
  ];

  // Páginas de producto en ambos idiomas (mismos slugs)
  const productPages: MetadataRoute.Sitemap = productos.flatMap((p) => {
    const alternates = {
      languages: {
        "es-AR": `${SITE_URL}/productos/${p.slug}`,
        en: `${SITE_URL}/en/productos/${p.slug}`,
      },
    };
    return [
      {
        url: `${SITE_URL}/productos/${p.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates,
      },
      {
        url: `${SITE_URL}/en/productos/${p.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.7,
        alternates,
      },
    ];
  });

  return [...home, ...productPages];
}
