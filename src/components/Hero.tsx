"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle, ChevronLeft, ChevronRight } from "lucide-react";

const WHATSAPP =
  "https://wa.me/5491159041115?text=Hola%2C%20quisiera%20consultar%20sobre%20sus%20productos.";

const highlights = [
  "Stock permanente listo para entregar",
  "Asesoramiento técnico especializado",
  "Soluciones a medida para su industria",
];

const slides = [
  "/images/hero/hero-1.jpg",
  "/images/hero/hero-2.jpg",
  "/images/hero/hero-3.png",
  "/images/hero/paralax.jpg",
];

const INTERVAL = 5000;

export default function Hero() {
  const [index, setIndex] = useState(0);

  const go = useCallback(
    (dir: number) => setIndex((i) => (i + dir + slides.length) % slides.length),
    []
  );

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearInterval(t);
  }, [index]);

  return (
    <section id="inicio" className="bg-white">
      {/* Banner a pantalla: la foto llega hasta arriba y las burbujas del
          header flotan por encima (sin franja blanca al inicio). */}
      <div className="relative w-full overflow-hidden bg-slate-900 h-[440px] sm:h-[520px] lg:h-[600px]">
        {slides.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt="Soluciones industriales de bandas y correas Bandax"
            fill
            className={`object-cover transition-opacity duration-700 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            sizes="100vw"
            priority={i === 0}
            aria-hidden={i !== index}
          />
        ))}

        {/* Sin velo que cubra toda la foto: un degradado suave SOLO detrás del
            texto central (se desvanece hacia los bordes, la foto queda nítida)
            + una leve base abajo para las flechas y los puntitos. */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_62%_60%_at_50%_48%,rgba(15,23,42,0.52)_0%,rgba(15,23,42,0.28)_42%,transparent_72%)]" />
        <div className="absolute inset-x-0 bottom-0 h-28 pointer-events-none bg-gradient-to-t from-slate-900/45 to-transparent" />

        {/* Texto centrado */}
        <div className="relative h-full mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/15 px-4 py-1.5 text-sm font-medium text-orange-100 mb-6 backdrop-blur-sm [text-shadow:0_1px_6px_rgba(0,0,0,0.5)]">
            <span className="h-2 w-2 rounded-full bg-orange-400 animate-pulse" />
            Más de 30 años de experiencia industrial
          </div>

          {/* Logo centrado (wordmark Bandax) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/bandax-wordmark.svg"
            alt="Bandax"
            className="w-[280px] sm:w-[360px] lg:w-[430px] h-auto [filter:brightness(0)_invert(1)_drop-shadow(0_3px_16px_rgba(0,0,0,0.55))]"
          />

          {/* Tagline en una sola línea, debajo del logo */}
          <h1 className="mt-5 whitespace-nowrap text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.75)]">
            Bandas y correas{" "}
            <span className="text-orange-400">para la industria</span>
          </h1>

          <ul className="mt-7 hidden sm:flex flex-nowrap justify-center gap-x-6 whitespace-nowrap">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-white text-sm [text-shadow:0_1px_8px_rgba(0,0,0,0.75)]">
                <CheckCircle size={16} className="text-orange-400 shrink-0 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#productos"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 px-7 py-3.5 text-base font-semibold text-white transition-all shadow-lg shadow-blue-900/40 hover:-translate-y-0.5"
            >
              Ver productos
              <ArrowRight size={18} />
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 hover:bg-white/10 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all hover:-translate-y-0.5"
            >
              Pedir presupuesto
            </a>
          </div>
        </div>

        {/* Flechas */}
        <button
          onClick={() => go(-1)}
          aria-label="Imagen anterior"
          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 grid place-items-center h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white backdrop-blur-sm transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={() => go(1)}
          aria-label="Imagen siguiente"
          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 grid place-items-center h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white backdrop-blur-sm transition-colors"
        >
          <ChevronRight size={20} />
        </button>

        {/* Puntitos */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2.5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Ir a la imagen ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-7 bg-orange-400" : "w-2 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
