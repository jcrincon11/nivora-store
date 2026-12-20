/** 931's categories, exactly as the catalogue stores them. One list for nav, filters and home. */
export const CATEGORIES = [
  { slug: "running", label: "Running" },
  { slug: "accesorios", label: "Accesorios" },
] as const;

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
  soldOut: boolean;
  /** False while the price is still 0 (por confirmar). */
  priced: boolean;
}

export function toSummary(p: { id: string; name: string; price: number; category: string; images: string; variants?: { stock: number }[] }): ProductSummary {
  return {
    id: p.id,
    name: p.name,
    price: p.price,
    category: p.category,
    image: parseImages(p.images)[0] ?? null,
    soldOut: !!p.variants && p.variants.length > 0 && p.variants.every((v) => v.stock <= 0),
    priced: p.price > 0,
  };
}
