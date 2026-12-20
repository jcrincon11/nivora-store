import Link from "next/link";
import { prisma } from "@/lib/db";
import { CATEGORIES, GENDERS, categoryLabel, isCategory, isGender, toSummary } from "@/lib/catalog";
import ProductGrid from "@/components/product/ProductGrid";

interface Props { searchParams: Promise<{ category?: string; gender?: string; sort?: string; q?: string }> }

const SORTS = [
  { value: "", label: "Destacados" },
  { value: "az", label: "A a la Z" },
  { value: "price-asc", label: "Menor precio" },
  { value: "price-desc", label: "Mayor precio" },
];

function href(params: { category?: string; gender?: string; sort?: string; q?: string }) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v) sp.set(k, v);
  const qs = sp.toString();
  return qs ? `/products?${qs}` : "/products";
}

export default async function ProductsPage({ searchParams }: Props) {
  const { category: rawCategory, gender: rawGender, sort: rawSort, q: rawQ } = await searchParams;
  const category = isCategory(rawCategory) ? rawCategory : undefined;
  const gender = isGender(rawGender) ? rawGender : undefined;
  const sort = SORTS.some((s) => s.value === rawSort) ? rawSort : undefined;
  const q = rawQ?.trim().slice(0, 60) || undefined;

  const products = await prisma.product.findMany({
    where: {
      ...(category ? { category } : {}),
      ...(gender ? { gender: { in: [gender, "unisex"] } } : {}),
      ...(q ? { OR: [{ name: { contains: q } }, { description: { contains: q } }] } : {}),
    },
    include: { variants: { select: { stock: true } } },
    orderBy:
      sort === "az" ? { name: "asc" }
      : sort === "price-asc" ? { price: "asc" }
      : sort === "price-desc" ? { price: "desc" }
      : gender ? [{ gender: "asc" }, { createdAt: "asc" }] // the line first, then the unisex accessories
      : { createdAt: "asc" },
  });

  const genderLabel = GENDERS.find((g) => g.slug === gender)?.label;
  const title = q ? `“${q}”` : category ? (genderLabel ? `${categoryLabel(category)}, ${gender}` : categoryLabel(category)) : genderLabel ?? "Drop 01";

  return (
    <div className="container">
      <header className="listing-head">
        <h1>{title}.</h1>
        <p className="lead">{products.length === 1 ? "1 producto" : `${products.length} productos`}</p>
        <form action="/products" role="search" className="search" id="buscar">
          <label htmlFor="q" className="visually-hidden">Buscar productos</label>
          <input id="q" name="q" type="search" defaultValue={q} placeholder="Buscar chaqueta, singlet, hoodie…" className="input" />
          {category && <input type="hidden" name="category" value={category} />}
          {gender && <input type="hidden" name="gender" value={gender} />}
          <button type="submit" className="btn">Buscar</button>
        </form>
        <nav aria-label="Línea">
          <ul className="chips">
            <li><Link href={href({ category, sort, q })} aria-current={!gender ? "page" : undefined}>Todo</Link></li>
            {GENDERS.map((g) => (
              <li key={g.slug}>
                <Link href={href({ category, gender: g.slug, sort, q })} aria-current={gender === g.slug ? "page" : undefined}>{g.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Categorías">
          <ul className="chips">
            <li><Link href={href({ gender, sort, q })} aria-current={!category ? "page" : undefined}>Todas</Link></li>
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={href({ category: c.slug, gender, sort, q })} aria-current={category === c.slug ? "page" : undefined}>{c.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Ordenar">
          <ul className="chips chips--quiet">
            {SORTS.map((s) => (
              <li key={s.value}>
                <Link href={href({ category, gender, sort: s.value, q })} aria-current={(sort ?? "") === s.value ? "page" : undefined}>{s.label}</Link>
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
