import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import Image from "next/image";
import AddToCartButton from "./AddToCartButton";
import ProductCard from "@/components/ui/ProductCard";

interface Params { params: Promise<{ id: string }> }

export default async function ProductPage({ params }: Params) {
  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { id },
    include: { variants: true },
  });
  if (!product) notFound();

  const images = JSON.parse(product.images) as string[];
  const sizes = [...new Set(product.variants.map((v) => v.size))];
  const colors = [...new Set(product.variants.map((v) => v.color))];

  const recommended = await prisma.product.findMany({
    where: { category: product.category, NOT: { id: product.id } },
    include: { variants: true },
    take: 4,
  });

  return (
    <div className="max-w-screen-xl mx-auto">
      {/* Product hero */}
      <div className="md:grid md:grid-cols-2 md:min-h-screen">
        {/* Image */}
        <div className="bg-gray-100 aspect-square md:aspect-auto relative">
          {images[0] ? (
            <Image src={images[0]} alt={product.name} fill className="object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-300">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21 15 16 10 5 21"/>
              </svg>
            </div>
          )}
          {/* Image thumbnails */}
          {images.length > 1 && (
            <div className="absolute bottom-3 left-3 flex gap-1">
              {images.slice(0, 3).map((img, i) => (
                <div key={i} className="w-12 h-12 bg-white overflow-hidden relative">
                  <Image src={img} alt="" fill className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="px-4 py-6 md:px-8 md:py-10 flex flex-col">
          {/* Breadcrumb */}
          <div className="flex gap-1 text-xs text-gray-400 mb-4">
            <span>Inicio</span><span>/</span>
            <span className="capitalize">{product.category}</span><span>/</span>
            <span className="text-black">{product.name}</span>
          </div>

          {/* Variant type icons */}
          <div className="flex gap-2 mb-3">
            <div className="w-8 h-8 border border-gray-300 bg-gray-100" />
            <div className="w-8 h-8 border border-gray-300 bg-white" />
          </div>

          <h1 className="text-xl font-black uppercase tracking-wide mb-1">{product.name}</h1>
          <p className="text-lg font-bold mb-1">${product.price.toLocaleString("es-CO")}</p>
          <p className="text-xs text-green-600 mb-4">En stock · Envío 2-3 días hábiles</p>

          {/* Size selector */}
          {sizes.length > 0 && (
            <div className="mb-4">
              <p className="text-xs font-semibold uppercase tracking-wider mb-2">Talla</p>
              <div className="flex gap-2 flex-wrap">
                {sizes.map((size) => (
                  <span key={size} className="px-3 py-1.5 border border-gray-300 text-xs font-semibold cursor-pointer hover:border-black hover:bg-black hover:text-white transition-colors">
                    {size}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Color selector */}
          {colors.length > 0 && (
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-wider mb-2">Color</p>
              <div className="flex gap-2">
                {colors.map((color) => (
                  <span key={color} className="text-xs px-3 py-1.5 border border-gray-300 cursor-pointer hover:border-black hover:bg-black hover:text-white transition-colors">
                    {color}
                  </span>
                ))}
              </div>
            </div>
          )}

          <AddToCartButton
            product={{
              id: product.id,
              name: product.name,
              price: product.price,
              image: images[0] || "",
              variants: product.variants,
            }}
          />

          {/* Description */}
          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-xs font-semibold uppercase tracking-wider mb-2">Descripción</p>
            <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
          </div>
        </div>
      </div>

      {/* Recommended */}
      {recommended.length > 0 && (
        <section className="px-4 py-8">
          <h2 className="text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
            Recomendados <span className="w-2 h-2 bg-black rounded-full inline-block" />
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {recommended.map((p) => {
              const imgs = JSON.parse(p.images) as string[];
              return (
                <ProductCard key={p.id} id={p.id} name={p.name} price={p.price} image={imgs[0] || ""} category={p.category} />
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
