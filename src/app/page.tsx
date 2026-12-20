import Link from "next/link";
import Image from "next/image";
import { connection } from "next/server";
import { prisma } from "@/lib/db";
import { toSummary } from "@/lib/catalog";
import { showPrice } from "@/lib/format";
import NewsletterModal from "@/components/home/NewsletterModal";
import { ProductFrame } from "@/components/product/ProductTile";
import WaitlistForm from "@/components/home/WaitlistForm";

/** Where the art sits on each Drop 01 garment, from the brand book's Branding 360° table. */
const BRANDING: Record<string, { where: string; how: string }[]> = {
  "Running Jacket": [
    { where: "Pecho izquierdo", how: "Micro-logo 931, reflectivo plata" },
    { where: "Centro espalda", how: "Isotipo triángulo, 3M reflectivo" },
    { where: "Cuello trasero", how: "931 en foil dorado satinado" },
  ],
  "Half-Tight": [{ where: "Pierna izquierda trasera", how: "Triángulo en silicona reflectiva" }],
  "Medias Técnicas": [{ where: "Caña alta", how: "Jacquard NINE THREE ONE sobre Ruta Pink" }],
};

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
  const drop = await prisma.product.findMany({ include: { variants: { select: { stock: true } } }, orderBy: { createdAt: "asc" } });

  return (
    <>
      <NewsletterModal />

      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div className="hero__copy">
            <h1 id="hero-title">From Base to Peak.</h1>
            <p className="lead">Ropa de running y training, forjada en Bogotá.</p>
            <div className="hero__actions">
              <Link href="/products" className="btn btn--primary">Ver el Drop 01</Link>
              <a href="#lista" className="btn">Avísame del lanzamiento</a>
            </div>
          </div>
          <figure className="hero__photo">
            <div className="frame frame--wide">
              <Image src="/brand/sede-fachada.jpg" alt="Fachada de la sede de 931 en la Calle 95, con luces rosadas y el logo iluminado" fill priority sizes="(min-width: 60rem) 58vw, 100vw" />
            </div>
            <figcaption>Así será la sede de la Calle 95, El Chicó. Render del proyecto.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section" aria-labelledby="drop-title">
        <div className="container">
          <div className="section-head">
            <h2 id="drop-title">Drop 01.</h2>
            <Link href="/products" className="link">Ver el drop completo</Link>
          </div>
          <ul className="drop">
            {drop.map((p) => {
              const s = toSummary(p);
              return (
                <li key={p.id} className="drop__item">
                  <Link href={`/products/${p.id}`} className="tile__link">
                    <div className="tile__frame">
                      <ProductFrame product={s} />
                    </div>
                    <h3 className="tile__name">{p.name}</h3>
                  </Link>
                  <p className={`tile__price ${s.priced ? "" : "is-pending"}`}>{showPrice(p.price)}</p>
                  {BRANDING[p.name] && (
                    <dl className="spec">
                      {BRANDING[p.name].map((b) => (
                        <div key={b.where}>
                          <dt>{b.where}</dt>
                          <dd>{b.how}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section section--rule" id="sede" aria-labelledby="sede-title">
        <div className="container sede">
          <figure className="sede__photo">
            <div className="frame">
              <Image src="/brand/sede-tienda.jpg" alt="Interior de la flagship: concreto, ropa en exhibición, dos caminadoras curvas y una barra de café con luz rosada" fill sizes="(min-width: 60rem) 50vw, 100vw" />
            </div>
            <figcaption>Nivel 1, la flagship. Render del proyecto.</figcaption>
          </figure>
          <div>
            <h2 id="sede-title">La sede.</h2>
            <p className="lead">Calle 95 con Carrera 15, Bogotá. Tienda, fábrica y club en un mismo edificio.</p>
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

      <section className="section manifesto" aria-labelledby="manifesto-title">
        <div className="container">
          <h2 id="manifesto-title" className="visually-hidden">Manifiesto</h2>
          <blockquote className="manifesto__text">
            <p>931 no es solo un código; es tu ritmo inicial.</p>
            <p>Corremos cuando la ciudad duerme. Levantamos cuando otros descansan.</p>
            <p>Forjamos nuestro carácter en capas: la técnica del performance con la estética de la calle.</p>
          </blockquote>
          <p className="manifesto__sign">Running. Lifting. Living.</p>
        </div>
      </section>

      <section className="section club" id="lista" aria-labelledby="club-title">
        <div className="container club__grid">
          <figure className="club__photo">
            <div className="frame">
              <Image src="/brand/sede-rooftop.jpg" alt="Rooftop de la sede al atardecer, con caminadora curva, pista y lounge frente a los cerros" fill sizes="(min-width: 60rem) 50vw, 100vw" />
            </div>
            <figcaption>Nivel 5, rooftop y Run Club Lounge. Render del proyecto.</figcaption>
          </figure>
          <div className="club__copy">
            <h2 id="club-title">Los viernes, de noche.</h2>
            <p className="lead">Somos la comunidad que se encuentra los viernes por la noche para reclamar la ciudad. Entra a la lista y te avisamos del Drop 01.</p>
            <WaitlistForm />
          </div>
        </div>
      </section>
    </>
  );
}
