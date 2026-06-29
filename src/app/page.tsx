import Link from "next/link";
import { prisma } from "@/lib/db";
import ProductCard from "@/components/ui/ProductCard";
import NewsletterModal from "@/components/ui/NewsletterModal";

async function getProducts(category?: string, limit = 8) {
  return prisma.product.findMany({
    where: category ? { category } : undefined,
    include: { variants: true },
    take: limit,
    orderBy: { createdAt: "desc" },
  });
}

export default async function HomePage() {
  const [featured, denim, allProducts] = await Promise.all([
    getProducts("camisetas", 4),
    getProducts("denim", 4),
    getProducts(undefined, 12),
  ]);

  return (
    <>
      <NewsletterModal />

      {/* INOVA Hero */}
      <section className="relative bg-black overflow-hidden" style={{ minHeight: "55vw", maxHeight: 500 }}>
        <div
          className="absolute bottom-0 left-0 right-0 h-3/4"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,200,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,255,0.2) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            transform: "perspective(400px) rotateX(40deg)",
            transformOrigin: "bottom",
          }}
        />
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-28 h-28 rounded-full bg-gradient-to-b from-teal-400 via-cyan-500 to-transparent opacity-70" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full pt-10 pb-6">
          <h1
            className="text-6xl md:text-9xl font-black text-transparent"
            style={{
              WebkitTextStroke: "2px rgba(0,220,255,0.9)",
              fontFamily: "'Impact', 'Arial Black', sans-serif",
              letterSpacing: "0.06em",
            }}
          >
            INOVA
          </h1>
          <p className="text-cyan-400 text-[10px] tracking-[0.5em] uppercase mt-1">Collection</p>
          <div className="flex gap-2 mt-6">
            {[0, 1, 2].map((n) => (
              <div key={n} className="w-20 h-20 md:w-28 md:h-28 bg-gray-800 rounded overflow-hidden flex items-center justify-center text-gray-600 text-xs border border-gray-700">
                foto
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="px-4 py-8 max-w-screen-xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xs font-bold uppercase tracking-widest">Nueva Colección</h2>
          <Link href="/products" className="text-xs underline hover:opacity-70">Ver todo</Link>
        </div>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {(featured.length > 0 ? featured : allProducts).slice(0, 4).map((product) => {
            const images = JSON.parse(product.images) as string[];
            return (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                image={images[0] || ""}
                category={product.category}
              />
            );
          })}
        </div>
      </section>

      {/* SALE Section */}
      <section className="bg-black py-14 px-4 text-center">
        <div className="max-w-screen-xl mx-auto">
          <h2 className="text-white text-5xl md:text-7xl font-black tracking-widest uppercase mb-4">SALE</h2>
          <p className="text-gray-500 text-xs mb-8 tracking-widest">HASTA 50% DE DESCUENTO</p>
          <Link
            href="/products?category=sale"
            className="inline-block bg-yellow-400 text-black px-14 py-4 text-base font-black uppercase tracking-widest hover:bg-yellow-300 transition-colors"
          >
            SALE
          </Link>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-10">
            {allProducts.slice(0, 4).map((product) => {
              const images = JSON.parse(product.images) as string[];
              return (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  image={images[0] || ""}
                  category={product.category}
                  dark
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Denim Section */}
      <section className="px-4 py-8 max-w-screen-xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xs font-bold uppercase tracking-widest">Denim</h2>
          <Link href="/products?category=denim" className="text-xs underline hover:opacity-70">Ver todo</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {(denim.length > 0 ? denim : allProducts).slice(0, 4).map((product) => {
            const images = JSON.parse(product.images) as string[];
            return (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                image={images[0] || ""}
                category={product.category}
              />
            );
          })}
        </div>
        <div className="text-center mt-6">
          <Link
            href="/products?category=denim"
            className="inline-block border border-black px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
          >
            Ver más
          </Link>
        </div>
      </section>

      {/* All products */}
      <section className="px-4 py-8 max-w-screen-xl mx-auto">
        <h2 className="text-xs font-bold uppercase tracking-widest mb-4">Todos los productos</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {allProducts.map((product) => {
            const images = JSON.parse(product.images) as string[];
            return (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                image={images[0] || ""}
                category={product.category}
              />
            );
          })}
        </div>
      </section>
    </>
  );
}
