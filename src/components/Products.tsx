import Image from "next/image";
import Link from "next/link";

interface Product {
  name: string;
  description: string;
  color: string;
  image: string;
  slug: string;
}

const products: Product[] = [
  {
    name: "Bandas Transportadoras y de Proceso",
    description:
      "Con revestimientos de PVC, PU, poliolefina y silicona, listas para entrega inmediata en todo el país.",
    color: "blue",
    image: "/images/productos/transportadoras-header.jpg",
    slug: "bandas-transportadoras",
  },
  {
    name: "Bandas Plásticas Modulares",
    description:
      "Sistema modular de fácil reemplazo por tramo. Ideal para líneas de producción con curvas y elevaciones.",
    color: "indigo",
    image: "/images/hero/hero-2.jpg",
    slug: "bandas-modulares",
  },
  {
    name: "Bandas de Poliuretano de Tracción Positiva",
    description:
      "Bandas de poliuretano PosiClean de última generación para el transporte y procesos de alimentos.",
    color: "violet",
    image: "/images/productos/poliuretano-header.jpg",
    slug: "bandas-poliuretano",
  },
  {
    name: "Correas Planas de Transmisión",
    description:
      "Correas planas NITTA de alto rendimiento para las industrias gráfica, del papel y textil.",
    color: "cyan",
    image: "/images/productos/correas-planas-header.jpg",
    slug: "correas-planas",
  },
  {
    name: "Correas de Transmisión de Potencia",
    description:
      "Correas de transmisión de potencia Bando para todo tipo de industrias y aplicaciones.",
    color: "yellow",
    image: "/images/productos/transmision-03.jpg",
    slug: "correas-transmision",
  },
  {
    name: "Correas y Cordones Termosoldables",
    description:
      "Correas y cordones termosoldables MAFDEL: unión rápida in situ y reparación inmediata.",
    color: "orange",
    image: "/images/productos/termosoldables-header.png",
    slug: "correas-termosoldables",
  },
  {
    name: "Correas de Transporte de Posicionamiento Lineal",
    description:
      "Correas dentadas GATES TPU para transmisión de potencia, transporte sincronizado y posicionamiento lineal.",
    color: "green",
    image: "/images/productos/transmision-header.jpg",
    slug: "correas-posicionamiento",
  },
  {
    name: "Sistemas de Grampas",
    description:
      "Grampas plásticas y metálicas, inoxidables y galvanizadas: alternativa mecánica al empalme en caliente.",
    color: "teal",
    image: "/images/productos/grampas-header.jpg",
    slug: "grampas",
  },
  {
    name: "Elementos de Protección Personal",
    description:
      "Guantes de seguridad y ropa de protección Ansell. Protección química, contra cortes, abrasión y partículas.",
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

const WHATSAPP = "https://wa.me/5491159041115?text=Hola%2C%20quisiera%20consultar%20sobre%20sus%20productos.";

export default function Products() {
  return (
    // scroll-mt compensa la barra fija al entrar por #productos
    <section id="productos" className="scroll-mt-20 py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header — max-w-4xl para que la bajada entre en una sola línea */}
        <div className="mx-auto max-w-4xl text-center mb-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 mb-2">
            Nuestros Productos
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Todo lo que su línea necesita
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Más de 8 líneas de productos para cubrir cualquier necesidad industrial, con stock permanente y entrega express.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {products.map((p) => (
            <Link
              key={p.name}
              href={`/productos/${p.slug}`}
              className={`group relative flex flex-col rounded-2xl bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ring-1 ${ringMap[p.color]}`}
            >
              {/* Foto con el CTA encima */}
              <div className="relative h-28 overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <span className="absolute bottom-2 left-3 right-3 text-xs font-semibold text-white group-hover:underline">
                  Ver modelos y catálogos →
                </span>
              </div>

              <div className="flex flex-col gap-1 p-3">
                <h3 className="text-sm font-bold text-slate-900 leading-snug">
                  {p.name}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                  {p.description}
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
            Consultar disponibilidad →
          </a>
        </div>
      </div>
    </section>
  );
}
