import Link from "next/link";
import { prisma } from "@/lib/db";
import { CATEGORIES, categoryLabel, isCategory, toSummary } from "@/lib/catalog";
import ProductGrid from "@/components/product/ProductGrid";

interface Props { searchParams: Promise<{ category?: string; sort?: string; q?: string }> }

const SORTS = [
  { value: "", label: "A a la Z" },
  { value: "newest", label: "Lo más nuevo" },
  { value: "price-asc", label: "Menor precio" },
  { value: "price-desc", label: "Mayor precio" },
];

function href(params: { category?: string; sort?: string; q?: string }) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v) sp.set(k, v);
  const qs = sp.toString();
  return qs ? `/products?${qs}` : "/products";
}

export default async function ProductsPage({ searchParams }: Props) {
  const { category: rawCategory, sort: rawSort, q: rawQ } = await searchParams;
  const category = isCategory(rawCategory) ? rawCategory : undefined;
  const sort = SORTS.some((s) => s.value === rawSort) ? rawSort : undefined;
  const q = rawQ?.trim().slice(0, 60) || undefined;

  const products = await prisma.product.findMany({
    where: {
      ...(category ? { category } : {}),
      ...(q ? { OR: [{ name: { contains: q } }, { description: { contains: q } }] } : {}),
    },
    include: { variants: { select: { stock: true } } },
    orderBy:
      sort === "newest" ? { createdAt: "desc" }
      : sort === "price-asc" ? { price: "asc" }
      : sort === "price-desc" ? { price: "desc" }
      : { name: "asc" },
  });

  const title = q ? `“${q}”` : category ? categoryLabel(category) : sort === "newest" ? "Novedades" : "Todo";

  return (
    <div className="container">
      <header className="listing-head">
        <h1>{title}.</h1>
        <p className="lead">{products.length === 1 ? "1 producto" : `${products.length} productos`}</p>
        <form action="/products" role="search" className="search" id="buscar">
          <label htmlFor="q" className="visually-hidden">Buscar productos</label>
          <input id="q" name="q" type="search" defaultValue={q} placeholder="Buscar hoodies, jeans, gorras…" className="input" />
          {category && <input type="hidden" name="category" value={category} />}
          <button type="submit" className="btn">Buscar</button>
        </form>
        <nav aria-label="Categorías">
          <ul className="chips">
            <li><Link href={href({ sort, q })} aria-current={!category ? "page" : undefined}>Todos</Link></li>
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={href({ category: c.slug, sort, q })} aria-current={category === c.slug ? "page" : undefined}>{c.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Ordenar">
          <ul className="chips chips--quiet">
            {SORTS.map((s) => (
              <li key={s.value}>
                <Link href={href({ category, sort: s.value, q })} aria-current={(sort ?? "") === s.value ? "page" : undefined}>{s.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <div className="section listing-body">
        <ProductGrid
          products={products.map(toSummary)}
          empty={
            <>
              <p>Nada por aquí.</p>
              <Link href="/products" className="btn">Ver todo el catálogo</Link>
            </>
          }
        />
      </div>
    </div>
  );
}
