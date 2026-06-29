import { prisma } from "@/lib/db";
import ProductCard from "@/components/ui/ProductCard";

interface Props { searchParams: Promise<{ category?: string; sort?: string }> }

export default async function ProductsPage({ searchParams }: Props) {
  const { category, sort } = await searchParams;

  const products = await prisma.product.findMany({
    where: category ? { category } : undefined,
    include: { variants: true },
    orderBy: sort === "newest" ? { createdAt: "desc" } : { name: "asc" },
  });

  const categories = ["Todos", "camisetas", "hoodies", "denim", "accesorios", "sale"];

  return (
    <div className="max-w-screen-xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-sm font-black uppercase tracking-widest">
          {category ? category.charAt(0).toUpperCase() + category.slice(1) : "Todos los Productos"}
        </h1>
        <span className="text-xs text-gray-400">{products.length} productos</span>
      </div>

      {/* Category filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
        {categories.map((cat) => (
          <a
            key={cat}
            href={cat === "Todos" ? "/products" : `/products?category=${cat}`}
            className={`flex-shrink-0 px-4 py-1.5 text-xs font-semibold uppercase border transition-colors ${
              (cat === "Todos" && !category) || cat === category
                ? "bg-black text-white border-black"
                : "border-gray-300 hover:border-black"
            }`}
          >
            {cat}
          </a>
        ))}
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-sm">No hay productos en esta categoría.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {products.map((product) => {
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
      )}
    </div>
  );
}
