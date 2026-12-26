import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/i18n";
import { whatsappHref, productHref } from "@/i18n";

interface Product {
  name: { es: string; en: string };
  description: { es: string; en: string };
  color: string;
  image: string;
  slug: string;
}

const products: Product[] = [
  {
    name: {
      es: "Bandas Transportadoras y de Proceso",
      en: "Conveyor and Process Belts",
    },
    description: {
      es: "Con revestimientos de PVC, PU, poliolefina y silicona, listas para entrega inmediata en todo el país.",
      en: "With PVC, PU, polyolefin and silicone coatings, ready for immediate nationwide delivery.",
    },
    color: "blue",
    image: "/images/productos/transportadoras-header.jpg",
    slug: "bandas-transportadoras",
  },
  {
    name: {
      es: "Bandas Plásticas Modulares",
      en: "Modular Plastic Belts",
    },
    description: {
      es: "Sistema modular de fácil reemplazo por tramo. Ideal para líneas de producción con curvas y elevaciones.",
      en: "Modular system that's easy to replace section by section. Ideal for production lines with curves and inclines.",
    },
    color: "indigo",
    image: "/images/hero/hero-2.jpg",
    slug: "bandas-modulares",
  },
  {
    name: {
      es: "Bandas de Poliuretano de Tracción Positiva",
      en: "Positive-Drive Polyurethane Belts",
    },
    description: {
      es: "Bandas de poliuretano PosiClean de última generación para el transporte y procesos de alimentos.",
      en: "Next-generation PosiClean polyurethane belts for food transport and processing.",
    },
    color: "violet",
    image: "/images/productos/poliuretano-header.jpg",
    slug: "bandas-poliuretano",
  },
  {
    name: {
      es: "Correas Planas de Transmisión",
      en: "Flat Power Transmission Belts",
    },
    description: {
      es: "Correas planas NITTA de alto rendimiento para las industrias gráfica, del papel y textil.",
      en: "High-performance NITTA flat belts for the printing, paper and textile industries.",
    },
    color: "cyan",
    image: "/images/productos/correas-planas-header.jpg",
    slug: "correas-planas",
  },
  {
    name: {
      es: "Correas de Transmisión de Potencia",
      en: "Power Transmission Belts",
    },
    description: {
      es: "Correas de transmisión de potencia Bando para todo tipo de industrias y aplicaciones.",
      en: "Bando power transmission belts for all kinds of industries and applications.",
    },
    color: "yellow",
    image: "/images/productos/transmision-03.jpg",
    slug: "correas-transmision",
  },
  {
    name: {
      es: "Correas y Cordones Termosoldables",
      en: "Weldable Belts and Round Cords",
    },
    description: {
      es: "Correas y cordones termosoldables MAFDEL: unión rápida in situ y reparación inmediata.",
      en: "MAFDEL weldable belts and round cords: fast on-site joining and immediate repair.",
    },
    color: "orange",
    image: "/images/productos/termosoldables-header.png",
    slug: "correas-termosoldables",
  },
  {
    name: {
      es: "Correas de Transporte de Posicionamiento Lineal",
      en: "Linear Positioning Timing Belts",
    },
    description: {
      es: "Correas dentadas GATES TPU para transmisión de potencia, transporte sincronizado y posicionamiento lineal.",
      en: "GATES TPU timing belts for power transmission, synchronized conveying and linear positioning.",
    },
    color: "green",
    image: "/images/productos/transmision-header.jpg",
    slug: "correas-posicionamiento",
  },
  {
    name: {
      es: "Sistemas de Grampas",
      en: "Belt Fastener Systems",
    },
    description: {
      es: "Grampas plásticas y metálicas, inoxidables y galvanizadas: alternativa mecánica al empalme en caliente.",
      en: "Plastic and metal fasteners, stainless and galvanized: a mechanical alternative to hot splicing.",
    },
    color: "teal",
    image: "/images/productos/grampas-header.jpg",
    slug: "grampas",
  },
  {
    name: {
      es: "Elementos de Protección Personal",
      en: "Personal Protective Equipment",
    },
    description: {
      es: "Guantes de seguridad y ropa de protección Ansell. Protección química, contra cortes, abrasión y partículas.",
      en: "Ansell safety gloves and protective clothing. Protection against chemicals, cuts, abrasion and particles.",
    },
    color: "red",
    image: "/images/productos/epp-header.jpg",
    slug: "proteccion-personal",
  },
];

// Paleta de dos colores: todas las tarjetas usan el mismo anillo celeste.
const ringMap: Record<string, string> = {
  blue:   "ring-blue-100",
  indigo: "ring-blue-100",
  violet: "ring-blue-100",
  cyan:   "ring-blue-100",
  teal:   "ring-blue-100",
  green:  "ring-blue-100",
  yellow: "ring-blue-100",
  orange: "ring-blue-100",
  red:    "ring-blue-100",
};

const copy = {
  es: {
    eyebrow: "Nuestros Productos",
    title: "Todo lo que su línea necesita",
    subtitle:
      "Más de 8 líneas de productos para cubrir cualquier necesidad industrial, con stock permanente y entrega express.",
    cardCta: "Ver modelos y catálogos →",
    bottomCta: "Consultar disponibilidad →",
  },
  en: {
    eyebrow: "Our Products",
    title: "Everything your line needs",
    subtitle:
      "More than 8 product lines to cover any industrial need, with permanent stock and express delivery.",
    cardCta: "View models and catalogs →",
    bottomCta: "Check availability →",
  },
} as const;

export default function Products({ lang = "es" }: { lang?: Lang }) {
  const t = copy[lang];
  const WHATSAPP = whatsappHref(lang);

  return (
    // scroll-mt compensa la barra fija al entrar por #productos
    <section id="productos" className="scroll-mt-20 py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header — max-w-4xl para que la bajada entre en una sola línea */}
        <div className="mx-auto max-w-4xl text-center mb-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 mb-2">
            {t.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {t.title}
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            {t.subtitle}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {products.map((p) => (
            <Link
              key={p.slug}
              href={productHref(lang, p.slug)}
              className={`group relative flex flex-col rounded-2xl bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ring-1 ${ringMap[p.color]}`}
            >
              {/* Foto con el CTA encima */}
              <div className="relative h-28 overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.name[lang]}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <span className="absolute bottom-2 left-3 right-3 text-xs font-semibold text-white group-hover:underline">
                  {t.cardCta}
                </span>
              </div>

              <div className="flex flex-col gap-1 p-3">
                <h3 className="text-sm font-bold text-slate-900 leading-snug">
                  {p.name[lang]}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                  {p.description[lang]}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA bottom */}
        <div className="mt-5 text-center">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-orange-500 hover:bg-orange-400 px-8 py-3.5 text-base font-semibold text-white transition-all shadow-lg shadow-orange-500/25 hover:shadow-orange-400/35 hover:-translate-y-0.5"
          >
            {t.bottomCta}
          </a>
        </div>
      </div>
    </section>
  );
}
