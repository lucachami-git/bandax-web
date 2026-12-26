import Image from "next/image";
import { MapPin, Star, Award, Globe } from "lucide-react";
import type { Lang } from "@/i18n";

const capacidades = [
  { src: "/images/quienes-somos/alimentos.png",   label: { es: "Procesamiento de alimentos", en: "Food processing" } },
  { src: "/images/quienes-somos/transporte.png",  label: { es: "Transporte de productos", en: "Product conveying" } },
  { src: "/images/quienes-somos/paquetes.png",    label: { es: "Manipulación de paquetes", en: "Package handling" } },
  { src: "/images/quienes-somos/transmision.png", label: { es: "Transmisión de potencia", en: "Power transmission" } },
];

const badges = [
  { icon: Award, text: { es: "Más de 30 años de trayectoria", en: "Over 30 years in business" } },
  { icon: Globe, text: { es: "Cobertura nacional", en: "Nationwide coverage" } },
  { icon: Star, text: { es: "Marcas líderes mundiales", en: "World-leading brands" } },
  { icon: MapPin, text: { es: "Buenos Aires + envíos", en: "Buenos Aires + shipping" } },
];

const copy = {
  es: {
    since: "Desde 1993",
    quote: "\"Trabajamos día a día para que su planta nunca se detenga.\"",
    author: "— Equipo Bandax Argentina",
    eyebrow: "Quiénes somos",
    titleA: "Más de 30 años construyendo",
    titleB: "confianza industrial",
    p1: "Bandax Argentina es una empresa especializada en el suministro de bandas industriales y correas de transmisión. Fundada en la década de los 90, hemos crecido junto a la industria argentina proveyendo productos de alta calidad con el respaldo de marcas internacionales líderes.",
    p2: "Contamos con personal técnico especializado que asesora desde la selección hasta la instalación, garantizando la solución correcta para cada aplicación.",
  },
  en: {
    since: "Since 1993",
    quote: "\"We work every day so your plant never stops.\"",
    author: "— The Bandax Argentina team",
    eyebrow: "Who we are",
    titleA: "Over 30 years building",
    titleB: "industrial trust",
    p1: "Bandax Argentina is a company specialized in supplying industrial belts and power transmission belts. Founded in the 1990s, we've grown alongside Argentine industry by providing high-quality products backed by leading international brands.",
    p2: "We have specialized technical staff who advise from selection through installation, ensuring the right solution for every application.",
  },
} as const;

export default function AboutUs({ lang = "es" }: { lang?: Lang }) {
  const t = copy[lang];
  return (
    <section id="nosotros" className="bg-slate-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left visual */}
          <div className="relative order-2 lg:order-1">
            <div className="rounded-3xl overflow-hidden bg-blue-700 p-10 relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/30 rounded-full blur-3xl pointer-events-none" />
              <p className="relative text-sm font-semibold uppercase tracking-widest text-blue-200 mb-4">
                {t.since}
              </p>
              <blockquote className="relative text-2xl sm:text-3xl font-bold text-white leading-snug">
                {t.quote}
              </blockquote>
              <p className="relative mt-4 text-blue-200">
                {t.author}
              </p>

              <div className="relative mt-8 grid grid-cols-2 gap-3">
                {badges.map((b) => {
                  const Icon = b.icon;
                  return (
                    <div
                      key={b.text.en}
                      className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3"
                    >
                      <Icon size={16} className="text-blue-200 shrink-0" />
                      <span className="text-sm text-white/90">{b.text[lang]}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right text */}
          <div className="order-1 lg:order-2">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 mb-3">
              {t.eyebrow}
            </p>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              {t.titleA}{" "}
              <span className="text-blue-600">{t.titleB}</span>
            </h2>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              {t.p1}
            </p>
            <p className="mt-4 text-lg text-slate-600 leading-relaxed">
              {t.p2}
            </p>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {capacidades.map((c) => (
                <div key={c.label.en} className="flex flex-col items-center text-center gap-3">
                  <Image
                    src={c.src}
                    alt=""
                    width={96}
                    height={96}
                    className="h-20 w-20 object-contain"
                  />
                  <span className="text-sm font-semibold text-blue-600 leading-snug">
                    {c.label[lang]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
