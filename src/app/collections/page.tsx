import Link from "next/link";
import Image from "next/image";
import { connection } from "next/server";
import { prisma } from "@/lib/db";
import { CATEGORIES, parseImages } from "@/lib/catalog";

const BLURB: Record<string, string> = {
  running: "Capas técnicas para correr cuando la ciudad duerme.",
  gym: "Algodón pesado y cortes boxy para levantar cuando otros descansan.",
  accesorios: "Lo que completa la salida, desde la caña alta.",
};

export default async function CollectionsPage() {
  await connection();
  const cols = await Promise.all(
    CATEGORIES.map(async (c) => {
      const [count, sample] = await Promise.all([
        prisma.product.count({ where: { category: c.slug } }),
        prisma.product.findFirst({ where: { category: c.slug }, select: { images: true }, orderBy: { createdAt: "asc" } }),
      ]);
      return { ...c, count, image: parseImages(sample?.images)[0] ?? null };
    })
  );

  return (
    <div className="container">
      <header className="listing-head">
        <h1>Colecciones.</h1>
        <p className="lead">El Drop 01, por categoría.</p>
      </header>
      <ul className="collections section">
        {cols.map((c) => (
          <li key={c.slug}>
            <Link href={`/products?category=${c.slug}`} className="collection">
              <div className="tile__frame">
                {c.image ? <Image src={c.image} alt="" fill sizes="(min-width: 60rem) 30vw, 45vw" /> : <span className="tile__type" aria-hidden="true">{c.label}</span>}
              </div>
              <h2>{c.label}</h2>
              <p>{BLURB[c.slug]} <span className="collection__count">{c.count === 1 ? "1 pieza" : `${c.count} piezas`}</span></p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
