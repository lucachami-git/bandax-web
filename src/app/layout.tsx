import type { Metadata, Viewport } from "next";
import { Roboto, Lato } from "next/font/google";
import "./globals.css";
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration";
import Analytics from "@/components/Analytics";
import { SITE_URL, SITE_NAME, BUSINESS } from "@/lib/site";

// Misma tipografía que www.bandax.com: Roboto (cuerpo) + Lato (títulos)
const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
});

const TITLE = "Bandax Argentina | Bandas Transportadoras y Correas de Transmisión";
const DESCRIPTION =
  "Más de 30 años de experiencia en bandas transportadoras, bandas modulares, de poliuretano, correas de transmisión y elementos de protección personal. Soluciones a medida para la industria, con servicio técnico express y stock permanente en Buenos Aires y todo el país.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Bandax Argentina",
  },
  description: DESCRIPTION,
  keywords: [
    "bandas transportadoras",
    "correas de transmisión",
    "bandas modulares",
    "bandas de poliuretano",
    "correas trapezoidales",
    "correas dentadas",
    "bandas y correas a medida",
    "empalmes y grampas",
    "elementos de protección personal",
    "guantes de seguridad Ansell",
    "Bandax",
    "Argentina",
    "Buenos Aires",
    "industrial",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  manifest: "/manifest.json",
  alternates: {
    canonical: "/",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Bandax",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "es_AR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Bandax Argentina — Bandas transportadoras y correas de transmisión",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// Datos estructurados (Schema.org) para SEO local y resultados enriquecidos.
const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  legalName: BUSINESS.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}/Bandax-Logo.png`,
  image: `${SITE_URL}/og-image.jpg`,
  description: DESCRIPTION,
  email: BUSINESS.email,
  telephone: BUSINESS.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address.street,
    addressLocality: BUSINESS.address.locality,
    addressRegion: BUSINESS.address.region,
    postalCode: BUSINESS.address.postalCode,
    addressCountry: BUSINESS.address.country,
  },
  areaServed: BUSINESS.areaServed,
  sameAs: BUSINESS.socials,
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${roboto.variable} ${lato.variable} h-full antialiased`}>
      <body className="bx-fondo min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
        <ServiceWorkerRegistration />
        <Analytics />
        {children}
      </body>
    </html>
  );
}

