import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { categoryLabel, parseImages, toSummary } from "@/lib/catalog";
import { FREE_SHIPPING_FROM, formatPrice, showPrice } from "@/lib/format";
import ProductGrid from "@/components/product/ProductGrid";
import ProductView from "./ProductView";

interface Params { params: Promise<{ id: string }> }

export default async function ProductPage({ params }: Params) {
  const { id } = await params;
  const product = await prisma.product.findUnique({ where: { id }, include: { variants: true } });
  if (!product) notFound();

  const images = parseImages(product.images);
  const recommended = await prisma.product.findMany({
    where: { category: product.category, gender: { in: [product.gender, "unisex"] }, NOT: { id: product.id } },
    include: { variants: { select: { stock: true } } },
    take: 4,
  });

  return (
    <div className="container">
      <nav aria-label="Ruta">
        <ol className="crumbs">
          <li><Link href="/">Inicio</Link></li>
          {product.gender !== "unisex" && <li><Link href={`/products?gender=${product.gender}`}>{product.gender === "mujer" ? "Mujer" : "Hombre"}</Link></li>}
          <li><Link href={`/products?category=${product.category}${product.gender !== "unisex" ? `&gender=${product.gender}` : ""}`}>{categoryLabel(product.category)}</Link></li>
          <li aria-current="page">{product.name}</li>
        </ol>
      </nav>

      <ProductView
        product={{
          id: product.id,
          name: product.name,
          price: product.price,
          variants: product.variants.map((v) => ({ id: v.id, size: v.size, color: v.color, stock: v.stock })),
        }}
        images={images}
        head={
          <>
            <h1>{product.name}</h1>
            <p className={`pdp__price ${product.price > 0 ? "" : "is-pending"}`}>{showPrice(product.price)}</p>
          </>
        }
      >
        <div className="pdp__desc">
          <h2>Descripción</h2>
          <p>{product.description}</p>
        </div>
        <ul className="facts">
          <li>Envío gratis desde {formatPrice(FREE_SHIPPING_FROM)}.</li>
          <li>Diseñado en Bogotá.</li>
        </ul>
      </ProductView>

      {recommended.length > 0 && (
        <section className="section" aria-labelledby="rec-title">
          <div className="section-head">
            <h2 id="rec-title">Te puede gustar.</h2>
            <Link href={`/products?category=${product.category}`} className="link">Ver {categoryLabel(product.category).toLowerCase()}</Link>
          </div>
          <ProductGrid products={recommended.map(toSummary)} />
        </section>
      )}
    </div>
  );
}
