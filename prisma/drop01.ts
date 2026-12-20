/**
 * Drop 01 de 931 Athletic Studio. Este es el único archivo que hay que tocar
 * para cargar el catálogo: nombres, descripciones, precio (COP), tallas,
 * colores, stock e imágenes.
 *
 * Mientras un producto tenga price: 0 la tienda lo muestra como
 * "Precio por confirmar" y no deja comprarlo. Ponle precio y stock y se vende.
 *
 * POR CONFIRMAR: precio, tallas, colores y stock son marcadores de lugar.
 * Las descripciones salen del manual de marca (Branding 360°).
 */
export interface DropVariant { size: string; color: string; stock: number }
export interface DropProduct {
  name: string;
  description: string;
  price: number;
  category: "running" | "accesorios";
  images: string[];
  variants: DropVariant[];
}

const grid = (sizes: string[], colors: string[], stock = 0): DropVariant[] =>
  sizes.flatMap((size) => colors.map((color) => ({ size, color, stock })));

export const DROP_01: DropProduct[] = [
  {
    name: "Running Jacket",
    description:
      "Chaqueta de running. Micro-logo 931 reflectivo plata en el pecho izquierdo, isotipo triángulo grande en 3M reflectivo de alta densidad en la espalda y 931 en foil dorado satinado en el cuello trasero.",
    price: 0,
    category: "running",
    images: [],
    variants: grid(["XS", "S", "M", "L", "XL"], ["Negro Carbono"]),
  },
  {
    name: "Half-Tight",
    description:
      "Half-tight en licra. Isotipo triángulo mediano en silicona reflectiva anti-quiebre en la pierna izquierda trasera.",
    price: 0,
    category: "running",
    images: [],
    variants: grid(["XS", "S", "M", "L", "XL"], ["Negro Carbono"]),
  },
  {
    name: "Medias Técnicas",
    description:
      "Medias técnicas de caña alta con tejido jacquard vertical NINE THREE ONE sobre base Ruta Pink.",
    price: 0,
    category: "accesorios",
    images: [],
    variants: grid(["Única"], ["Ruta Pink"]),
  },
];
