import Link from "next/link";
import { prisma } from "@/lib/db";
import ProductCard from "@/components/ui/ProductCard";
import NewsletterModal from "@/components/ui/NewsletterModal";
import AnimateIn from "@/components/ui/AnimateIn";
import Image from "next/image";

async function getByCategory(cat: string, limit = 10) {
  const rows = await prisma.product.findMany({
    where: { category: cat },
    include: { variants: true },
    take: limit,
    orderBy: { createdAt: "desc" },
  });
  return rows;
}

async function getAll(limit = 12) {
  return prisma.product.findMany({
    include: { variants: true },
    take: limit,
    orderBy: { createdAt: "desc" },
  });
}

const TICKER_ITEMS = [
  "NUEVA COLECCIÓN", "ENVÍO GRATIS +$200.000", "INOVA SS25",
  "HOODIES", "DENIM", "ACCESORIOS", "CAMISAS", "CHAQUETAS",
  "SALE HASTA 50%", "NUEVA COLECCIÓN", "ENVÍO GRATIS +$200.000",
];

const CATEGORIES = [
  { slug: "camisetas",  label: "Camisetas",  img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80" },
  { slug: "hoodies",   label: "Hoodies",    img: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80" },
  { slug: "pantalones",label: "Pantalones", img: "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=600&q=80" },
  { slug: "bermudas",  label: "Bermudas",   img: "https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=600&q=80" },
  { slug: "camisas",   label: "Camisas",    img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80" },
  { slug: "chaquetas", label: "Chaquetas",  img: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600&q=80" },
  { slug: "accesorios",label: "Accesorios", img: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&q=80" },
  { slug: "sale",      label: "Sale",       img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=80" },
];

export default async function HomePage() {
  const [camisetas, hoodies, pantalones, bermudas, camisas, chaquetas, accesorios, sale, allNew] =
    await Promise.all([
      getByCategory("camisetas", 8),
      getByCategory("hoodies", 8),
      getByCategory("pantalones", 8),
      getByCategory("bermudas", 8),
      getByCategory("camisas", 8),
      getByCategory("chaquetas", 8),
      getByCategory("accesorios", 8),
      getByCategory("sale", 8),
      getAll(8),
    ]);

  function imgs(p: { images: string }) {
    return JSON.parse(p.images) as string[];
  }

  return (
    <>
      <NewsletterModal />

      {/* ── HERO INOVA ─────────────────────────────────────── */}
      <section className="relative bg-black overflow-hidden" style={{ minHeight: "90vh" }}>
        {/* Retro grid */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-10" />
          <div
            className="absolute bottom-0 left-0 right-0"
            style={{
              height: "70%",
              backgroundImage:
                "linear-gradient(rgba(0,210,255,0.18) 1px, transparent 1px)," +
                "linear-gradient(90deg, rgba(0,210,255,0.18) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              transform: "perspective(500px) rotateX(45deg)",
              transformOrigin: "bottom",
            }}
          />
          {/* Stars */}
          {Array.from({ length: 60 }).map((_, i) => (
            <div key={i} className="absolute rounded-full bg-white"
              style={{
                width: Math.random() > 0.85 ? 2 : 1,
                height: Math.random() > 0.85 ? 2 : 1,
                opacity: Math.random() * 0.6 + 0.2,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 55}%`,
              }} />
          ))}
        </div>

        {/* Glowing planet */}
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-10">
          <div className="w-36 h-36 md:w-52 md:h-52 rounded-full"
            style={{
              background: "radial-gradient(circle at 38% 35%, #00e5ff 0%, #0077aa 40%, #001a33 75%, #000 100%)",
              boxShadow: "0 0 80px 20px rgba(0,200,255,0.25), 0 0 200px 40px rgba(0,150,200,0.1)",
            }} />
        </div>

        {/* INOVA text */}
        <div className="relative z-20 flex flex-col items-center justify-center" style={{ minHeight: "90vh" }}>
          <p className="text-cyan-400 text-[11px] tracking-[0.6em] uppercase mb-4 animate-fade-in">
            SS 2025 · COLLECTION
          </p>
          <h1
            className="text-[20vw] md:text-[14vw] font-black text-transparent leading-none animate-fade-up"
            style={{
              WebkitTextStroke: "2px rgba(0,230,255,0.85)",
              fontFamily: "'Impact','Arial Black',sans-serif",
              letterSpacing: "0.04em",
              filter: "drop-shadow(0 0 40px rgba(0,200,255,0.4))",
            }}
          >
            INOVA
          </h1>
          <p className="text-gray-500 text-xs tracking-[0.4em] uppercase mt-3 animate-fade-in delay-300">
            Moda urbana · Colombia
          </p>
          <Link
            href="/products"
            className="mt-10 border border-white/30 text-white text-xs font-bold uppercase tracking-widest px-8 py-3.5
              hover:bg-white hover:text-black transition-all duration-300 animate-fade-up delay-400"
          >
            Ver colección →
          </Link>

          {/* Bottom row of images */}
          <div className="absolute bottom-8 left-4 right-4 flex justify-center gap-3">
            {[
              "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=200&q=70",
              "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=200&q=70",
              "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=200&q=70",
              "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=200&q=70",
              "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=200&q=70",
            ].map((src, i) => (
              <div key={i}
                className={`relative overflow-hidden rounded-sm border border-white/10 animate-fade-up`}
                style={{ width: 64, height: 80, animationDelay: `${500 + i * 80}ms` }}>
                <Image src={src} alt="" fill className="object-cover opacity-60 hover:opacity-90 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TICKER ─────────────────────────────────────────── */}
      <div className="bg-black border-t border-b border-white/10 py-3 overflow-hidden">
        <div className="marquee-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((t, i) => (
            <span key={i} className="text-white text-[11px] font-bold uppercase tracking-[0.3em] px-8 opacity-60">
              {t} <span className="opacity-30 ml-4">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── CATEGORIES GRID ─────────────────────────────────── */}
      <section className="px-4 py-14 max-w-screen-xl mx-auto">
        <AnimateIn animation="fade-up">
          <h2 className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-1">Explorar</h2>
          <h3 className="text-2xl font-black uppercase tracking-wider mb-8">Colecciones</h3>
        </AnimateIn>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {CATEGORIES.map((cat, i) => (
            <AnimateIn key={cat.slug} animation="scale-in" delay={i * 60}>
              <Link href={`/products?category=${cat.slug}`}
                className="group relative overflow-hidden block" style={{ aspectRatio: "3/4" }}>
                <Image src={cat.img} alt={cat.label} fill className="object-cover card-img" sizes="(max-width:768px) 50vw, 25vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent
                  group-hover:from-black/90 transition-all duration-500" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-black text-base uppercase tracking-wider">{cat.label}</p>
                  <div className="mt-1 h-px bg-white w-0 group-hover:w-full transition-all duration-500" />
                </div>
              </Link>
            </AnimateIn>
          ))}
        </div>
      </section>

      {/* ── NOVEDADES ───────────────────────────────────────── */}
      <SectionGrid title="Novedades" subtitle="Recién llegados" link="/products?sort=newest" products={allNew} imgs={imgs} />

      {/* ── FULL-WIDTH BANNER ───────────────────────────────── */}
      <AnimateIn animation="fade-in">
        <section className="relative overflow-hidden bg-black py-24 text-center">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1400&q=80"
              alt="banner"
              fill
              className="object-cover opacity-25"
            />
          </div>
          <div className="relative z-10 px-4">
            <AnimateIn animation="fade-up">
              <p className="text-cyan-400 text-[11px] tracking-[0.5em] uppercase mb-3">Temporada SS25</p>
              <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-wider mb-6">
                Viste diferente.
              </h2>
              <Link href="/products"
                className="inline-block bg-white text-black px-10 py-4 text-sm font-black uppercase tracking-widest
                  hover:bg-cyan-400 transition-colors duration-300">
                Comprar ahora
              </Link>
            </AnimateIn>
          </div>
        </section>
      </AnimateIn>

      {/* ── CAMISETAS ───────────────────────────────────────── */}
      <SectionGrid title="Camisetas" subtitle="Gráficos exclusivos" link="/products?category=camisetas" products={camisetas} imgs={imgs} />

      {/* ── HOODIES ─────────────────────────────────────────── */}
      <section className="bg-[#0a0a0a] py-14">
        <div className="px-4 max-w-screen-xl mx-auto">
          <AnimateIn animation="slide-right">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-600 mb-1">Temporada</p>
                <h3 className="text-2xl font-black uppercase tracking-wider text-white">Hoodies</h3>
              </div>
              <Link href="/products?category=hoodies" className="text-xs text-gray-400 link-underline">Ver todo →</Link>
            </div>
          </AnimateIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {hoodies.map((p, i) => (
              <AnimateIn key={p.id} animation="fade-up" delay={i * 60}>
                <ProductCard id={p.id} name={p.name} price={p.price} image={imgs(p)[0] || ""} category={p.category} dark />
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── SALE BANNER ─────────────────────────────────────── */}
      <AnimateIn animation="fade-in">
        <section className="bg-black py-20 text-center border-t border-b border-yellow-400/20">
          <AnimateIn animation="scale-in">
            <p className="text-yellow-400 text-[11px] tracking-[0.5em] uppercase mb-3">Hasta 50% off</p>
            <h2 className="text-6xl md:text-9xl font-black text-yellow-400 uppercase tracking-wider mb-8"
              style={{ fontFamily: "'Impact','Arial Black',sans-serif" }}>
              SALE
            </h2>
            <Link href="/products?category=sale"
              className="inline-block bg-yellow-400 text-black px-14 py-5 text-sm font-black uppercase tracking-widest
                hover:bg-yellow-300 transition-colors duration-200">
              Ver ofertas
            </Link>
          </AnimateIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-12 px-4 max-w-screen-xl mx-auto">
            {sale.map((p, i) => (
              <AnimateIn key={p.id} animation="fade-up" delay={i * 70}>
                <ProductCard id={p.id} name={p.name} price={p.price} image={imgs(p)[0] || ""} category={p.category} dark badge="SALE" />
              </AnimateIn>
            ))}
          </div>
        </section>
      </AnimateIn>

      {/* ── PANTALONES ──────────────────────────────────────── */}
      <SectionGrid title="Pantalones" subtitle="Denim & más" link="/products?category=pantalones" products={pantalones} imgs={imgs} />

      {/* ── TWO-COL FEATURE ─────────────────────────────────── */}
      <section className="grid md:grid-cols-2 min-h-[60vh]">
        <AnimateIn animation="slide-right" className="relative overflow-hidden bg-gray-100">
          <Image
            src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80"
            alt="Camisas"
            fill
            className="object-cover card-img"
          />
          <div className="absolute inset-0 bg-black/30 hover:bg-black/20 transition-colors" />
          <div className="absolute bottom-8 left-8 text-white">
            <p className="text-xs tracking-widest uppercase opacity-70 mb-1">Nueva llegada</p>
            <h3 className="text-3xl font-black uppercase">Camisas</h3>
            <Link href="/products?category=camisas"
              className="inline-block mt-4 border border-white text-white text-xs font-bold uppercase tracking-widest
                px-6 py-2.5 hover:bg-white hover:text-black transition-colors">
              Ver camisas
            </Link>
          </div>
        </AnimateIn>
        <AnimateIn animation="slide-left" className="relative overflow-hidden bg-black">
          <Image
            src="https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&q=80"
            alt="Chaquetas"
            fill
            className="object-cover card-img opacity-80"
          />
          <div className="absolute inset-0 bg-black/30 hover:bg-black/20 transition-colors" />
          <div className="absolute bottom-8 left-8 text-white">
            <p className="text-xs tracking-widest uppercase opacity-70 mb-1">Essentials</p>
            <h3 className="text-3xl font-black uppercase">Chaquetas</h3>
            <Link href="/products?category=chaquetas"
              className="inline-block mt-4 border border-white text-white text-xs font-bold uppercase tracking-widest
                px-6 py-2.5 hover:bg-white hover:text-black transition-colors">
              Ver chaquetas
            </Link>
          </div>
        </AnimateIn>
      </section>

      {/* ── CAMISAS ─────────────────────────────────────────── */}
      <SectionGrid title="Camisas" subtitle="Urbano & casual" link="/products?category=camisas" products={camisas} imgs={imgs} />

      {/* ── BERMUDAS ────────────────────────────────────────── */}
      <SectionGrid title="Bermudas" subtitle="Para el calor" link="/products?category=bermudas" products={bermudas} imgs={imgs} bg="#f8f8f8" />

      {/* ── CHAQUETAS ───────────────────────────────────────── */}
      <section className="bg-[#0a0a0a] py-14">
        <div className="px-4 max-w-screen-xl mx-auto">
          <AnimateIn animation="slide-right">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-600 mb-1">Outerwear</p>
                <h3 className="text-2xl font-black uppercase tracking-wider text-white">Chaquetas</h3>
              </div>
              <Link href="/products?category=chaquetas" className="text-xs text-gray-400 link-underline">Ver todo →</Link>
            </div>
          </AnimateIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {chaquetas.map((p, i) => (
              <AnimateIn key={p.id} animation="fade-up" delay={i * 60}>
                <ProductCard id={p.id} name={p.name} price={p.price} image={imgs(p)[0] || ""} category={p.category} dark />
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACCESORIOS ──────────────────────────────────────── */}
      <SectionGrid title="Accesorios" subtitle="Completa el look" link="/products?category=accesorios" products={accesorios} imgs={imgs} />
    </>
  );
}

/* ── Reusable section grid ────────────────────────────────── */
function SectionGrid({
  title, subtitle, link, products, imgs, bg = "#fff", dark = false,
}: {
  title: string; subtitle: string; link: string;
  products: Array<{ id: string; name: string; price: number; images: string; category: string }>;
  imgs: (p: { images: string }) => string[];
  bg?: string; dark?: boolean;
}) {
  return (
    <section className="py-14 px-4 max-w-screen-xl mx-auto" style={{ background: bg }}>
      <AnimateIn animation="fade-up">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-1">{subtitle}</p>
            <h3 className="text-2xl font-black uppercase tracking-wider">{title}</h3>
          </div>
          <Link href={link} className="text-xs text-gray-500 link-underline">Ver todo →</Link>
        </div>
      </AnimateIn>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {products.map((p, i) => (
          <AnimateIn key={p.id} animation="fade-up" delay={i * 60}>
            <ProductCard
              id={p.id} name={p.name} price={p.price}
              image={imgs(p)[0] || ""} category={p.category} dark={dark}
            />
          </AnimateIn>
        ))}
      </div>
    </section>
  );
}
