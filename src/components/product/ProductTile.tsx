import Link from "next/link";
import Image from "next/image";
import { showPrice } from "@/lib/format";
import { categoryLabel, type ProductSummary } from "@/lib/catalog";

/** The garment's frame: its photograph when there is one, otherwise its name set large. */
export function ProductFrame({ product, priority = false, sizes = "(min-width: 60rem) 30vw, 45vw" }: { product: ProductSummary; priority?: boolean; sizes?: string }) {
  const tag = !product.priced ? "Próximamente" : product.soldOut ? "Agotado" : null;
  return (
    <>
      {product.image ? (
        <Image src={product.image} alt={product.name} fill sizes={sizes} priority={priority} />
      ) : (
        <>
          <span className="tile__kind">{categoryLabel(product.category)}</span>
          <span className="tile__type" aria-hidden="true">{product.name}</span>
        </>
      )}
      {tag && <span className="tile__tag">{tag}</span>}
    </>
  );
}

export default function ProductTile({ product, priority }: { product: ProductSummary; priority?: boolean }) {
  return (
    <article className="tile">
      <Link href={`/products/${product.id}`} className="tile__link">
        <div className="tile__frame">
          <ProductFrame product={product} priority={priority} />
        </div>
        <h3 className="tile__name">{product.name}</h3>
      </Link>
      <p className={`tile__price ${product.priced ? "" : "is-pending"}`}>{showPrice(product.price)}</p>
    </article>
  );
}
