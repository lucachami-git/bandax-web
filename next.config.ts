import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Redirecciones 301 desde las URLs del sitio anterior (www.bandax.com/nuevo/...)
  // hacia las nuevas, para conservar el posicionamiento (link equity) al migrar
  // el dominio. En Vercel/vercel.app estas rutas no existen, así que no molestan;
  // cobran efecto cuando el dominio bandax.com apunte a este sitio.
  async redirects() {
    return [
      // Home anterior (y la ruta duplicada /nuevo/nuevo/ que arrastra el sitio viejo)
      { source: "/nuevo", destination: "/", permanent: true },
      { source: "/nuevo/nuevo", destination: "/", permanent: true },
      // Páginas de producto anteriores -> nuevas
      { source: "/nuevo/bandastransportadorasydeproceso", destination: "/productos/bandas-transportadoras", permanent: true },
      { source: "/nuevo/bandasmodularesplasticas1", destination: "/productos/bandas-modulares", permanent: true },
      { source: "/nuevo/bandas-de-poliuretano-de-traccion-positiva", destination: "/productos/bandas-poliuretano", permanent: true },
      { source: "/nuevo/correas-planas-de-transmision", destination: "/productos/correas-planas", permanent: true },
      { source: "/nuevo/correasdetransmisiondepotencia", destination: "/productos/correas-transmision", permanent: true },
      { source: "/nuevo/correastrapezoidales", destination: "/productos/correas-termosoldables", permanent: true },
      { source: "/nuevo/bandas-de-transporte-posisionamiento-lineal", destination: "/productos/correas-posicionamiento", permanent: true },
      { source: "/nuevo/sistema-de-grampas", destination: "/productos/grampas", permanent: true },
    ];
  },
};

export default nextConfig;
