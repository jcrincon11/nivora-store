import Link from "next/link";
import Image from "next/image";
import { showPrice } from "@/lib/format";
import { kindLabel, type ProductSummary } from "@/lib/catalog";

/**
 * The garment's frame: its front, the back on hover. Without a photograph the
 * piece is still coming: the frame says so, large, over the 931 mark.
 */
export function ProductFrame({ product, priority = false, sizes = "(min-width: 60rem) 30vw, 45vw" }: { product: ProductSummary; priority?: boolean; sizes?: string }) {
  const tag = product.comingSoon ? null : !product.priced ? "Coming soon" : product.soldOut ? "Agotado" : null;
  return (
    <>
      {product.image ? (
        <>
          <Image src={product.image} alt={product.name} fill sizes={sizes} priority={priority} className="tile__img" />
          {product.image2 && <Image src={product.image2} alt="" fill sizes={sizes} className="tile__img tile__img--back" />}
        </>
      ) : (
        <span className="tile__soon">
          <Image src="/brand/931-mark.png" alt="" width={74} height={100} className="tile__mark" />
          <span className="tile__kind">{kindLabel(product)}</span>
          <span className="tile__type">Coming soon</span>
        </span>
      )}
      {tag && <span className="tile__tag">{tag}</span>}
    </>
  );
}

export default function ProductTile({ product, priority, sizes, className = "" }: { product: ProductSummary; priority?: boolean; sizes?: string; className?: string }) {
  return (
    <article className={`tile ${className}`}>
      <Link href={`/products/${product.id}`} className="tile__link">
        <div className="tile__frame">
          <ProductFrame product={product} priority={priority} sizes={sizes} />
        </div>
        <div className="tile__line">
          <h3 className="tile__name">{product.name}</h3>
          <span className={`tile__price ${product.priced ? "" : "is-pending"}`}>{showPrice(product.price)}</span>
        </div>
        <span className="tile__kind-line">{kindLabel(product)}</span>
      </Link>
    </article>
  );
}
