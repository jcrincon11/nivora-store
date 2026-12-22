/**
 * Drop 01 de 931 Athletic Studio: el catálogo completo (hombre, mujer y
 * accesorios). Este es el único archivo que hay que tocar para cargarlo.
 * Después: `npm run db:seed`.
 *
 * Fuentes: prendas y precios de drop01_catalogo_completo_V2.json,
 * descripciones de drop01_products.json y del manual de marca, fotos de la
 * carpeta "931 Athletic Studio - Imagenes".
 *
 * Reglas de la tienda:
 * - Sin fotos (images: []) la prenda sale como "Coming soon": se ve, con su
 *   precio, pero no se puede comprar. Para lanzarla basta con ponerle images
 *   (hombre) o imagesMujer (mujer).
 * - Con price: 0 sale "Precio por confirmar" y tampoco se puede comprar.
 * - Imágenes: /drop01/<prenda>[-mujer]-<color>-<n>.webp. La ficha muestra las fotos
 *   del color elegido; la foto 1 es el frente y la 2 la espalda.
 *
 * Stock: STOCK_POR_TALLA unidades por talla de cada producto, repartidas entre
 * sus colores. POR CONFIRMAR: las tallas (XS a XL) no venían en el catálogo, y
 * los precios de gorro y guantes son una propuesta. Donde la foto
 * y el catálogo no coinciden en el color, manda la foto (ver notas abajo).
 */
export type Gender = "hombre" | "mujer" | "unisex";
export type Category = "running" | "gym" | "accesorios";
export interface DropVariant { size: string; color: string; stock: number }
export interface DropProduct {
  name: string;
  description: string;
  price: number;
  category: Category;
  gender: Gender;
  images: string[];
  variants: DropVariant[];
}

const STOCK_POR_TALLA = 50;
const TALLAS = ["XS", "S", "M", "L", "XL"];
const UNICA = ["Única"];

const grid = (sizes: string[], colors: string[], stock = STOCK_POR_TALLA): DropVariant[] =>
  sizes.flatMap((size) =>
    colors.map((color, i) => ({
      size,
      color,
      stock: Math.floor(stock / colors.length) + (i < stock % colors.length ? 1 : 0),
    })),
  );

const img = (slug: string, color: string, n: number) =>
  Array.from({ length: n }, (_, i) => `/drop01/${slug}-${color}-${i + 1}.webp`);

/** One garment of the line; `images` are the men's photographs, `imagesMujer` the women's. */
interface Garment {
  name: string;
  description: string;
  price: number;
  category: "running" | "gym";
  colors: string[];
  /** Women's colours where the catalogue gives others. */
  colorsMujer?: string[];
  images?: string[];
  imagesMujer?: string[];
  /** Where the women's garment is not the same as the men's. */
  descriptionMujer?: string;
  /** Only in one line. */
  only?: Gender;
}

const LINE: Garment[] = [
  // ---------- running ----------
  {
    name: "Ultralight Running Jacket",
    description:
      "Rompevientos en micro-ripstop de nylon, ultraligero y empacable. Micro-logo 931 reflectivo plata en el pecho, puller Ruta Pink, isotipo triángulo en 3M en la espalda y 931 en foil dorado satinado en el cuello trasero.",
    price: 340000,
    category: "running",
    colors: ["Negro", "Cima Grey"],
    images: [...img("ultralight-running-jacket", "negro", 4), ...img("ultralight-running-jacket", "cima-grey", 2)],
    imagesMujer: [...img("ultralight-running-jacket-mujer", "negro", 2), ...img("ultralight-running-jacket-mujer", "cima-grey", 2)],
  },
  {
    name: "Technical Half-Tight Pro",
    description:
      "Compresión dirigida en suplex de alta densidad, opaco y squat-proof (80% poliamida, 20% elastano). Costuras planas flatlock, bolsillo lateral para el celular, triángulo reflectivo en el muslo y pretina interna en Ruta Pink.",
    price: 190000,
    category: "running",
    colors: ["Negro", "Cima Grey"],
    images: [...img("half-tight-pro", "negro", 3), ...img("half-tight-pro", "cima-grey", 2)],
    imagesMujer: [...img("half-tight-pro-mujer", "negro", 2), ...img("half-tight-pro-mujer", "cima-grey", 2)],
  },
  {
    name: "Aero Singlet",
    description:
      "Esqueleto de running con espalda olímpica. Micro-logo 931 en el pecho, 931 e isotipo reflectivo en la espalda.",
    price: 135000,
    category: "running",
    colors: ["Ruta Pink", "Negro"],
    images: [...img("aero-singlet", "ruta-pink", 2), ...img("aero-singlet", "negro", 2)],
    imagesMujer: [...img("aero-singlet-mujer", "ruta-pink", 2), ...img("aero-singlet-mujer", "negro", 2)],
  },
  {
    // El catálogo dice Negro y Cima Grey; las fotos son Negro y Ruta Pink.
    name: "Technical Running Tee",
    description:
      "Camiseta técnica de running. Isotipo pequeño en el pecho y triángulo reflectivo grande en la espalda.",
    price: 155000,
    category: "running",
    colors: ["Negro", "Ruta Pink"],
    images: [...img("technical-running-tee", "negro", 2), ...img("technical-running-tee", "ruta-pink", 2)],
    imagesMujer: [...img("technical-running-tee-mujer", "negro", 2), ...img("technical-running-tee-mujer", "ruta-pink", 2)],
  },
  {
    name: "2-in-1 Split Short",
    description:
      "Short de running con licra interior. Isotipo reflectivo en la pierna, 931 en la espalda y bolsillo trasero con cierre.",
    price: 180000,
    category: "running",
    colors: ["Negro", "Cima Grey"],
    images: [...img("split-short", "negro", 2), ...img("split-short", "cima-grey", 2)],
    imagesMujer: [...img("split-short-mujer", "negro", 2), ...img("split-short-mujer", "cima-grey", 2)],
  },
  {
    name: "Long-Sleeve Compression Top",
    description: "Top de compresión de manga larga, para correr cuando la mañana está fría.",
    price: 210000,
    category: "running",
    colors: ["Negro"],
  },
  // ---------- gym ----------
  {
    name: "Heavyweight Oversized Hoodie",
    description:
      "Algodón french terry de 450 GSM, corte boxy de hombros caídos. Capucha estructurada de doble capa sin cordones. En negro lleva el isotipo en el pecho y en grande en la espalda; en Cima Grey, micro-logo 931 en el pecho y etiqueta tejida Ruta Pink en el dobladillo.",
    descriptionMujer:
      "Algodón french terry de 450 GSM, corte boxy de hombros caídos. Capucha estructurada de doble capa sin cordones, isotipo en el pecho y en grande en la espalda.",
    price: 280000,
    category: "gym",
    colors: ["Negro", "Cima Grey"],
    colorsMujer: ["Negro"],
    images: [...img("oversized-hoodie", "negro", 2), ...img("oversized-hoodie", "cima-grey", 1)],
    imagesMujer: img("oversized-hoodie-mujer", "negro", 2),
  },
  {
    name: "Lightweight Crewneck",
    description:
      "Buzo liviano sin capota. Isotipo pequeño en el pecho y triángulo reflectivo grande en la espalda.",
    price: 240000,
    category: "gym",
    colors: ["Negro"],
    images: img("crewneck", "negro", 2),
    imagesMujer: img("crewneck-mujer", "negro", 2),
  },
  {
    // El catálogo dice Cima Grey; la foto es negra.
    name: "Oversized Gym Tee",
    description:
      "Silueta boxy de hombros caídos y cuello grueso acanalado, para entrenar pesado o vestir después de correr. Micro-logo 931 en Ruta Pink sobre el corazón.",
    price: 165000,
    category: "gym",
    colors: ["Negro"],
    colorsMujer: ["Cima Grey"],
    images: img("oversized-gym-tee", "negro", 1),
  },
  {
    name: "Gym Fit Tee",
    description: "Camiseta de corte ajustado para entrenar.",
    price: 145000,
    category: "gym",
    colors: ["Negro"],
  },
  {
    name: "Gym Tank Top Oversize",
    description: "Esqueleto oversize para el gym.",
    price: 135000,
    category: "gym",
    colors: ["Negro"],
  },
  {
    name: "Wide-Leg Jogger",
    description: "Jogger de bota ancha en Negro Carbono.",
    price: 260000,
    category: "gym",
    colors: ["Negro Carbono"],
  },
  {
    name: "Gym Training Short",
    description: "Short de entrenamiento para el gym.",
    price: 160000,
    category: "gym",
    colors: ["Negro"],
    only: "hombre",
  },
  {
    name: "Squat-Proof Short Tight",
    description: "Licra corta squat-proof, para entrenar pesado sin pensarlo dos veces.",
    price: 175000,
    category: "gym",
    colors: ["Negro"],
    only: "mujer",
  },
];

const ACCESORIOS: DropProduct[] = [
  {
    name: "High-Crew Technical Socks",
    description:
      "Medias técnicas de caña alta en Ruta Pink (80% poliamida, 15% elastano, 5% algodón). Talón y puntera reforzados en negro, soporte en el arco y NINE THREE ONE tejido en jacquard.",
    price: 55000,
    images: img("crew-socks", "ruta-pink", 1),
    variants: grid(UNICA, ["Ruta Pink"]),
  },
  {
    name: "Technical Socks Pack x3",
    description:
      "Tres pares de medias técnicas de caña alta, en negro, Cima Grey y Ruta Pink, con isotipo tejido y talón reforzado.",
    price: 140000,
    images: img("socks-pack", "tres-colores", 2),
    variants: grid(UNICA, ["Tres colores"]),
  },
  {
    name: "Runner Cap",
    description: "Gorra de running, en Negro Carbono y Ruta Pink.",
    price: 85000,
    images: [],
    variants: grid(UNICA, ["Negro Carbono", "Ruta Pink"]),
  },
  {
    // No está en el catálogo V2: precio propuesto, igual que los guantes.
    name: "Gorro Running",
    description: "Gorro de running con isotipo reflectivo al frente.",
    price: 75000,
    images: [...img("gorro-running", "negro", 2), ...img("gorro-running", "ruta-pink", 2)],
    variants: grid(UNICA, ["Negro", "Ruta Pink"]),
  },
  {
    name: "Guantes Running",
    description: "Guantes livianos de running con isotipo reflectivo en el dorso.",
    price: 70000,
    images: img("guantes-running", "negro", 1),
    variants: grid(UNICA, ["Negro"]),
  },
  {
    name: "Guantes Térmicos Running",
    description: "Guantes térmicos de running con isotipo reflectivo en el dorso y detalle Ruta Pink en el puño.",
    price: 95000,
    images: img("guantes-termicos", "negro", 1),
    variants: grid(UNICA, ["Negro"]),
  },
].map((p) => ({ ...p, category: "accesorios" as const, gender: "unisex" as const }));

const forLine = (gender: "hombre" | "mujer"): DropProduct[] =>
  LINE.filter((g) => !g.only || g.only === gender).map((g) => {
    const colors = gender === "mujer" && g.colorsMujer ? g.colorsMujer : g.colors;
    return {
      name: g.name,
      description: (gender === "mujer" && g.descriptionMujer) || g.description,
      price: g.price,
      category: g.category,
      gender,
      images: (gender === "mujer" ? g.imagesMujer : g.images) ?? [],
      variants: grid(TALLAS, colors),
    };
  });

// Hombre, accesorios y mujer: el orden en que la tienda los lista por defecto.
export const DROP_01: DropProduct[] = [...forLine("hombre"), ...ACCESORIOS, ...forLine("mujer")];
