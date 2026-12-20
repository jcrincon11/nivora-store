import Link from "next/link";
import Image from "next/image";
import { connection } from "next/server";
import { prisma } from "@/lib/db";
import { CATEGORIES, parseImages } from "@/lib/catalog";

const BLURB: Record<string, string> = {
  camisetas: "Gráficos y cortes para decir algo sin hablar.",
  hoodies: "Comodidad y estilo en cada temporada.",
  pantalones: "Denim, cargo y joggers con corte urbano.",
  bermudas: "Para el calor de la costa y del asfalto.",
  camisas: "Camisas abiertas, estampadas y de lino.",
  chaquetas: "La capa de encima, la que se ve.",
  accesorios: "Gorras, bolsos y lo que completa el look.",
  sale: "Las mejores prendas con descuento.",
};

export default async function CollectionsPage() {
  await connection();
  const cols = await Promise.all(
    CATEGORIES.map(async (c) => {
      const [count, sample] = await Promise.all([
        prisma.product.count({ where: { category: c.slug } }),
        prisma.product.findFirst({ where: { category: c.slug }, select: { images: true }, orderBy: { createdAt: "desc" } }),
      ]);
      return { ...c, count, image: parseImages(sample?.images)[0] ?? null };
    })
  );

  return (
    <div className="container">
      <header className="listing-head">
        <h1>Colecciones.</h1>
        <p className="lead">Todo el catálogo, prenda por prenda.</p>
      </header>
      <ul className="collections section">
        {cols.map((c) => (
          <li key={c.slug}>
            <Link href={`/products?category=${c.slug}`} className="collection">
              <div className="tile__frame">
                {c.image ? <Image src={c.image} alt="" fill sizes="(min-width: 60rem) 30vw, 45vw" /> : <span className="tile__type" aria-hidden="true">{c.label}</span>}
              </div>
              <h2 className={c.slug === "sale" ? "is-sale" : undefined}>{c.label}</h2>
              <p>{BLURB[c.slug]} <span className="collection__count">{c.count} piezas</span></p>
            </Link>
          </li>
        ))}
        <li>
          <Link href="/products?sort=newest" className="collection collection--type">
            <div className="tile__frame band--a">
              <span className="tile__type" aria-hidden="true">Lo nuevo</span>
            </div>
            <h2>Novedades</h2>
            <p>Lo último que entró al catálogo.</p>
          </Link>
        </li>
      </ul>
    </div>
  );
}
