import Image from "next/image";
import type { Lang } from "@/i18n";
import { homeHref, sectionHref, whatsappHref } from "@/i18n";

const navProducts = {
  es: [
    "Bandas Transportadoras", "Bandas Modulares", "Bandas de Poliuretano",
    "Correas Planas", "Correas de Transmisión", "Correas Termosoldables",
    "Posicionamiento Lineal", "Sistemas de Grampas",
  ],
  en: [
    "Conveyor Belts", "Modular Belts", "Polyurethane Belts",
    "Flat Belts", "Transmission Belts", "Weldable Belts",
    "Linear Positioning", "Fastener Systems",
  ],
} as const;

const navCompany = {
  es: [
    { label: "Nosotros", id: "nosotros" },
    { label: "Ventajas", id: "ventajas" },
    { label: "FAQ", id: "faq" },
    { label: "Contacto", id: "contacto" },
  ],
  en: [
    { label: "About", id: "nosotros" },
    { label: "Advantages", id: "ventajas" },
    { label: "FAQ", id: "faq" },
    { label: "Contact", id: "contacto" },
  ],
} as const;

const copy = {
  es: {
    tagline: "Soluciones industriales en bandas y correas de transmisión. Buenos Aires, Argentina.",
    products: "Productos",
    company: "Empresa",
    contact: "Contacto",
    delivery: "Entrega local inmediata · Envíos a todo el país",
    rights: "Todos los derechos reservados.",
    keywords: "Bandas transportadoras · Correas de transmisión · Soluciones industriales",
  },
  en: {
    tagline: "Industrial solutions in belts and power transmission belts. Buenos Aires, Argentina.",
    products: "Products",
    company: "Company",
    contact: "Contact",
    delivery: "Immediate local delivery · Nationwide shipping",
    rights: "All rights reserved.",
    keywords: "Conveyor belts · Power transmission belts · Industrial solutions",
  },
} as const;

export default function Footer({ lang = "es" }: { lang?: Lang }) {
  const t = copy[lang];
  const WHATSAPP = whatsappHref(lang);
  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href={homeHref(lang)} className="flex items-center mb-4">
              <Image
                src="/Bandax-Logo.png"
                alt="Bandax Argentina"
                width={130}
                height={44}
                className="h-9 w-auto object-contain"
              />
            </a>
            <p className="text-sm text-slate-500 leading-relaxed">
              {t.tagline}
            </p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-green-50 hover:bg-green-100 border border-green-200 px-4 py-2 text-sm font-semibold text-green-700 transition-colors"
            >
              WhatsApp →
            </a>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-800 mb-4">
              {t.products}
            </h4>
            <ul className="flex flex-col gap-2">
              {navProducts[lang].map((p) => (
                <li key={p}>
                  <a
                    href={sectionHref(lang, "productos")}
                    className="text-sm text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-800 mb-4">
              {t.company}
            </h4>
            <ul className="flex flex-col gap-2">
              {navCompany[lang].map((l) => (
                <li key={l.id}>
                  <a
                    href={sectionHref(lang, l.id)}
                    className="text-sm text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-800 mb-4">
              {t.contact}
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-slate-500">
              <li>bandax@bandax.com</li>
              <li>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Edison+2439,+Martinez,+Buenos+Aires,+Argentina"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-800 transition-colors"
                >
                  Edison 2439, Martínez, Buenos Aires
                </a>
              </li>
              <li className="pt-1">
                {t.delivery}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Bandax Argentina. {t.rights}
          </p>
          <p className="text-xs text-slate-400">
            {t.keywords}
          </p>
        </div>
      </div>
    </footer>
  );
}
