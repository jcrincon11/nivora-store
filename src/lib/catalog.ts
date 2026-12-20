/** 931's categories, exactly as the catalogue stores them. One list for nav, filters and home. */
export const CATEGORIES = [
  { slug: "running", label: "Running" },
  { slug: "gym", label: "Gym" },
  { slug: "accesorios", label: "Accesorios" },
] as const;

/** The lines. Accessories are unisex and show in both. */
export const GENDERS = [
  { slug: "hombre", label: "Hombre" },
  { slug: "mujer", label: "Mujer" },
] as const;

export type GenderSlug = (typeof GENDERS)[number]["slug"];

export const isGender = (slug?: string | null): slug is GenderSlug =>
  !!slug && GENDERS.some((g) => g.slug === slug);

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export const categoryLabel = (slug?: string | null) =>
  CATEGORIES.find((c) => c.slug === slug)?.label ?? (slug ? slug.charAt(0).toUpperCase() + slug.slice(1) : "");

export const isCategory = (slug?: string | null): slug is CategorySlug =>
  !!slug && CATEGORIES.some((c) => c.slug === slug);

/** Product.images is a JSON array stored as text. Never throws. */
export function parseImages(raw: string | null | undefined): string[] {
  if (!raw) return [];
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

const colorSlug = (color: string) =>
  color.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/\s+/g, "-");

/**
 * The photographs of one colour: files are named <garment>-<color>-<n>.webp.
 * Falls back to every photograph when none carries the colour's name.
 */
export function imagesForColor(images: string[], color?: string | null): string[] {
  if (!color) return images;
  const key = `-${colorSlug(color)}-`;
  const own = images.filter((src) => src.toLowerCase().includes(key));
  return own.length ? own : images;
}

export const ORDER_STATUS: Record<string, string> = {
  pending: "Pendiente de pago",
  paid: "Pagado",
  shipped: "Enviado",
  completed: "Entregado",
  cancelled: "Cancelado",
};

export interface ProductSummary {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string | null;
  /** The back view, shown on hover: the colour's second photograph. */
  image2: string | null;
  soldOut: boolean;
  /** False while the price is still 0 (por confirmar). */
  priced: boolean;
  /** No photograph yet: shown, never sold (the women's line until its shoot). */
  comingSoon: boolean;
  gender: string;
}

/** "Running, mujer": the category, and the line when it is not unisex. */
export const kindLabel = (p: { category: string; gender?: string | null }) =>
  p.gender && p.gender !== "unisex" ? `${categoryLabel(p.category)}, ${p.gender}` : categoryLabel(p.category);

export function toSummary(p: { id: string; name: string; price: number; category: string; gender?: string; images: string; variants?: { stock: number }[] }): ProductSummary {
  return {
    id: p.id,
    name: p.name,
    price: p.price,
    category: p.category,
    ...(() => {
      const all = parseImages(p.images);
      const first = all[0];
      const prefix = first ? first.replace(/-\d+\.\w+$/, "-") : "";
      return { image: first ?? null, image2: (prefix && all.find((src, i) => i > 0 && src.startsWith(prefix))) || null };
    })(),
    soldOut: !!p.variants && p.variants.length > 0 && p.variants.every((v) => v.stock <= 0),
    priced: p.price > 0,
    comingSoon: parseImages(p.images).length === 0,
    gender: p.gender ?? "unisex",
  };
}
