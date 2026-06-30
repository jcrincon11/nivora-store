import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/db";
import ProductCard from "@/components/ui/ProductCard";
import NewsletterModal from "@/components/ui/NewsletterModal";
import AnimateIn from "@/components/ui/AnimateIn";
import TextReveal from "@/components/ui/TextReveal";

async function getByCat(cat: string, n = 8) {
  return prisma.product.findMany({
    where: { category: cat },
    include: { variants: true },
    take: n,
    orderBy: { createdAt: "desc" },
  });
}
async function getAll(n = 8) {
  return prisma.product.findMany({ include: { variants: true }, take: n, orderBy: { createdAt: "desc" } });
}
function imgs(p: { images: string }) { return JSON.parse(p.images) as string[]; }

const TICKER = ["NUEVA COLECCIÓN ·", "ENVÍO GRATIS +$200K ·", "INOVA SS25 ·",
  "HOODIES ·", "DENIM ·", "CHAQUETAS ·", "BERMUDAS ·", "SALE 50% ·",
  "NUEVA COLECCIÓN ·", "ENVÍO GRATIS +$200K ·", "INOVA SS25 ·",
  "HOODIES ·", "DENIM ·", "CHAQUETAS ·", "BERMUDAS ·", "SALE 50% ·"];

const CATS = [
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
    await Promise.all([getByCat("camisetas",8), getByCat("hoodies",8), getByCat("pantalones",8),
      getByCat("bermudas",8), getByCat("camisas",8), getByCat("chaquetas",8),
      getByCat("accesorios",8), getByCat("sale",8), getAll(8)]);

  return (
    <>
      <NewsletterModal />

      {/* ═══ HERO ═════════════════════════════════════════════ */}
      <section className="relative bg-black overflow-hidden" style={{ minHeight: "100svh" }}>
        {/* Retro perspective grid */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/60 to-black z-10" />
          <div className="absolute bottom-0 left-0 right-0 z-0"
            style={{
              height: "65%",
              backgroundImage:
                "linear-gradient(rgba(0,210,255,0.2) 1px,transparent 1px)," +
                "linear-gradient(90deg,rgba(0,210,255,0.2) 1px,transparent 1px)",
              backgroundSize: "50px 50px",
              transform: "perspective(600px) rotateX(50deg)",
              transformOrigin: "bottom",
            }} />
          {/* Stars */}
          {Array.from({ length: 80 }).map((_, i) => (
            <div key={i} className="absolute rounded-full bg-white"
              style={{
                width: Math.random() > 0.9 ? 2 : 1,
                height: Math.random() > 0.9 ? 2 : 1,
                opacity: Math.random() * 0.7 + 0.1,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 60}%`,
              }} />
          ))}
        </div>

        {/* Planet */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 z-10 animate-float">
          <div className="animate-pulse-glow rounded-full"
            style={{
              width: "clamp(120px,18vw,220px)",
              height: "clamp(120px,18vw,220px)",
              background: "radial-gradient(circle at 38% 35%,#00e5ff 0%,#0077aa 45%,#001a33 75%,#000 100%)",
            }} />
          {/* Orbit ring */}
          <div className="absolute inset-[-20px] rounded-full border border-cyan-500/20 animate-spin-slow" />
        </div>

        {/* Content */}
        <div className="relative z-20 flex flex-col items-center justify-center text-center px-4"
          style={{ minHeight: "100svh" }}>
          <p className="text-cyan-400 text-[11px] tracking-[0.7em] uppercase mb-6 animate-fade-down delay-300">
            SS 2025 · COLLECTION
          </p>

          <h1 className="font-black text-transparent leading-none animate-fade-up delay-100 hero-text-glow"
            style={{
              fontSize: "clamp(72px,18vw,200px)",
              WebkitTextStroke: "2px rgba(0,230,255,0.9)",
              fontFamily: "'Impact','Arial Black',sans-serif",
              letterSpacing: "0.04em",
            }}>
            INOVA
          </h1>

          <p className="text-gray-500 text-xs tracking-[0.45em] uppercase mt-4 animate-fade-in delay-500">
            Moda urbana · Colombia
          </p>

          {/* CTA */}
          <div className="mt-12 animate-fade-up delay-600 flex flex-col sm:flex-row gap-4 items-center">
            <Link href="/products"
              className="relative overflow-hidden group border-2 border-white/30 text-white text-xs
                font-black uppercase tracking-widest px-10 py-4 transition-all duration-300
                hover:border-white hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]">
              <span className="relative z-10">Ver colección</span>
              <span className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100
                origin-left transition-transform duration-500 ease-out" />
              <span className="absolute inset-0 z-10 flex items-center justify-center
                text-black font-black text-xs uppercase tracking-widest
                opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                Ver colección
              </span>
            </Link>
            <Link href="/products?category=sale"
              className="text-yellow-400 text-xs font-black uppercase tracking-widest
                border-b border-yellow-400/40 hover:border-yellow-400 transition-colors pb-0.5">
              SALE hasta 50% →
            </Link>
          </div>

          {/* Mini product strip */}
          <div className="absolute bottom-10 left-4 right-4 flex justify-center gap-2">
            {[
              "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=160&q=70",
              "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=160&q=70",
              "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=160&q=70",
              "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=160&q=70",
              "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=160&q=70",
              "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=160&q=70",
            ].map((src, i) => (
              <div key={i} className="animate-fade-up overflow-hidden rounded-sm border border-white/10"
                style={{ width: "clamp(44px,8vw,72px)", height: "clamp(54px,10vw,90px)", animationDelay: `${700 + i * 80}ms` }}>
                <Image src={src} alt="" fill className="object-cover opacity-50 hover:opacity-90 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 animate-fade-in delay-1000 flex flex-col items-center gap-1">
          <span className="text-white/30 text-[10px] tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </section>

      {/* ═══ TICKER ═══════════════════════════════════════════ */}
      <div className="bg-black border-y border-white/8 py-3 overflow-hidden">
        <div className="marquee-track">
          {TICKER.map((t, i) => (
            <span key={i} className="text-white/50 text-[11px] font-bold uppercase tracking-[0.3em] px-6 whitespace-nowrap">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* ═══ CATEGORIES GRID ═══════════════════════════════════ */}
      <section className="px-3 py-16 max-w-screen-xl mx-auto">
        <AnimateIn animation="fade-up" className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-1">Explorar</p>
            <TextReveal text="Colecciones" className="text-3xl font-black uppercase tracking-wider" />
          </div>
          <Link href="/collections" className="text-xs text-gray-400 link-underline hidden md:block">Ver todas →</Link>
        </AnimateIn>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {CATS.map((cat, i) => (
            <AnimateIn key={cat.slug} animation="scale-in" delay={i * 55} className="block">
              <Link href={`/products?category=${cat.slug}`}
                className="group relative overflow-hidden block" style={{ aspectRatio: "3/4" }}>
                <Image src={cat.img} alt={cat.label} fill className="object-cover card-img"
                  sizes="(max-width:768px)50vw,25vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent
                  group-hover:from-black/95 transition-all duration-500" />
                {/* Label */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="font-black text-white text-sm uppercase tracking-wider">{cat.label}</p>
                  {/* Animated bar */}
                  <div className="mt-1.5 h-px bg-white/30 relative overflow-hidden">
                    <div className="absolute inset-0 bg-cyan-400 -translate-x-full group-hover:translate-x-0
                      transition-transform duration-500 ease-out" />
                  </div>
                </div>
              </Link>
            </AnimateIn>
          ))}
        </div>
      </section>

      {/* ═══ NOVEDADES ══════════════════════════════════════════ */}
      <Section title="Novedades" sub="Recién llegados" link="/products?sort=newest" products={allNew} />

      {/* ═══ FULL-WIDTH EDITORIAL ═══════════════════════════════ */}
      <AnimateIn animation="fade-in" className="relative overflow-hidden bg-black py-28 text-center">
        <Image src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1600&q=80"
          alt="editorial" fill className="object-cover opacity-20" />
        {/* Scan lines */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.06) 2px,rgba(0,0,0,0.06) 4px)" }} />
        <div className="relative z-10 px-4">
          <AnimateIn animation="fade-up">
            <p className="text-cyan-400 text-[11px] tracking-[0.6em] uppercase mb-4">Temporada SS25</p>
          </AnimateIn>
          <TextReveal text="Viste diferente." className="text-5xl md:text-8xl font-black text-white uppercase tracking-wider mb-8 justify-center" delay={100} />
          <AnimateIn animation="fade-up" delay={400}>
            <Link href="/products"
              className="inline-block relative overflow-hidden group bg-white text-black
                px-12 py-5 text-sm font-black uppercase tracking-widest
                hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-shadow duration-500">
              <span className="relative z-10 group-hover:text-black transition-colors">Comprar ahora</span>
              <span className="absolute inset-0 bg-cyan-400 scale-x-0 group-hover:scale-x-100
                origin-left transition-transform duration-500" />
            </Link>
          </AnimateIn>
        </div>
      </AnimateIn>

      {/* ═══ CAMISETAS ══════════════════════════════════════════ */}
      <Section title="Camisetas" sub="Gráficos exclusivos" link="/products?category=camisetas" products={camisetas} />

      {/* ═══ HOODIES (dark) ═════════════════════════════════════ */}
      <DarkSection title="Hoodies" sub="Temporada" link="/products?category=hoodies" products={hoodies} />

      {/* ═══ SALE ═══════════════════════════════════════════════ */}
      <section className="bg-black py-20 text-center relative overflow-hidden">
        {/* Background lines */}
        <div className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            backgroundImage: "repeating-linear-gradient(45deg,#f5c518 0,#f5c518 1px,transparent 0,transparent 50%)",
            backgroundSize: "20px 20px",
          }} />
        <div className="relative z-10 px-4">
          <AnimateIn animation="scale-in">
            <p className="text-yellow-400/60 text-[11px] tracking-[0.6em] uppercase mb-3">Ofertas limitadas</p>
            <h2 className="text-yellow-400 font-black uppercase leading-none mb-8"
              style={{ fontSize: "clamp(80px,20vw,180px)", fontFamily: "'Impact','Arial Black',sans-serif",
                textShadow: "0 0 60px rgba(245,197,24,0.4)" }}>
              SALE
            </h2>
            <Link href="/products?category=sale"
              className="inline-block bg-yellow-400 text-black px-14 py-5 text-sm font-black uppercase
                tracking-widest hover:bg-yellow-300 hover:shadow-[0_0_40px_rgba(245,197,24,0.5)]
                transition-all duration-300">
              Ver ofertas
            </Link>
          </AnimateIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-12 max-w-screen-xl mx-auto">
            {sale.map((p, i) => (
              <AnimateIn key={p.id} animation="fade-up" delay={i * 65}>
                <ProductCard id={p.id} name={p.name} price={p.price} image={imgs(p)[0]||""} category={p.category} dark badge="SALE" />
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PANTALONES ═════════════════════════════════════════ */}
      <Section title="Pantalones" sub="Denim & más" link="/products?category=pantalones" products={pantalones} />

      {/* ═══ SPLIT BANNER ═══════════════════════════════════════ */}
      <div className="grid md:grid-cols-2 min-h-[60vh]">
        {[
          { label:"Camisas", sub:"Urbano & casual", href:"/products?category=camisas",
            img:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=900&q=80", anim:"slide-right" as const },
          { label:"Chaquetas", sub:"Outerwear", href:"/products?category=chaquetas",
            img:"https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=900&q=80", anim:"slide-left" as const },
        ].map((s) => (
          <AnimateIn key={s.label} animation={s.anim} className="relative overflow-hidden group block min-h-[40vh]">
            <Image src={s.img} alt={s.label} fill className="object-cover card-img" />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition-colors duration-500" />
            <div className="absolute bottom-8 left-8">
              <p className="text-white/60 text-[11px] uppercase tracking-[0.3em] mb-1">{s.sub}</p>
              <h3 className="text-4xl font-black text-white uppercase">{s.label}</h3>
              <Link href={s.href}
                className="inline-block mt-4 border border-white/60 text-white text-xs font-bold
                  uppercase tracking-widest px-6 py-2.5 hover:bg-white hover:text-black
                  transition-all duration-300">
                Ver {s.label.toLowerCase()} →
              </Link>
            </div>
          </AnimateIn>
        ))}
      </div>

      {/* ═══ CAMISAS ════════════════════════════════════════════ */}
      <Section title="Camisas" sub="Urbano & casual" link="/products?category=camisas" products={camisas} />

      {/* ═══ BERMUDAS ═══════════════════════════════════════════ */}
      <Section title="Bermudas" sub="Para el calor" link="/products?category=bermudas" products={bermudas} bg="#f8f8f8" />

      {/* ═══ CHAQUETAS (dark) ════════════════════════════════════ */}
      <DarkSection title="Chaquetas" sub="Outerwear" link="/products?category=chaquetas" products={chaquetas} />

      {/* ═══ ACCESORIOS ═════════════════════════════════════════ */}
      <Section title="Accesorios" sub="Completa el look" link="/products?category=accesorios" products={accesorios} />
    </>
  );
}

/* ─── Reusable light section ────────────────────────────── */
type Product = { id:string; name:string; price:number; images:string; category:string };

function Section({ title, sub, link, products, bg = "#fff" }:
  { title:string; sub:string; link:string; products:Product[]; bg?:string }) {
  return (
    <section className="py-16 px-4 max-w-screen-xl mx-auto" style={{ background:bg }}>
      <AnimateIn animation="fade-up" className="flex items-end justify-between mb-8">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-1">{sub}</p>
          <TextReveal text={title} className="text-2xl font-black uppercase tracking-wider" />
        </div>
        <Link href={link} className="text-xs text-gray-500 link-underline">Ver todo →</Link>
      </AnimateIn>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {products.map((p, i) => {
          const img = (JSON.parse(p.images) as string[])[0] || "";
          return (
            <AnimateIn key={p.id} animation="fade-up" delay={i * 55}>
              <ProductCard id={p.id} name={p.name} price={p.price} image={img} category={p.category} />
            </AnimateIn>
          );
        })}
      </div>
    </section>
  );
}

/* ─── Reusable dark section ─────────────────────────────── */
function DarkSection({ title, sub, link, products }:
  { title:string; sub:string; link:string; products:Product[] }) {
  return (
    <section className="py-16 px-4 bg-[#0a0a0a]">
      <div className="max-w-screen-xl mx-auto">
        <AnimateIn animation="slide-right" className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-600 mb-1">{sub}</p>
            <TextReveal text={title} className="text-2xl font-black uppercase tracking-wider text-white" />
          </div>
          <Link href={link} className="text-xs text-gray-500 link-underline">Ver todo →</Link>
        </AnimateIn>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {products.map((p, i) => {
            const img = (JSON.parse(p.images) as string[])[0] || "";
            return (
              <AnimateIn key={p.id} animation="fade-up" delay={i * 55}>
                <ProductCard id={p.id} name={p.name} price={p.price} image={img} category={p.category} dark />
              </AnimateIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
