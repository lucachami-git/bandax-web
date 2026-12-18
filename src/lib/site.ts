// Configuración central del sitio para SEO (metadata, sitemap, robots, JSON-LD).
// La URL base se toma de NEXT_PUBLIC_SITE_URL para no fijar el dominio final
// mientras el sitio vive en Vercel. Cuando se migre el dominio, basta con
// setear NEXT_PUBLIC_SITE_URL=https://www.bandax.com en Vercel y redeploy.

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://bandax-web.vercel.app"
).replace(/\/$/, "");

export const SITE_NAME = "Bandax Argentina";
export const LEGAL_NAME = "Bandax Argentina S.A.";

export const BUSINESS = {
  legalName: LEGAL_NAME,
  phone: "+541147175151",
  phoneDisplay: "011 4717-5151",
  whatsapp: "5491159041115",
  email: "bandax@bandax.com",
  address: {
    street: "Edison 2439",
    locality: "Martínez",
    region: "Buenos Aires",
    postalCode: "1640",
    country: "AR",
  },
  socials: [
    "https://www.facebook.com/Bandax.SA",
    "https://www.instagram.com/bandax.sa/",
  ],
  // Zona que atiende la empresa (SEO local)
  areaServed: "Argentina",
} as const;
