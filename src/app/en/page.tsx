import type { Metadata } from "next";
import HomePage from "@/components/HomePage";

const TITLE =
  "Bandax Argentina | Industrial Conveyor Belts & Power Transmission Belts";
const DESCRIPTION =
  "Over 30 years of experience in conveyor belts, modular belts, polyurethane belts, power transmission belts and personal protective equipment. Custom industrial solutions with express technical service and permanent stock in Buenos Aires and across Argentina.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "/en",
    languages: {
      "es-AR": "/",
      en: "/en",
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/en",
    siteName: "Bandax Argentina",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Bandax Argentina — Industrial conveyor belts and power transmission belts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.jpg"],
  },
};

export default function HomeEn() {
  return <HomePage lang="en" />;
}
