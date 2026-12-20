import Link from "next/link";
import Image from "next/image";
import { connection } from "next/server";
import { prisma } from "@/lib/db";
import { CATEGORIES, toSummary, type ProductSummary } from "@/lib/catalog";
import { FREE_SHIPPING_FROM, formatPrice, showPrice } from "@/lib/format";
import ProductTile from "@/components/product/ProductTile";

/** The Drop 01 bento: the jacket large, then the range. Names as prisma/drop01.ts has them. */
const BENTO = [
  "Ultralight Running Jacket",
  "Aero Singlet",
  "Technical Half-Tight Pro",
  "Technical Running Tee",
  "2-in-1 Split Short",
  "Heavyweight Oversized Hoodie",
  "Lightweight Crewneck",
  "Oversized Gym Tee",
  "High-Crew Technical Socks",
];

/** Where the art sits on the jacket, from the brand book's Branding 360° table. */
const JACKET_DETAIL = [
  { where: "Espalda", what: "El isotipo Cima & Ruta en 3M reflectivo de alta densidad. Con los faros de un carro, se enciende.", img: "/drop01/ultralight-running-jacket-negro-2.webp" },
  { where: "Pecho", what: "Micro-logo 931 en reflectivo plata y el puller en Ruta Pink.", img: "/drop01/ultralight-running-jacket-negro-1.webp" },
  { where: "Cuello trasero", what: "931 en foil dorado satinado, por dentro, para ti.", img: null },
];

const LEVELS = [
  { n: "5", name: "Rooftop y Run Club Lounge", what: "Caminadora curva y vista a los cerros orientales." },
  { n: "4", name: "Dirección", what: "Oficinas y sala de juntas." },
  { n: "3", name: "Estudio creativo", what: "Diseño, marketing y equipo." },
  { n: "2", name: "Fábrica", what: "Flatlock, corte láser, calidad y despacho." },
  { n: "1", name: "Flagship, café y bodega", what: "Fachada de vidrio, caminadoras curvas, barra de café." },
  { n: "−1", name: "Sótano", what: "Parqueadero y montacargas." },
];

export default async function HomePage() {
  await connection();
  const products = await prisma.product.findMany({ include: { variants: { select: { stock: true } } }, orderBy: { createdAt: "asc" } });
  const all: ProductSummary[] = products.map(toSummary);
  const byName = new Map(all.filter((p) => p.gender !== "mujer").map((p) => [p.name, p]));
  const bento = BENTO.map((n) => byName.get(n)).filter((p): p is ProductSummary => !!p);
  const jacket = byName.get("Ultralight Running Jacket");
  const kit = all.filter((p) => p.category === "accesorios");
  const mujer = all.filter((p) => p.gender === "mujer").slice(0, 4);

  return (
    <>
      <section className="poster" aria-labelledby="hero-title">
        <Image
          src="/brand/run-club-nocturno.webp"
          alt="Corredores del club de 931 de noche en una calle de Bogotá, con chaquetas reflectivas y medias Ruta Pink"
          fill
          priority
          sizes="100vw"
          className="poster__img"
        />
        <div className="container poster__copy">
          <h1 id="hero-title">From Base to Peak.</h1>
          <p className="lead">Drop 01: running y gym, forjado en Bogotá.</p>
          <div className="hero__actions">
            <Link href="/products" className="btn btn--primary">Comprar el Drop 01</Link>
            <Link href="/products?category=running" className="btn">Ver running</Link>
          </div>
        </div>
      </section>

      <section className="facts-band" aria-label="Compra">
        <ul className="container">
          <li>Envío gratis desde {formatPrice(FREE_SHIPPING_FROM)}.</li>
          <li>Isotipo reflectivo en cada prenda de running.</li>
          <li>Diseñado en Bogotá, a 2.600 metros.</li>
        </ul>
      </section>

      <section className="section" aria-labelledby="drop-title">
        <div className="container">
          <div className="section-head">
            <h2 id="drop-title">Drop 01.</h2>
            <ul className="chips" aria-label="Categorías">
              {CATEGORIES.map((c) => (
                <li key={c.slug}><Link href={`/products?category=${c.slug}`}>{c.label}</Link></li>
              ))}
              <li><Link href="/products">Todo</Link></li>
            </ul>
          </div>
          <ul className="bento">
            {bento.map((p, i) => (
              <li key={p.id} className={i === 0 ? "bento__lead" : undefined}>
                <ProductTile product={p} priority={i < 3} sizes={i === 0 ? "(min-width: 60rem) 50vw, 100vw" : "(min-width: 60rem) 25vw, 50vw"} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {jacket && (
        <section className="section section--rule" aria-labelledby="jacket-title">
          <div className="container pinned">
            <figure className="pinned__photo">
              <div className="frame">
                <Image src="/brand/lookbook-espalda.webp" alt="Corredor de espaldas con la Ultralight Running Jacket, el triángulo 3M brillando bajo la luz" fill sizes="(min-width: 60rem) 45vw, 100vw" />
              </div>
            </figure>
            <div className="pinned__run">
              <h2 id="jacket-title">Para que te vean a las 5 a.m.</h2>
              <ol className="pinned__steps">
                {JACKET_DETAIL.map((d) => (
                  <li key={d.where} className="pinned__step">
                    <h3 className={d.img ? undefined : "is-gold"}>{d.where}</h3>
                    <p>{d.what}</p>
                    {d.img && (
                      <div className="pinned__inset">
                        <Image src={d.img} alt={`Ultralight Running Jacket, ${d.where.toLowerCase()}`} fill sizes="(min-width: 60rem) 20vw, 50vw" />
                      </div>
                    )}
                  </li>
                ))}
              </ol>
              <div className="offer">
                <div>
                  <p className="offer__name">{jacket.name}</p>
                  <p className="offer__price">{showPrice(jacket.price)}</p>
                </div>
                <Link href={`/products/${jacket.id}`} className="btn btn--primary">Comprar la chaqueta</Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="manifesto section" aria-label="Manifiesto">
        <div className="container">
          <blockquote className="manifesto__text">
            <p>Corremos cuando la ciudad duerme.</p>
            <p>Levantamos cuando otros descansan.</p>
          </blockquote>
          <p className="manifesto__sign">Running. Lifting. Living.</p>
        </div>
      </section>

      {mujer.length > 0 && (
        <section className="section section--rule" aria-labelledby="mujer-title">
          <div className="container">
            <div className="section-head">
              <h2 id="mujer-title">Mujer. Coming soon.</h2>
              <Link href="/products?gender=mujer" className="link">Ver la línea de mujer</Link>
            </div>
            <ul className="tiles">
              {mujer.map((p) => (
                <li key={p.id}><ProductTile product={p} sizes="(min-width: 60rem) 25vw, 50vw" /></li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section id="sede" className="section" aria-labelledby="sede-title">
        <div className="container sede">
          <figure className="sede__photo">
            <div className="frame frame--wide">
              <Image src="/brand/sede-fachada.webp" alt="Fachada de la sede de 931 en la Calle 95, con luces rosadas y el logo iluminado" fill sizes="(min-width: 60rem) 50vw, 100vw" />
            </div>
            <figcaption>Así será la sede de la Calle 95, El Chicó. Render del proyecto.</figcaption>
          </figure>
          <div>
            <h2 id="sede-title">La sede.</h2>
            <p className="lead">Calle 95 con Carrera 15. Tienda, fábrica y club en un mismo edificio.</p>
            <ol className="levels">
              {LEVELS.map((l) => (
                <li key={l.n}>
                  <span className="levels__n">{l.n}</span>
                  <span className="levels__name">{l.name}</span>
                  <span className="levels__what">{l.what}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {kit.length > 0 && (
        <section className="section section--rule" aria-labelledby="kit-title">
          <div className="container">
            <div className="section-head">
              <h2 id="kit-title">Completa la salida.</h2>
              <Link href="/products" className="link">Ver todo el Drop 01</Link>
            </div>
            <ul className="rail">
              {kit.map((p) => (
                <li key={p.id}><ProductTile product={p} sizes="(min-width: 60rem) 20vw, 45vw" /></li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
