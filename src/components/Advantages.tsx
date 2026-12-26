import { Ruler, Clock, Package, Headphones } from "lucide-react";
import type { Lang } from "@/i18n";

const advantages = [
  {
    icon: Ruler,
    title: { es: "Soluciones a medida", en: "Custom solutions" },
    description: {
      es: "Cada industria tiene sus propias necesidades. Nuestro equipo técnico diseña soluciones específicas para su proceso productivo, sin soluciones genéricas.",
      en: "Every industry has its own needs. Our technical team designs specific solutions for your production process — no generic fixes.",
    },
  },
  {
    icon: Clock,
    title: { es: "Servicio técnico express", en: "Express technical service" },
    description: {
      es: "Entendemos que cada hora de parada tiene un costo. Respondemos emergencias de planta con rapidez y personal capacitado en el campo.",
      en: "We know every hour of downtime has a cost. We respond to plant emergencies quickly, with trained staff in the field.",
    },
  },
  {
    icon: Package,
    title: { es: "Stock permanente", en: "Permanent stock" },
    description: {
      es: "Mantenemos inventario constante de los productos más demandados. No hay demoras por falta de material: retiro inmediato o envío express.",
      en: "We keep constant inventory of the most in-demand products. No delays for lack of material: immediate pickup or express shipping.",
    },
  },
  {
    icon: Headphones,
    title: { es: "Asesoramiento incluido", en: "Advice included" },
    description: {
      es: "Más de 30 años de experiencia al servicio de su empresa. Le ayudamos a elegir el producto correcto antes de la compra, sin costo adicional.",
      en: "Over 30 years of experience at your company's service. We help you choose the right product before you buy, at no extra cost.",
    },
  },
];

const copy = {
  es: {
    eyebrow: "¿Por qué Bandax?",
    titleA: "Más que un proveedor,",
    titleB: "un socio industrial",
    intro:
      "En Bandax combinamos décadas de experiencia con atención personalizada. Desde la consulta hasta la entrega, estamos con usted en cada paso del proceso.",
    stats: [
      { value: "30+", label: "Años en el mercado" },
      { value: "500+", label: "Clientes activos" },
      { value: "8", label: "Líneas de productos" },
    ],
  },
  en: {
    eyebrow: "Why Bandax?",
    titleA: "More than a supplier,",
    titleB: "an industrial partner",
    intro:
      "At Bandax we combine decades of experience with personalized attention. From the first inquiry to delivery, we're with you at every step.",
    stats: [
      { value: "30+", label: "Years in the market" },
      { value: "500+", label: "Active customers" },
      { value: "8", label: "Product lines" },
    ],
  },
} as const;

export default function Advantages({ lang = "es" }: { lang?: Lang }) {
  const t = copy[lang];
  return (
    <section id="ventajas" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left text */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 mb-3">
              {t.eyebrow}
            </p>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              {t.titleA}{" "}
              <span className="text-blue-600">
                {t.titleB}
              </span>
            </h2>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              {t.intro}
            </p>
            <div className="mt-10 grid grid-cols-3 gap-6">
              {t.stats.map((s) => (
                <div key={s.label}>
                  <p className="text-3xl font-black text-slate-900">{s.value}</p>
                  <p className="mt-1 text-sm text-slate-500">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {advantages.map((a) => {
              const Icon = a.icon;
              return (
                <div
                  key={a.title.en}
                  className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 hover:border-blue-300 hover:shadow-sm transition-all"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
                    <Icon size={22} className="text-blue-600" />
                  </div>
                  <h3 className="font-bold text-slate-900">{a.title[lang]}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {a.description[lang]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
