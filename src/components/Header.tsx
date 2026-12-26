"use client";

import { useState } from "react";
import { Menu, X, Phone, Mail, MapPin, Clock, ChevronDown, Home, Globe } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Lang } from "@/i18n";
import { homeHref, sectionHref, productHref, whatsappHref } from "@/i18n";

// ── Datos reales (mismos que Contacto / Footer) ──
const WHATSAPP_NUM = "+54 9 11 5904-1115";
const TEL = "011 4717-5151";
const TEL_HREF = "tel:+541147175151";
const EMAIL = "bandax@bandax.com";
const DIRECCION = "Edison 2439, Martínez, Buenos Aires";
const MAPS =
  "https://www.google.com/maps/search/?api=1&query=Edison+2439,+Martinez,+Buenos+Aires,+Argentina";

const productLinks = [
  { slug: "bandas-transportadoras", label: { es: "Bandas Transportadoras y de Proceso", en: "Conveyor and Process Belts" } },
  { slug: "bandas-modulares",       label: { es: "Bandas Plásticas Modulares", en: "Modular Plastic Belts" } },
  { slug: "bandas-poliuretano",     label: { es: "Bandas de Poliuretano de Tracción Positiva", en: "Positive-Drive Polyurethane Belts" } },
  { slug: "correas-planas",         label: { es: "Correas Planas de Transmisión", en: "Flat Power Transmission Belts" } },
  { slug: "correas-transmision",    label: { es: "Correas de Transmisión de Potencia", en: "Power Transmission Belts" } },
  { slug: "correas-termosoldables", label: { es: "Correas y Cordones Termosoldables", en: "Weldable Belts and Round Cords" } },
  { slug: "correas-posicionamiento",label: { es: "Correas de Transporte de Posicionamiento Lineal", en: "Linear Positioning Timing Belts" } },
  { slug: "grampas",                label: { es: "Sistemas de Grampas", en: "Belt Fastener Systems" } },
  { slug: "proteccion-personal",    label: { es: "Elementos de Protección Personal", en: "Personal Protective Equipment" } },
];

const navLinks = [
  { id: "ventajas", label: { es: "Ventajas", en: "Advantages" } },
  { id: "nosotros", label: { es: "Nosotros", en: "About" } },
  { id: "faq",      label: { es: "Preguntas", en: "FAQ" } },
  { id: "contacto", label: { es: "Contacto", en: "Contact" } },
];

const copy = {
  es: { products: "Productos", home: "Inicio", menu: "Menú", horario: "Lunes a Viernes de 8.30 a 17.30 hs" },
  en: { products: "Products", home: "Home", menu: "Menu", horario: "Monday to Friday, 8:30 to 17:30" },
} as const;

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.886 9.885M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.892c0 2.096.549 4.142 1.595 5.945L0 24l6.335-1.652a12.062 12.062 0 005.71 1.447h.006c6.585 0 11.946-5.335 11.949-11.893a11.82 11.82 0 00-3.48-8.413z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

// Selector de idioma ES / EN. El actual queda resaltado; el otro linkea a la
// página equivalente (home ↔ /en, /productos/x ↔ /en/productos/x).
function LangSwitch({ lang }: { lang: Lang }) {
  const pathname = usePathname() || "/";
  const isEn = pathname === "/en" || pathname.startsWith("/en/");
  const toEn = isEn ? pathname : pathname === "/" ? "/en" : `/en${pathname}`;
  const toEs = isEn ? pathname.slice(3) || "/" : pathname;

  const base = "px-1.5 transition-colors";
  const active = "text-blue-700 font-bold";
  const idle = "text-slate-400 hover:text-slate-700 font-semibold";
  return (
    <div className="flex items-center gap-1 text-sm">
      <Globe size={15} className="text-slate-400 mr-0.5" aria-hidden="true" />
      <Link href={toEs} aria-label="Español" className={`${base} ${lang === "es" ? active : idle}`}>ES</Link>
      <span className="text-slate-300">/</span>
      <Link href={toEn} aria-label="English" className={`${base} ${lang === "en" ? active : idle}`}>EN</Link>
    </div>
  );
}

export default function Header({ lang = "es" }: { lang?: Lang }) {
  const t = copy[lang];
  const WHATSAPP = whatsappHref(lang);
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  const closeMenu = () => { setOpen(false); setProductsOpen(false); };

  return (
    <header className="fixed inset-x-0 top-0 z-50">

      {/* ── Barra superior: solo la info real, grafito con glass vibe ── */}
      <div className="hidden lg:block bg-[#2b2f36]/80 backdrop-blur-xl border-b border-white/10 text-white/90">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-10 items-center justify-center gap-5 text-[13px]">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <WhatsAppIcon className="h-3.5 w-3.5 text-green-400" />
              <span>{WHATSAPP_NUM}</span>
            </a>
            <span className="h-4 w-px bg-white/15" />
            <a href={TEL_HREF} className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone size={14} className="text-blue-300" />
              <span>{TEL}</span>
            </a>
            <span className="h-4 w-px bg-white/15" />
            <a href={`mailto:${EMAIL}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail size={14} className="text-blue-300" />
              <span>{EMAIL}</span>
            </a>
            <span className="h-4 w-px bg-white/15" />
            <a href={MAPS} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <MapPin size={14} className="text-blue-300" />
              <span>{DIRECCION}</span>
            </a>
            <span className="h-4 w-px bg-white/15" />
            <span className="flex items-center gap-1.5 text-white/70">
              <Clock size={14} className="text-blue-300" />
              <span>{t.horario}</span>
            </span>
          </div>
        </div>
      </div>

      {/* ── Barra de navegación: blanca con glass vibe ── */}
      <div className="bg-white/80 backdrop-blur-xl border-b border-black/5 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center">

            {/* Botón de inicio (desktop) */}
            <Link
              href={homeHref(lang)}
              aria-label={t.home}
              title={t.home}
              className="hidden lg:flex items-center justify-center rounded-lg p-2 text-slate-600 hover:text-blue-700 hover:bg-slate-100 transition-colors"
            >
              <Home size={20} />
            </Link>

            {/* Nav desktop (barra, no burbujas) */}
            <nav className="hidden lg:flex items-center gap-8 mx-auto">

              {/* Productos con dropdown */}
              <div className="group relative h-14 flex items-center">
                <button className="flex items-center gap-1 text-lg font-extrabold text-slate-800 hover:text-blue-700 transition-colors">
                  {t.products}
                  <ChevronDown size={15} className="transition-transform duration-200 group-hover:rotate-180" />
                </button>

                <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 absolute top-full left-1/2 -translate-x-1/2 pt-2 w-72 z-50 transition-all duration-200">
                  <div className="rounded-2xl bg-white/95 backdrop-blur-xl shadow-xl border border-slate-100 py-2 overflow-hidden">
                    {productLinks.map((p) => (
                      <Link
                        key={p.slug}
                        href={productHref(lang, p.slug)}
                        className="block px-5 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                      >
                        {p.label[lang]}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {navLinks.map((l) => {
                const emphasized = l.id === "contacto";
                return (
                  <a
                    key={l.id}
                    href={sectionHref(lang, l.id)}
                    className={`whitespace-nowrap transition-colors hover:text-blue-700 ${
                      emphasized
                        ? "text-lg font-extrabold text-slate-800"
                        : "text-base font-medium text-slate-600"
                    }`}
                  >
                    {l.label[lang]}
                  </a>
                );
              })}
            </nav>

            {/* Selector de idioma (desktop) */}
            <div className="hidden lg:flex items-center">
              <LangSwitch lang={lang} />
            </div>

            {/* Botón de inicio (mobile) */}
            <Link
              href={homeHref(lang)}
              aria-label={t.home}
              className="lg:hidden rounded-lg p-2 text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <Home size={22} />
            </Link>

            {/* Idioma + toggle (mobile) */}
            <div className="lg:hidden ml-auto flex items-center gap-1">
              <LangSwitch lang={lang} />
              <button
                className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 transition-colors"
                onClick={() => setOpen(!open)}
                aria-label={t.menu}
              >
                {open ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Menú mobile ── */}
      {open && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-slate-100 px-4 pb-6 pt-3 shadow-lg">

          {/* Productos accordion */}
          <button
            className="w-full flex items-center justify-between rounded-lg px-4 py-3 text-base font-extrabold text-slate-800 hover:bg-slate-50 transition-colors"
            onClick={() => setProductsOpen(!productsOpen)}
          >
            {t.products}
            <ChevronDown
              size={18}
              className={`text-slate-400 transition-transform duration-200 ${productsOpen ? "rotate-180" : ""}`}
            />
          </button>
          {productsOpen && (
            <div className="ml-4 mb-1 flex flex-col">
              {productLinks.map((p) => (
                <Link
                  key={p.slug}
                  href={productHref(lang, p.slug)}
                  onClick={closeMenu}
                  className="block rounded-lg px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-blue-700 transition-colors"
                >
                  {p.label[lang]}
                </Link>
              ))}
            </div>
          )}

          {/* Resto del nav */}
          <nav className="flex flex-col">
            {navLinks.map((l) => {
              const emphasized = l.id === "contacto";
              return (
                <a
                  key={l.id}
                  href={sectionHref(lang, l.id)}
                  onClick={closeMenu}
                  className={`rounded-lg px-4 py-3 text-base transition-colors hover:bg-slate-50 hover:text-blue-700 ${
                    emphasized ? "font-extrabold text-slate-800" : "font-medium text-slate-700"
                  }`}
                >
                  {l.label[lang]}
                </a>
              );
            })}
          </nav>

          {/* Info de contacto (la misma barra superior, apilada) */}
          <div className="mt-4 border-t border-slate-100 pt-4 flex flex-col gap-3 px-4 text-sm">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-slate-600 hover:text-slate-900 transition-colors">
              <WhatsAppIcon className="h-4 w-4 text-green-500 shrink-0" />
              {WHATSAPP_NUM}
            </a>
            <a href={TEL_HREF} className="flex items-center gap-2.5 text-slate-600 hover:text-slate-900 transition-colors">
              <Phone size={16} className="text-blue-600 shrink-0" />
              {TEL}
            </a>
            <a href={`mailto:${EMAIL}`} className="flex items-center gap-2.5 text-slate-600 hover:text-slate-900 transition-colors">
              <Mail size={16} className="text-blue-600 shrink-0" />
              {EMAIL}
            </a>
            <a href={MAPS} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-slate-600 hover:text-slate-900 transition-colors">
              <MapPin size={16} className="text-blue-600 shrink-0" />
              {DIRECCION}
            </a>
            <span className="flex items-center gap-2.5 text-slate-500">
              <Clock size={16} className="text-slate-400 shrink-0" />
              {t.horario}
            </span>
            <div className="flex items-center gap-4 pt-1">
              <a href="https://www.facebook.com/Bandax.SA" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-slate-400 hover:text-slate-600 transition-colors">
                <FacebookIcon />
              </a>
              <a href="https://www.instagram.com/bandax.sa/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-slate-400 hover:text-slate-600 transition-colors">
                <InstagramIcon />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
