export interface ProductModel {
  name: string;
  description: string;
  applications?: string[];
  image?: string;
  url?: string;
}

export interface ProductCatalog {
  name: string;
  url: string;
  description?: string;
}

export interface ProductVideo {
  title: string;
  youtubeId: string;
}

export interface ProductoDetalle {
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  heroImage: string;
  brand?: string;
  brandDescription?: string;
  models: ProductModel[];
  catalogs: ProductCatalog[];
  videos: ProductVideo[];
  industries?: string[];
  novedades?: { title: string; description: string }[];
}

export const WHATSAPP_NUMBER = "5491159041115";

export const productos: ProductoDetalle[] = [
  {
    slug: "bandas-transportadoras",
    name: "Bandas Transportadoras y de Proceso",
    shortDescription: "Con revestimientos de PVC, PU, poliolefina y silicona, se adaptan a la más amplia variedad de industrias y están listas para entrega inmediata.",
    fullDescription: "Contamos con stock permanente de las bandas transportadoras y de proceso de alta calidad. Con revestimientos de PVC, PU, poliolefina y silicona, se adaptan a la más amplia variedad de industrias y están listas para su entrega inmediata en todos los puntos del país.",
    heroImage: "/images/productos/transportadoras-header.jpg",
    brand: "Yongli",
    brandDescription: "Fabricante de bandas transportadoras y de proceso con catálogo para múltiples industrias.",
    models: [
      {
        name: "Bandas de Transporte y Proceso",
        image: "/images/productos/lineas/transportadoras-transporte-proceso.png",
        description: "Las bandas de transporte y proceso son insumos fundamentales para el perfeccionamiento de la producción industrial. Son confeccionadas 100% libres de solventes y tienen una gran capacidad de personalización a través de diversos accesorios que desarrollamos especialmente, como guías trapezoidales y rectangulares, perfiles en PVC y PU o bordes de contención para el transporte de productos a granel.",
        applications: ["Alimentaria", "Panificadoras", "Aeropuertos", "Logística", "Neumático", "Automotriz", "Tabaco", "Textil", "Metalúrgica", "Vidrio", "Preformas", "Fabricantes de equipos"],
      },
      {
        name: "Bandas de PVC",
        image: "/images/productos/lineas/transportadoras-pvc-r.png",
        description: "Gracias a su resistencia a grasas animales y vegetales, aceites, productos químicos, agua, abrasión y temperaturas de hasta 110 grados, las cintas de PVC son ideales para el transporte de productos alimenticios envasados y sin envasar.",
        applications: ["Industria láctea", "Bebidas", "Agricultura", "Frutas y verduras", "Lavaderos industriales"],
      },
      {
        name: "Bandas de Poliuretano",
        image: "/images/productos/lineas/transportadoras-poliuretano-r.png",
        description: "Nuestra línea de bandas de poliuretano se destaca en todo tipo de industrias y se ajusta a las necesidades de nuestros clientes más exigentes. Giros en filo de cuchilla, estabilidad lateral, cobertura antibacterial y tejidos frayless son solo algunas de las soluciones que este producto puede ofrecer.",
        applications: ["Logística y distribución", "Neumático", "Automotriz", "Mármol", "Máquinas de correr", "Cuero"],
      },
      {
        name: "Bandas de Silicona",
        image: "/images/productos/lineas/transportadoras-silicona.png",
        description: "Cintas con recubrimiento de silicona en 1 y 2 telas, especiales para el transporte de productos pegajosos gracias a sus propiedades antiadherentes. A su vez, son resistentes a grasas y aceites y cuentan con certificación sanitaria. Temperatura de -40 a +150 grados centígrados.",
        applications: ["Industria del dulce", "Caramelo", "Chicle", "Granola", "Cereal endulzado"],
      },
      {
        name: "Bandas Tejidas Sin Recubrimiento",
        image: "/images/productos/lineas/transportadoras-tejidas-r.png",
        description: "Cintas sin recubrimiento con doble impregnación de poliuretano. Indispensables en la industria de panificados industriales, industria del neumático, aptas para finales de línea, industria del cuero, hornos de termocontraíble y todo tipo de aplicaciones que requieran la acumulación como característica, tales como centros logísticos y de distribución.",
      },
      {
        name: "Bandas de Poliolefina",
        image: "/images/productos/lineas/transportadoras-poliolefina-r.png",
        description: "Cintas con recubrimiento de poliolefina, diseñadas especialmente para la industria del tabaco y alimenticia por ser atóxicas y cumplir con las regulaciones sobre pirólisis, FDA – EU, propias de la industria, como así también las normas sanitarias de la industria alimenticia. Disponibles en 1 y 2 telas.",
      },
      {
        name: "Perfiles Guías",
        image: "/images/productos/lineas/transportadoras-perfiles-guias.jpg",
        description: "Perfiles trapezoidales que contribuyen en el centrado y correcto funcionamiento de las bandas de transporte. Contamos con stock permanente de guías en PVC y Poliuretano sanitarios, tanto lisas como dentadas, en todas sus medidas estandarizadas. También realizamos desarrollos de guías especiales para aplicaciones específicas, ajustándonos a los requerimientos de cada cliente.",
      },
      {
        name: "Tacos de Arrastre",
        image: "/images/productos/lineas/transportadoras-tacos-arrastre.jpg",
        description: "Con maquinaria propia de última generación, Bandax Argentina coloca sus tacos de arrastre por alta frecuencia, sin uso de adhesivos. De este modo, los empujadores se fusionan y forman parte de la banda, mejorando así su resistencia y durabilidad. Contamos con stock permanente de tacos de PVC y Poliuretano sanitario, tanto rectos como inclinados.",
      },
      {
        name: "Bordes Laterales",
        image: "/images/productos/lineas/transportadoras-accesorios.jpg",
        description: "Los bordes ondulados de contención se utilizan mayormente para el transporte y elevación de productos a granel. Contamos con stock permanente de este insumo en Poliuretano blanco/azul sanitario en 30 y 50 mm de altura.",
      },
    ],
    catalogs: [
      { name: "YONGLI Marble Brochure 2025", url: "/catalogs/yongli/YONGLI-marble-brochure-2025.pdf" },
      { name: "YONGLI Top Cover Profiles 2025", url: "/catalogs/yongli/YONGLI-Top-Cover-Profiles-2025.pdf" },
      { name: "YONGLI Logistics 2025", url: "/catalogs/yongli/YONGLI-Logistics-2025.pdf" },
      { name: "YONGLI Gypsum 2025", url: "/catalogs/yongli/YONGLI-Gypsum-2025.pdf" },
      { name: "YONGLI Electronics 2025", url: "/catalogs/yongli/YONGLI-Electronics-2025.pdf" },
      { name: "YONGLI Airport EN 2025", url: "/catalogs/yongli/YONGLI-Airport-EN-2025.pdf" },
      { name: "YONGLI AGF", url: "/catalogs/yongli/YONGLI-AGF.pdf" },
      { name: "Wood EU 2025", url: "/catalogs/yongli/Wood-EU-2025.pdf" },
      { name: "Sport 2025", url: "/catalogs/yongli/Sport-2025.pdf" },
      { name: "Dockshelter 2025", url: "/catalogs/yongli/Dockshelter-2025.pdf" },
      { name: "Corporate 2025 EN", url: "/catalogs/yongli/Corporate-2025-EN.pdf" },
      { name: "Brochure Printing Blanket 2025", url: "/catalogs/yongli/Brochure-printing-blanket-2025.pdf" },
      { name: "Brochure Non Woven 2025", url: "/catalogs/yongli/Brochure-non-woven-2025.pdf" },
      { name: "Bakery 2025", url: "/catalogs/yongli/Bakery-2025.pdf" },
    ],
    videos: [
      { title: "Industria panadera", youtubeId: "i49iEFdUtzA" },
    ],
    industries: ["Alimentaria", "Panificadoras", "Logística", "Neumático", "Automotriz", "Tabaco", "Textil", "Metalúrgica", "Vidrio"],
  },
  {
    slug: "bandas-modulares",
    name: "Bandas Plásticas Modulares",
    shortDescription: "Sistema modular de fácil reemplazo por tramo. Ideal para líneas de producción con curvas y elevaciones.",
    fullDescription: "Nuestro portafolio cuenta con el catálogo completo de Scanbelt, uno de los fabricantes líderes a nivel mundial de bandas modulares plásticas, establecida en la década de 1980 en Hjørring, Dinamarca. Como representantes en la región, apoyados en su trayectoria y experiencia técnica, en Bandax buscamos una solución para cada etapa de tu proceso productivo. Ofrecemos el catálogo más extenso y flexible de bandas modulares plásticas del mercado, con soluciones para giros, tramos rectos, elevaciones y espirales de congelación, cubriendo las necesidades de la industria alimenticia, automotriz, de empaque y panificadoras.\n\nTodas nuestras bandas son \"easy to clean\", de fácil limpieza, entre las más higiénicas del mercado, aun en paso 12,5 mm donde la geometría final del módulo dificulta la sanitización. Disponibles en diferentes tonos —blanco, natural y azul— y materiales —polipropileno, polietileno y acetal— para adaptarse mejor a las necesidades puntuales de cada industria. Todo el catálogo está protegido por el Registro de Diseño de la Unión Europea, y certificación FDA, lo que garantiza un desarrollo de ingeniería propio y no replicado por fabricantes genéricos.",
    heroImage: "/images/productos/modulares-footer.png",
    brand: "ScanBelt",
    brandDescription: "Fabricante europeo especializado en bandas modulares plásticas para industria alimenticia y logística.",
    novedades: [
      {
        title: "Sistema Self-Lock",
        description: "Permite un desarme fácil y rápido para limpieza, ahorrando tiempo y prescindiendo de clips de anclaje, con una varilla de una sola pieza patentada por Scanbelt: mayor fuerza de tracción, y menos mantenimiento y desgaste en varillas y clips.",
      },
    ],
    models: [
      {
        name: "S.101 — Bandas Radiales",
        image: "/images/productos/lineas/modulares-s101.jpg",
        description: "Banda radial abierta de paso 25 con un factor de colapso muy bajo (1,5 veces el ancho de banda), que permite un espiral más compacto y ahorro de espacio en planta, manteniendo la posición de los productos en las curvas y en líneas rectas. Su área abierta del 57% habilita aplicaciones de enfriamiento y congelado donde se necesita buena circulación de aire alrededor del producto.",
        applications: ["Espirales", "Curvas", "Enfriado/Congelado"],
      },
      {
        name: "S.12 — Paso Mínimo para Transportes Ligeros y Transferencias",
        image: "/images/productos/lineas/modulares-s12.jpg",
        description: "Banda de paso muy pequeño que puede girar en punteras (nose bar) de 14 mm de diámetro, logrando transferencias entre bandas y equipos más compactas y reduciendo el «punto muerto» donde el producto no está soportado. Pensada específicamente para panificación, mariscos en enfriamiento/congelado y producción láctea, donde el producto es liviano, delicado y necesita transferencias muy suaves y precisas.",
        applications: ["Panificación", "Mariscos", "Láctea"],
      },
      {
        name: "S.50-808 — Paso 50 Flat Top Cerrada, Carga Media, Súper Higiénica",
        image: "/images/productos/lineas/modulares-s50-808-new.jpg",
        description: "Banda flat top cerrada de paso 50 con sistema «easy to clean» que cumple todas las demandas modernas de limpieza. Resistencia a la tracción: PE 1200 kg/m, PP 1400 kg/m y POM 2060 kg/m de ancho, con variantes según la carga. Versiones: S.50-808F con superficie de fricción para pendientes e inclinaciones, y FlexiTop de dos componentes (base de nylon + tapa termoplástica) para corte y trimming de carne sobre la banda. Amplia variedad de accesorios: tacos rectos, bent flight y scoop flight, y guardas laterales para transporte de cereales, frutas y frutos secos.",
        applications: ["Súper higiénica", "Carga media", "Easy to clean"],
      },
      {
        name: "S.50-900 Heavy Duty y S.75 Super Heavy Duty — Cargas Pesadas",
        image: "/images/productos/lineas/modulares-s50-900.jpg",
        description: "Las bandas de mayor capacidad de tracción de la gama Scanbelt, con superficie superior cerrada plana y perforada, diseñadas para transporte pesado y súper pesado, calificadas para tránsito de autos y personas. Su fuerza de tracción muy alta permite construir transportadores más largos de lo que antes era posible.",
        applications: ["Carga pesada", "Heavy duty", "Tránsito autos/personas"],
      },
    ],
    catalogs: [
      { name: "ScanBelt Technical Manual", url: "/catalogs/scanbelt-manual-tecnico.pdf" },
    ],
    videos: [
      { title: "Correas modulares para procesos de transporte", youtubeId: "Ac6Yqu58BdA" },
      { title: "Industria pesquera", youtubeId: "gkZQ8vR78wc" },
      { title: "Procesamiento de mariscos", youtubeId: "ERqqq6WHMKU" },
    ],
    industries: ["Alimenticia", "Pesquera", "Logística", "Empaque"],
  },
  {
    slug: "bandas-poliuretano",
    name: "Bandas de Poliuretano de Tracción Positiva",
    shortDescription: "Bandas de poliuretano PosiClean de última generación para el transporte y procesos de alimentos.",
    fullDescription: "Las bandas de poliuretano PosiClean son la «última generación» en bandas para transporte y procesos de alimentos.\n\nCon hilos de aramida para eliminar la elongación, un robusto diseño de unión por pasador para un rápido ensamble y remoción de la banda, un proceso de coextrusión que reduce «hundimientos» en la superficie y una unión de «diente partido» para un soldado más fuerte, su fabricación es un ejemplo de innovación y eficacia.",
    heroImage: "/images/productos/poliuretano-header.jpg",
    brand: "PosiClean",
    brandDescription: "Bandas de poliuretano de última generación para el transporte y procesos de alimentos.",
    models: [
      {
        name: "Bandas para Contacto Directo con Alimentos",
        image: "/images/productos/lineas/poliuretano-contacto-alimentos.png",
        description: "Bandas ecológicas que reducen el riesgo de contaminación microbiana y permiten un ahorro significativo en tiempo y recursos de lavado, costos de mano de obra y tratamiento de aguas residuales.",
        applications: ["Transporte de carne molida"],
      },
      {
        name: "Bandas de Tracción Positiva",
        image: "/images/productos/lineas/poliuretano-traccion-positiva.png",
        description: "Bandas con tracción positiva y construcción con dientes que mejoran la distribución del torque. Sus refuerzos sellados de Kevlar® limitan la elongación.",
        applications: ["Transporte de alimentos a granel"],
      },
      {
        name: "Bandas Drenadoras",
        image: "/images/productos/lineas/poliuretano-drenadoras.png",
        description: "Bandas utilizadas en aplicaciones de procesamiento de frutas y verduras con uretano grado Éter que mejora la resistencia al agua.",
        applications: ["Transporte de frutas y verduras"],
      },
      {
        name: "Bandas con Empujadores y Bordes Ondulados",
        image: "/images/productos/lineas/poliuretano-empujadores.png",
        description: "Estos modelos de bandas permiten añadir empujadores y bordes ondulados para mover producto en un plano inclinado.",
        applications: ["Transporte de pastas frescas"],
      },
      {
        name: "Transportadores Acanalados",
        image: "/images/productos/lineas/poliuretano-acanalados.png",
        description: "Bandas que permiten el transporte de alimentos a granel en equipos de más de 1,5 metros. Al ser fáciles de limpiar, reducen el riesgo de contaminación con bacterias patógenas en bandas de contacto directo con alimentos.",
        applications: ["Transporte de alimentos a granel"],
      },
      {
        name: "Sistema de Grampas Mecánicas",
        image: "/images/productos/lineas/poliuretano-posilace.png",
        description: "El sistema de cierre PosiLace es una excelente alternativa para situaciones en donde se requiera un armado y desarmado rápido.",
        applications: ["Armado y desarmado rápido"],
      },
    ],
    catalogs: [
      { name: "TPU Food Belting", url: "/catalogs/posiclean/TPU-Food-Belting.pdf" },
      { name: "Food Conveying", url: "/catalogs/posiclean/Food-Conveying.pdf" },
    ],
    videos: [
      { title: "Correas de poliuretano", youtubeId: "ZDn8Tf2oheM" },
    ],
    industries: ["Alimenticia", "Cárnica", "Frutas y verduras", "Procesamiento de alimentos"],
  },
  {
    slug: "correas-planas",
    name: "Correas Planas de Transmisión",
    shortDescription: "Correas planas NITTA de alto rendimiento para las industrias gráfica, del papel y textil.",
    fullDescription: "Las correas planas de transmisión de alto rendimiento de NITTA son el producto de muchos años de experiencia y trabajo conjunto para brindar soluciones confiables y funcionales para las industrias gráfica, del papel y textil.",
    heroImage: "/images/productos/correas-planas-header.jpg",
    brand: "Nitta",
    brandDescription: "Correas planas de transmisión de alto rendimiento para las industrias gráfica, del papel y textil.",
    models: [
      {
        name: "Correas para Industria Gráfica",
        image: "/images/productos/lineas/planas-grafica.png",
        description: "Correas con alta resistencia al desgaste, la abrasión y las sobrecargas, y fáciles de empalmar, ideales para todo tipo de operaciones gráficas.",
        applications: ["Rotativas", "Offset", "Stacker", "Plegadora", "Encuadernadora"],
      },
      {
        name: "Correas para Plegadoras/Pegadoras",
        image: "/images/productos/lineas/planas-plegadoras.png",
        description: "Confeccionadas con un caucho especialmente formulado para resistir las altas exigencias de la producción de estuches. Están disponibles en espesores de 3, 4 y 6 mm.",
        applications: ["Plegadora", "Pegadora"],
      },
      {
        name: "Correas para Formadoras de Tubos",
        image: "/images/productos/lineas/planas-formadoras.png",
        description: "Especialmente diseñadas para resistir la torsión, tensión y abrasión de esta durísima aplicación. El compuesto de caucho resiste hasta 5 veces más al desgaste que cualquier otra correa del mercado. Disponibles en espesores de 3 mm y 4 mm.",
        applications: ["Formadoras de tubos de cartón"],
      },
      {
        name: "Correas para Bobinadoras/Desbobinadoras",
        image: "/images/productos/lineas/planas-bobinadoras.png",
        description: "Además de la alta resistencia a la abrasión, estas correas soportan altos índices de sobrecarga gracias a la poliamida de construcción especial con alta recuperación elástica. Proveemos todas las correas cerradas sin fin, con los extremos preparados o con empalme en planta.",
        applications: ["Papel tissue"],
      },
      {
        name: "Correas para Gráficas Offset",
        image: "/images/productos/lineas/planas-offset.png",
        description: "Correas capaces de satisfacer las más altas exigencias de velocidad de producción en la industria de impresión de diarios y revistas. Contamos con stock permanente, servicio de empalme en planta y entrega express en 24 hs.",
        applications: ["Offset", "Diarios y revistas"],
      },
      {
        name: "Correas para la Industria del Cartón",
        image: "/images/productos/lineas/planas-carton.png",
        description: "Las correas NITTA poseen todas las características necesarias para satisfacer las condiciones más severas de funcionamiento: alta capacidad de transporte debido a su superficie rugosa, coeficiente de fricción estable gracias al caucho especial de su cobertura y resistencia al desgarro.",
        applications: ["Corrugado"],
      },
    ],
    catalogs: [
      { name: "Catálogo de correas", url: "/catalogs/nitta/Catalogo-de-correas.pdf" },
      { name: "Cuestionario sobre correas", url: "/catalogs/nitta/Cuestionario-sobre-correas.pdf" },
      { name: "Correas para fabricación de cajas de cartón corrugado", url: "/catalogs/nitta/Cajas-de-carton-corrugado.pdf" },
      { name: "Correas y bandas para industria textil y maquinarias", url: "/catalogs/nitta/Industria-textil-y-maquinarias.pdf" },
      { name: "Correas para impresión y encuadernación", url: "/catalogs/nitta/Impresion-y-encuadernacion.pdf" },
    ],
    videos: [
      { title: "NITTA en acción", youtubeId: "HssPhpMdvws" },
      { title: "Nitta Corporation of America", youtubeId: "a-jDYKkd8vQ" },
    ],
    industries: ["Gráfica", "Papel", "Textil", "Cartón", "Impresión"],
  },
  {
    slug: "grampas",
    name: "Sistemas de Grampas",
    shortDescription: "Grampas plásticas y metálicas, inoxidables y galvanizadas: una alternativa mecánica al empalme en caliente.",
    fullDescription: "Las soluciones mecánicas para el acabado de las cintas de transporte son una alternativa al empalme en caliente.\n\nContamos con una amplia gama de grampas plásticas y metálicas, tanto inoxidables, como galvanizadas, para todo tipo de industrias y aplicaciones.",
    heroImage: "/images/productos/grampas-header.jpg",
    brand: "Alligator · Clipper · Novitool",
    brandDescription: "Soluciones mecánicas para el acabado de las cintas de transporte, alternativa al empalme en caliente.",
    models: [
      {
        name: "Grampas Clipper Plásticas",
        image: "/images/productos/grampas-01.png",
        description: "Amplia gama de grampas plásticas y metálicas, tanto inoxidables como galvanizadas, para todo tipo de industrias y aplicaciones.",
      },
      {
        name: "Ventajas",
        image: "/images/productos/grampas-02.png",
        description: "Facilidad para la colocación y posterior remoción para el higiene de la cinta. Posibilidad de realizar sus propias reparaciones, minimizando paradas de planta y pérdidas de producción.",
      },
    ],
    catalogs: [],
    videos: [
      { title: "Instalación de Alligator Staple Gold Class Plus Tool", youtubeId: "t48C7YQEvKQ" },
      { title: "Operación de la prensa Novitool® Aero®", youtubeId: "IhMVj1a1axI" },
      { title: "Instalación de correa continua", youtubeId: "B6qUJGSbqW0" },
    ],
    industries: ["Alimentaria", "Panificadoras", "Aeropuertos", "Logística", "Neumático", "Automotriz", "Tabaco", "Textil", "Metalúrgica", "Vidrio", "Preformas", "Fabricantes de equipos"],
  },
  {
    slug: "correas-posicionamiento",
    name: "Correas de Transporte de Posicionamiento Lineal",
    shortDescription: "Correas dentadas GATES TPU de poliuretano para transmisión de potencia, transporte sincronizado y posicionamiento lineal.",
    fullDescription: "Las correas dentadas GATES TPU, fabricadas con poliuretano de gran resistencia química y a la abrasión, son ideales para transmisión de potencia, transporte sincronizado y posicionamiento lineal en diversas industrias.\n\nOfrecen una sincronización precisa, se pueden empalmar a cualquier longitud, fabricar a un ancho de hasta 450 mm, personalizar según las necesidades del cliente y recubrir con distintos materiales para aplicaciones específicas.\n\nEstas correas permiten sustituir a las bandas transportadoras en aplicaciones donde se requiere un posicionamiento preciso del producto transportado y un control exacto de la velocidad.",
    heroImage: "/images/productos/transmision-header.jpg",
    brand: "Gates",
    brandDescription: "Correas dentadas de poliuretano de gran resistencia química y a la abrasión para transmisión, transporte sincronizado y posicionamiento lineal.",
    models: [
      {
        name: "Ventajas",
        image: "/images/productos/lineas/posicionamiento-metricos.png",
        description: "Sin necesidad de mantenimiento, engrase o retensado. Alta resistencia mecánica de los cables de acero y del poliuretano. Control preciso y constante de la velocidad y el posicionamiento. Funcionamiento silencioso. Personalizables tanto en medidas como en acabados. Admiten velocidades muy elevadas (hasta 60 m/s). Abiertas o cerradas sin fin con empalme de dedos.",
      },
      {
        name: "Pasos Disponibles",
        image: "/images/productos/lineas/posicionamiento-industriales.png",
        description: "T2,5 – T5 – T10 – T20 – AT3 – AT5 – AT10 – AT20 – 3M – 5M – 8M – 14M – S5M – S8M – MXL – XL – L – H – XH. Algunos tipos también se pueden suministrar con cables de acero especiales para una mayor capacidad de carga y flexibilidad (tipos «L» y «HF»). Tanto las correas abiertas como las cerradas sin fin están disponibles con recubrimiento de tejido de poliamida en los dientes y el lomo, para lograr una disminución de los ruidos y un menor coeficiente de rozamiento.",
      },
      {
        name: "Perfiles",
        image: "/images/productos/lineas/posicionamiento-pulgadas.png",
        description: "Los perfiles termosoldados a medida son una parte integral de la correa. Están fabricados con el mismo poliuretano de alta calidad y disponemos de cientos de modelos según las necesidades específicas del cliente. Nuestra maquinaria nos permite realizar estos trabajos sobre cualquier paso de correa dentada y en cualquier ancho de la misma.",
      },
      {
        name: "Recubrimientos",
        image: "/images/productos/lineas/posicionamiento-recubrimientos.png",
        description: "Las correas admiten diversos recubrimientos. Caucho: caucho natural, Linatex, Correx, Perbunan, Supergrip, multicelular, esponja. PVC: azul, blanco, Supergrip, espina de pescado, picos-punteado. Poliuretano: celoflex, espumas en distintas durezas, esponjas en distintas densidades, poliuretano sólido en distintas durezas (75º – 85º – 92º Shore A). Otros: silicona, antiestático, poliamida.",
      },
    ],
    catalogs: [
      { name: "Catálogo de correas", url: "/catalogs/gates/Catalogo-de-correas-1.pdf" },
      { name: "Catálogo de correas", url: "/catalogs/gates/Catalogo-de-correas-2.pdf" },
    ],
    videos: [
      { title: "Correas de poliuretano", youtubeId: "ZDn8Tf2oheM" },
    ],
    industries: ["Alimentaria", "Logística", "Neumático", "Automotriz", "Envasadoras", "Láctea", "Electrónica", "Cosmética", "Laboratorios/Farma"],
  },
  {
    slug: "correas-transmision",
    name: "Correas de Transmisión de Potencia",
    shortDescription: "Correas de transmisión de potencia Bando para todo tipo de industrias y aplicaciones.",
    fullDescription: "Formamos parte de la extensa red de representantes y distribuidores de Bando alrededor del mundo, proveyendo correas de transmisión de potencia que se adaptan a todo tipo de industrias y aplicaciones.",
    heroImage: "/images/productos/transmision-03.jpg",
    brand: "Bando",
    brandDescription: "Correas de transmisión de potencia que se adaptan a todo tipo de industrias y aplicaciones.",
    models: [
      {
        name: "Rib Ace",
        image: "/images/productos/lineas/transmision-rib-ace.jpg",
        description: "Su espesor permite una flexibilidad particularmente alta, con relaciones de transmisión de hasta 40:1, baja vibración y funcionamiento silencioso. Además, sus accionamientos muestran un potencial de rendimiento superior al 50% en comparación con los accionamientos de correas trapezoidales convencionales.",
      },
      {
        name: "Super Torque",
        image: "/images/productos/lineas/transmision-super-torque.jpg",
        description: "Las correas STS y HPS fueron desarrolladas para exigencias muy altas en cuanto a transmisión de potencia, características de funcionamiento y precisión de accionamiento.",
      },
      {
        name: "Clásicas",
        image: "/images/productos/lineas/transmision-clasicas.jpg",
        description: "Correas trapezoidales clásicas según DIN 2215, ISO 4184, utilizadas en las más variadas aplicaciones industriales y agrícolas.",
      },
      {
        name: "Power Ace",
        image: "/images/productos/lineas/transmision-power-ace.jpg",
        description: "Correas trapezoidales estrechas que requieren mucho menos espacio que las correas de transmisión clásicas y tienen una capacidad de transmisión mucho mayor, gracias a sus características de perfil optimizadas y el uso de materiales de muy alta calidad.",
      },
    ],
    catalogs: [
      { name: "Instalación y mantenimiento de correa en V y correa de distribución", url: "/catalogs/bando/Instalacion-y-mantenimiento.pdf" },
      { name: "Manual de diseño de correa trapezoidal", url: "/catalogs/bando/Manual-de-diseno-trapezoidal.pdf" },
      { name: "Productos industriales de transmisión de potencia", url: "/catalogs/bando/Productos-industriales-transmision.pdf" },
      { name: "Ceptor-X Outline", url: "/catalogs/bando/Ceptor-X-Outline.pdf" },
      { name: "Metric V Belts", url: "/catalogs/bando/Metric-V-Belts.pdf" },
      { name: "HP HTS 8M", url: "/catalogs/bando/HP-HTS-8M.pdf" },
    ],
    videos: [
      { title: "Cosechadora", youtubeId: "STdiZgmDTwA" },
      { title: "Puerta automática", youtubeId: "Oyb1SCunE84" },
      { title: "Máquina FA", youtubeId: "lQu1MFm_0tQ" },
      { title: "Máquina elevadora", youtubeId: "2kwwoGt9iq8" },
      { title: "Medidor de tensión para correa de sujeción", youtubeId: "PFTV_hAq3SI" },
      { title: "Cinta transportadora en aeropuerto", youtubeId: "vz_5l1QF1-A" },
      { title: "Transportadores de rodillos", youtubeId: "PlDitbFH2D0" },
      { title: "Cortadora de chips semiconductores", youtubeId: "FmkxmqpVaoY" },
      { title: "Cinta transportadora", youtubeId: "pmWBZl0VjrE" },
    ],
    industries: ["Industrial general", "Agrícola", "Automatización", "Logística", "Aeropuertos", "Electrónica"],
  },
  {
    slug: "correas-termosoldables",
    name: "Correas y Cordones Termosoldables",
    shortDescription: "Correas y cordones termosoldables MAFDEL: unión rápida in situ, reparación inmediata y alta resistencia.",
    fullDescription: "La amplia gama de correas y bandas termosoldables de MAFDEL cubre, desde hace más de 30 años, las necesidades de numerosas industrias en todo el mundo.\n\nGracias a su unión simple y rápida in situ; su reparación inmediata; la alta resistencia a abrasión, cortes y rasguños, aceites, grasas y disolventes, y la conformidad con las normas más estrictas, es ideal para sectores tan diversos como el alimentario, de plásticos, textil, logística, laboratorios, materiales de construcción, lavanderías industriales, entre otros.",
    heroImage: "/images/productos/termosoldables-header.png",
    brand: "MAFDEL",
    brandDescription: "Correas y bandas termosoldables para numerosas industrias, con unión rápida in situ y reparación inmediata.",
    models: [
      {
        name: "Cordones de Sección Circular",
        image: "/images/productos/lineas/termosoldables-cordones.png",
        description: "Disponibles en grado alimenticio FDA, presentan un amplio rango de durezas, con refuerzos de aramida y huecos que permiten su montaje con conectores metálicos.",
        applications: ["Industria alimentaria", "Industria textil", "Logística", "Envases plásticos", "Envases de hojalata"],
      },
      {
        name: "Correas Trapezoidales",
        image: "/images/productos/lineas/termosoldables-trapezoidales.png",
        description: "Correas termoplásticas con una amplia gama de durezas, con o sin refuerzo de aramida, dentadas o lisas, y disponibles con recubrimientos especiales.",
        applications: ["Laboratorios", "Envases plásticos", "Envases de hojalata", "Etiquetado", "Materiales de construcción", "Industria de la madera"],
      },
      {
        name: "Correas con Cresta",
        image: "/images/productos/lineas/termosoldables-cresta.png",
        description: "Correas ideales para la industria cerámica donde se necesita minimizar el contacto con los productos transportados. También están disponibles con refuerzo de aramida.",
        applications: ["Industria cerámica", "Materiales de construcción", "Envases de hojalata"],
      },
      {
        name: "Correas para Transportadores Polybelt+",
        image: "/images/productos/lineas/termosoldables-polybelt.png",
        description: "Diseñadas para transportar cargas elevadas gracias a sus tres cuerdas de aramida o para largos transportadores de rodillos. Cuentan con una gran adherencia en la cara superior, muy buena resistencia al corte y al desgarro, y una excelente flexibilidad, además de ser fáciles de limpiar.",
        applications: ["Transportadores de rodillos", "Transportadores extralargos"],
      },
      {
        name: "Correas Especiales",
        image: "/images/productos/lineas/termosoldables-especiales.png",
        description: "Correas termosoldables confeccionadas bajo demanda, como correas con cepillos, correas trapezoidales múltiples o correas de sección especial mecanizadas o extruidas, que se adaptan a una amplia gama de industrias.",
        applications: ["Industria del vidrio", "Lavanderías industriales", "Producción de quesos"],
      },
    ],
    catalogs: [
      { name: "Catálogo Mafdel", url: "/catalogs/mafdel/Catalogo-Mafdel.pdf" },
    ],
    videos: [
      { title: "Soldadura de correa redonda", youtubeId: "IUumB2HiNG0" },
      { title: "Soldadura reforzada de correa trapezoidal", youtubeId: "slXfmkx396g" },
      { title: "Soldadura de correas redondas pequeñas sin fin", youtubeId: "PMSoJRLqn6Q" },
      { title: "Soldadura de correa trapezoidal a 45°", youtubeId: "ElBXVHaoltE" },
      { title: "Correa trapezoidal con grip", youtubeId: "ElBXVHaoltE" },
    ],
    industries: ["Alimentaria", "Plásticos", "Textil", "Logística", "Laboratorios", "Cerámica", "Vidrio", "Construcción"],
  },
  {
    slug: "proteccion-personal",
    name: "Elementos de Protección Personal",
    shortDescription: "Guantes de seguridad y ropa de protección Ansell: protección química, contra cortes, abrasión y partículas para uso industrial.",
    fullDescription: "Ansell es el líder mundial en soluciones de protección para las manos y el cuerpo, con presencia en más de 100 países y más de un siglo de experiencia desarrollando equipos de protección personal para la industria. En Bandax sumamos su línea de guantes de seguridad y ropa de protección para cubrir las necesidades de seguridad de tu planta.\n\nDesde guantes de protección química y desechables, hasta guantes resistentes al corte y a la abrasión y ropa de protección contra partículas y salpicaduras, cada producto está certificado bajo normas internacionales (EN 388, EN ISO 374, ANSI/ISEA) para garantizar el nivel de protección adecuado a cada tarea. Consultanos por disponibilidad, talles y asesoramiento técnico para elegir el EPP correcto.",
    heroImage: "/images/productos/epp-header.jpg",
    brand: "Ansell",
    brandDescription: "Ansell Limited es un fabricante global de equipos de protección personal (EPP), reconocido por sus marcas AlphaTec™, HyFlex™, EDGE™, TouchNTuff™ y KleenGuard™.",
    models: [
      {
        name: "AlphaTec™ 37-175 — Guante químico de nitrilo",
        image: "/images/productos/epp/alphatec-37-175.png",
        description: "Guante de nitrilo flocado de algodón de 0,45 mm con resistencia química EN 374 Tipo A y resistencia a la abrasión nivel 4. Cómodo y con buena destreza, apto para uso en seco o húmedo y contacto con alimentos (FDA). Largo 330 mm, color verde. (Antes denominado Solvex® 37-175).",
        applications: ["Resistencia química", "Manipulación de químicos", "Contacto con alimentos"],
        url: "/catalogs/ficha-alphatec-37-175.pdf",
      },
      {
        name: "TouchNTuff™ 92-600 — Guante desechable de nitrilo",
        image: "/images/productos/epp/touchntuff-92-600.png",
        description: "Guante desechable de nitrilo líder mundial en protección contra salpicaduras químicas, con tecnología TNT™. Súper suave, sin silicona, antiestático y certificado Dermatest™; apto para contacto con alimentos. Categoría III, EN ISO 374. Largo 240 mm.",
        applications: ["Salpicaduras químicas", "Laboratorio", "Desechable"],
        url: "/catalogs/ficha-touchntuff-92-600.pdf",
      },
      {
        name: "EDGE™ 48-919 — Guante multiusos recubierto de nitrilo",
        image: "/images/productos/epp/edge-48-919.png",
        description: "Guante industrial multiusos totalmente recubierto con nitrilo de doble capa y palma rugosa: excelente agarre y repelencia al aceite y la abrasión. Económico, con puño de punto elástico y apto para contacto con alimentos. EN 388 (4121A). Negro y rojo.",
        applications: ["Multipropósito", "Aceites", "Trabajo ligero"],
        url: "/catalogs/ficha-edge-48-919.pdf",
      },
      {
        name: "EDGE™ 48-707 — Guante resistente al corte (ANSI A6)",
        image: "/images/productos/epp/edge-48-707.png",
        description: "Guante de protección media-alta contra cortes: nivel de corte ANSI A6 / EN 388 ISO F, con recubrimiento de poliuretano en la palma. Buen agarre y destreza, capacidades antiestáticas y forro sin costuras. Color gris.",
        applications: ["Resistencia al corte", "Antiestático", "Metalmecánica"],
        url: "/catalogs/ficha-edge-48-707.pdf",
      },
      {
        name: "HyFlex™ 11-727 — Guante resistente al corte (ANSI A2)",
        image: "/images/productos/epp/hyflex-11-727.png",
        description: "Guante liviano y transpirable con tecnología INTERCEPT™: resistencia al corte ANSI A2 / EN ISO B y nivel 6 de abrasión, fabricado 2 veces más duradero. Recubrimiento de poliuretano con buen agarre en condiciones secas y ligeramente aceitosas. Color gris.",
        applications: ["Resistencia al corte", "Abrasión", "Destreza"],
        url: "/catalogs/ficha-hyflex-11-727.pdf",
      },
      {
        name: "Mameluco KleenGuard™ A40 — Modelo 125",
        image: "/images/productos/epp/kleenguard-a40.jpg",
        description: "Mameluco de protección con capucha, tipo 5/6: protege contra partículas peligrosas y salpicaduras ligeras de líquidos. Tejido SFL que equilibra barrera de protección y comodidad, con parte delantera sin costuras en la zona de mayor exposición. No contiene látex de caucho natural ni silicona. Tallas S a 3XL.",
        applications: ["Partículas peligrosas", "Salpicaduras ligeras", "Tipo 5/6"],
        url: "/catalogs/ficha-kleenguard-a40.pdf",
      },
    ],
    catalogs: [
      { name: "Ficha técnica — AlphaTec 37-175", url: "/catalogs/ficha-alphatec-37-175.pdf", description: "Guante químico de nitrilo" },
      { name: "Ficha técnica — TouchNTuff 92-600", url: "/catalogs/ficha-touchntuff-92-600.pdf", description: "Guante desechable de nitrilo" },
      { name: "Ficha técnica — EDGE 48-919", url: "/catalogs/ficha-edge-48-919.pdf", description: "Guante multiusos recubierto de nitrilo" },
      { name: "Ficha técnica — EDGE 48-707", url: "/catalogs/ficha-edge-48-707.pdf", description: "Guante resistente al corte ANSI A6" },
      { name: "Ficha técnica — HyFlex 11-727", url: "/catalogs/ficha-hyflex-11-727.pdf", description: "Guante resistente al corte ANSI A2" },
      { name: "Ficha técnica — KleenGuard A40", url: "/catalogs/ficha-kleenguard-a40.pdf", description: "Mameluco de protección tipo 5/6" },
    ],
    videos: [],
    industries: ["Automotriz", "Metalmecánica", "Procesamiento de alimentos", "Químico", "Construcción", "Laboratorio", "Logística", "Mantenimiento"],
  },
];

export function getProducto(slug: string): ProductoDetalle | undefined {
  return productos.find((p) => p.slug === slug);
}
