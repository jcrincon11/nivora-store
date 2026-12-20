import Link from "next/link";
import Image from "next/image";
import { connection } from "next/server";
import { prisma } from "@/lib/db";
import { CATEGORIES, parseImages, toSummary } from "@/lib/catalog";
import { FREE_SHIPPING_FROM, formatPrice } from "@/lib/format";
import ProductGrid from "@/components/product/ProductGrid";
import NewsletterModal from "@/components/home/NewsletterModal";

const withVariants = { variants: { select: { stock: true } } } as const;

function byCategory(category: string, take: number) {
  return prisma.product.findMany({ where: { category }, include: withVariants, take, orderBy: { createdAt: "desc" } });
}

export default async function HomePage() {
  await connection();
  const [fresh, sale, hoodies, camisetas, counts] = await Promise.all([
    prisma.product.findMany({ where: { NOT: { category: "sale" } }, include: withVariants, take: 8, orderBy: { createdAt: "desc" } }),
    byCategory("sale", 4),
    byCategory("hoodies", 5),
    byCategory("camisetas", 4),
    prisma.product.groupBy({ by: ["category"], _count: { _all: true } }),
  ]);
  const count = (slug: string) => counts.find((c) => c.category === slug)?._count._all ?? 0;
  const total = counts.reduce((sum, c) => sum + c._count._all, 0);

  const heroPhoto = parseImages(fresh[0]?.images)[0];
  const hoodiePhoto = parseImages(hoodies[0]?.images)[0];

  return (
    <>
      <NewsletterModal />

      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div>
            <h1 id="hero-title" className="hero__mark">Nivora.</h1>
            <p className="lead">Moda urbana hecha en Colombia, para la calle de todos los días.</p>
            <div className="hero__actions">
              <Link href="/products" className="btn btn--primary">Ver colección</Link>
              <Link href="/products?category=sale" className="btn">Ver el sale</Link>
            </div>
          </div>
          {heroPhoto && (
            <div className="hero__print">
              <figure className="print">
                <Image src={heroPhoto} alt={fresh[0].name} fill priority sizes="(min-width: 60rem) 30rem, 90vw" />
              </figure>
              <p className="print-fact">
                <span>Envío gratis desde</span>
                <b>{formatPrice(FREE_SHIPPING_FROM)}</b>
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="section" aria-labelledby="new-title">
        <div className="container section-head">
          <h2 id="new-title">Novedades.</h2>
          <Link href="/products?sort=newest" className="link">Ver todo lo nuevo</Link>
        </div>
        <div className="rail-wrap">
          <ProductGrid products={fresh.map(toSummary)} className="rail" />
        </div>
      </section>

      <section className="section" aria-labelledby="cat-title">
        <div className="container">
          <div className="section-head">
            <h2 id="cat-title">Compra por prenda.</h2>
            <Link href="/collections" className="link">Colecciones</Link>
          </div>
          <ul className="cat-index">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/products?category=${c.slug}`} className={c.slug === "sale" ? "is-sale" : undefined}>
                  <span className="cat-index__name">{c.label}</span>
                  <span className="cat-index__count">{count(c.slug)} piezas</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {sale.length > 0 && (
        <section className="section band--a" aria-labelledby="sale-title">
          <div className="container">
            <div className="sale-head">
              <div>
                <h2 id="sale-title">Sale.</h2>
                <p className="lead">Ofertas limitadas, mientras haya tallas.</p>
              </div>
              <Link href="/products?category=sale" className="btn">Ver ofertas</Link>
            </div>
            <ProductGrid products={sale.map(toSummary)} />
          </div>
        </section>
      )}

      {hoodies.length > 0 && (
        <section className="section section--loose" aria-labelledby="hoodie-title">
          <div className="container denim">
            {hoodiePhoto && (
              <figure className="print">
                <Image src={hoodiePhoto} alt={hoodies[0].name} fill sizes="(min-width: 60rem) 36vw, 90vw" />
              </figure>
            )}
            <div>
              <h2 id="hoodie-title">Hoodies.</h2>
              <p className="lead">Algodón pesado y cortes amplios para cuando baja el sol.</p>
              <ul className="rows">
                {hoodies.map((p) => (
                  <li key={p.id}>
                    <Link href={`/products/${p.id}`} className="row">
                      <span className="row__name">{p.name}</span>
                      <span className="row__price">{formatPrice(p.price)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/products?category=hoodies" className="btn denim__more">Ver hoodies</Link>
            </div>
          </div>
        </section>
      )}

      {camisetas.length > 0 && (
        <section className="section" aria-labelledby="tee-title">
          <div className="container">
            <div className="section-head">
              <h2 id="tee-title">Camisetas.</h2>
              <Link href="/products?category=camisetas" className="link">Ver camisetas</Link>
            </div>
            <ProductGrid products={camisetas.map(toSummary)} />
          </div>
        </section>
      )}

      <section className="section band--b" aria-labelledby="statement-title">
        <div className="container statement">
          <h2 id="statement-title">Viste diferente.</h2>
          <div>
            <p>{total} piezas con un mismo criterio: ropa que aguanta la calle.</p>
            <Link href="/products" className="btn btn--primary">Comprar ahora</Link>
          </div>
        </div>
      </section>
    </>
  );
}
