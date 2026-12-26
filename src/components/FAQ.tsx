"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Lang } from "@/i18n";

const faqs = [
  {
    q: { es: "¿Cuánto tiempo tardan en entregar un pedido?", en: "How long does delivery take?" },
    a: {
      es: "Los productos en stock se despachan en 24 a 48 horas. Para productos especiales o a medida, el plazo depende de la especificación. En emergencias de planta hacemos todo lo posible para acelerar la entrega.",
      en: "In-stock products ship within 24 to 48 hours. For special or custom products, the timeframe depends on the specification. For plant emergencies, we do everything we can to speed up delivery.",
    },
  },
  {
    q: { es: "¿Fabrican bandas a medida o solo venden estándar?", en: "Do you make custom belts or only sell standard ones?" },
    a: {
      es: "Trabajamos tanto con productos estándar como con soluciones a medida. Podemos cortar, empalmar y adaptar bandas según las dimensiones específicas de su equipo.",
      en: "We work with both standard products and custom solutions. We can cut, splice and adapt belts to the specific dimensions of your equipment.",
    },
  },
  {
    q: { es: "¿Con qué marcas trabajan?", en: "Which brands do you work with?" },
    a: {
      es: "Trabajamos con marcas líderes internacionales como Yongli, Gates, Habasit, Intralox y otras. Le recomendamos la que mejor se adapte a su aplicación y presupuesto.",
      en: "We work with leading international brands such as Yongli, Gates, Habasit, Intralox and others. We'll recommend the one that best fits your application and budget.",
    },
  },
  {
    q: { es: "¿Ofrecen soporte técnico en planta?", en: "Do you offer on-site technical support?" },
    a: {
      es: "Sí. Contamos con personal técnico que puede desplazarse a su planta para relevar medidas, asesorar en la instalación o diagnosticar problemas en su sistema de transporte.",
      en: "Yes. We have technical staff who can travel to your plant to take measurements, advise on installation or diagnose problems in your conveying system.",
    },
  },
  {
    q: { es: "¿Cómo solicito un presupuesto?", en: "How do I request a quote?" },
    a: {
      es: "Puede consultarnos por WhatsApp (la forma más rápida), completar el formulario de contacto en esta página, o escribirnos por email. Le respondemos en el día.",
      en: "You can reach us on WhatsApp (the fastest way), fill out the contact form on this page, or email us. We reply the same day.",
    },
  },
  {
    q: { es: "¿Hacen envíos al interior del país?", en: "Do you ship across the country?" },
    a: {
      es: "Sí. Tenemos base en Buenos Aires y trabajamos con transportistas express para entregas en todo el territorio nacional.",
      en: "Yes. We're based in Buenos Aires and work with express carriers for deliveries throughout the country.",
    },
  },
  {
    q: { es: "¿Tienen mínimo de compra?", en: "Is there a minimum order?" },
    a: {
      es: "No tenemos mínimo de compra. Atendemos tanto a grandes industrias como a talleres y clientes individuales con el mismo nivel de atención.",
      en: "There's no minimum order. We serve large industries as well as workshops and individual customers with the same level of attention.",
    },
  },
];

const copy = {
  es: {
    eyebrow: "Preguntas frecuentes",
    title: "¿Tiene dudas?",
    subtitle:
      "Respondemos las preguntas más comunes. Si no encuentra lo que busca, escríbanos por WhatsApp.",
  },
  en: {
    eyebrow: "Frequently asked questions",
    title: "Have questions?",
    subtitle:
      "We answer the most common questions. If you can't find what you're looking for, message us on WhatsApp.",
  },
} as const;

export default function FAQ({ lang = "es" }: { lang?: Lang }) {
  const t = copy[lang];
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-slate-50 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 mb-3">
            {t.eyebrow}
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            {t.title}
          </h2>
          <p className="mt-4 text-lg text-slate-500">
            {t.subtitle}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((item, i) => (
            <div
              key={i}
              className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-semibold text-slate-900">{item.q[lang]}</span>
                <ChevronDown
                  size={20}
                  className={`shrink-0 text-slate-400 transition-transform duration-200 ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                  {item.a[lang]}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
