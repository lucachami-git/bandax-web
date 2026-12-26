import { notFound } from "next/navigation";
import { productosEn, getProductoEn } from "@/data/productos.en";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import ProductDetail from "@/components/ProductDetail";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return productosEn.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductoEn(slug);
  if (!product) return {};
  const url = `${SITE_URL}/en/productos/${product.slug}`;
  const image = `${SITE_URL}${product.heroImage}`;
  return {
    // El layout agrega " | Bandax Argentina" vía template
    title: product.name,
    description: product.shortDescription,
    alternates: {
      canonical: `/en/productos/${product.slug}`,
      languages: {
        "es-AR": `/productos/${product.slug}`,
        en: `/en/productos/${product.slug}`,
      },
    },
    openGraph: {
      title: `${product.name} | ${SITE_NAME}`,
      description: product.shortDescription,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: [{ url: image, alt: product.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | ${SITE_NAME}`,
      description: product.shortDescription,
      images: [image],
    },
  };
}

export default async function ProductoPageEn({ params }: Props) {
  const { slug } = await params;
  const product = getProductoEn(slug);

  if (!product) notFound();

  const productUrl = `${SITE_URL}/en/productos/${product.slug}`;
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    image: `${SITE_URL}${product.heroImage}`,
    url: productUrl,
    category: "Industrial belts and conveyors",
    ...(product.brand ? { brand: { "@type": "Brand", name: product.brand } } : {}),
    offers: {
      "@type": "AggregateOffer",
      availability: "https://schema.org/InStock",
      priceCurrency: "ARS",
      seller: { "@type": "Organization", name: SITE_NAME, "@id": `${SITE_URL}/#organization` },
    },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
      { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/en#productos` },
      { "@type": "ListItem", position: 3, name: product.name, item: productUrl },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProductDetail product={product} lang="en" />
    </>
  );
}
