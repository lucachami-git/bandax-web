// ── Internacionalización (ES / EN) ──
// Infraestructura mínima y compartida para servir el sitio en dos idiomas.
// El español vive en "/" y el inglés en "/en". Cada componente recibe `lang`
// y elige sus textos de un diccionario co-ubicado.

export type Lang = "es" | "en";

/** Home de cada idioma. */
export const homeHref = (lang: Lang): string => (lang === "en" ? "/en" : "/");

/** Link a una sección de la home (#productos, #ventajas, …) respetando el idioma. */
export const sectionHref = (lang: Lang, id: string): string =>
  `${homeHref(lang)}#${id}`;

/**
 * Link a una página de producto.
 * Etapa 1: el detalle de producto existe solo en español, así que por ahora
 * ambos idiomas apuntan a /productos/<slug>. (La versión /en/productos llegará
 * en una próxima tanda.)
 */
export const productHref = (_lang: Lang, slug: string): string =>
  `/productos/${slug}`;

/** URL de WhatsApp con el mensaje pre-cargado en el idioma correspondiente. */
export const whatsappHref = (lang: Lang): string => {
  const msg =
    lang === "en"
      ? "Hi, I'd like to ask about your products."
      : "Hola, quisiera consultar sobre sus productos.";
  return `https://wa.me/5491159041115?text=${encodeURIComponent(msg)}`;
};
