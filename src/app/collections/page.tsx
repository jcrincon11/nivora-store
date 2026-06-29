import { prisma } from "@/lib/db";
import Link from "next/link";
import Image from "next/image";

const COLLECTIONS = [
  { slug: "camisetas", label: "Camisetas", description: "Gráficos y cortes únicos para expresar tu estilo." },
  { slug: "hoodies", label: "Hoodies", description: "Comodidad y estilo en cada temporada." },
  { slug: "denim", label: "Denim", description: "Jeans y prendas de mezclilla con diseño urbano." },
  { slug: "accesorios", label: "Accesorios", description: "Complementa tu look con nuestros accesorios." },
  { slug: "sale", label: "Sale", description: "Las mejores prendas con descuentos exclusivos." },
];

export default async function CollectionsPage() {
  const counts = await Promise.all(
    COLLECTIONS.map(async (col) => {
      const count = await prisma.product.count({ where: { category: col.slug } });
      const sample = await prisma.product.findFirst({
        where: { category: col.slug },
        select: { images: true },
      });
      return { ...col, count, sampleImage: sample ? (JSON.parse(sample.images) as string[])[0] : null };
    })
  );

  return (
    <div className="max-w-screen-xl mx-auto px-4 py-8">
      <h1 className="text-sm font-black uppercase tracking-widest mb-6">Colecciones</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {counts.map((col) => (
          <Link
            key={col.slug}
            href={`/products?category=${col.slug}`}
            className="group relative aspect-square bg-gray-100 overflow-hidden block"
          >
            {col.sampleImage ? (
              <Image src={col.sampleImage} alt={col.label} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-end p-4" />
            )}
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="font-black text-lg uppercase tracking-wider">{col.label}</p>
              <p className="text-xs text-white/70 mt-0.5">{col.count} productos</p>
            </div>
          </Link>
        ))}

        {/* INOVA special collection */}
        <Link
          href="/products?sort=newest"
          className="group relative aspect-square bg-black overflow-hidden block col-span-2 md:col-span-1"
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: "linear-gradient(rgba(0,200,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,255,0.15) 1px, transparent 1px)",
              backgroundSize: "30px 30px",
              transform: "perspective(400px) rotateX(20deg)",
              transformOrigin: "bottom",
            }}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
            <h2
              className="text-5xl font-black text-transparent"
              style={{ WebkitTextStroke: "1.5px rgba(0,220,255,0.9)", fontFamily: "Impact, sans-serif" }}
            >
              INOVA
            </h2>
            <p className="text-cyan-400 text-[10px] tracking-[0.4em] uppercase mt-1">Colección</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
