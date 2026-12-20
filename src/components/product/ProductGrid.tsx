import ProductTile from "@/components/product/ProductTile";
import type { ProductSummary } from "@/lib/catalog";

export default function ProductGrid({ products, empty, className = "tiles" }: { products: ProductSummary[]; empty?: React.ReactNode; className?: string }) {
  if (products.length === 0) return <div className="empty">{empty}</div>;
  return (
    <ul className={className}>
      {products.map((p, i) => (
        <li key={p.id}>
          <ProductTile product={p} priority={i < 2} />
        </li>
      ))}
    </ul>
  );
}
