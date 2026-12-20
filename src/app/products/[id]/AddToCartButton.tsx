"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/store/cart";

interface Variant { id: string; size: string; color: string; stock: number }

interface Props {
  product: { id: string; name: string; price: number; image: string; variants: Variant[] };
}

export default function AddToCartButton({ product }: Props) {
  const { addItem, openCart } = useCart();
  const firstInStock = product.variants.find((v) => v.stock > 0) ?? product.variants[0];
  const [size, setSize] = useState(firstInStock?.size ?? "");
  const [color, setColor] = useState(firstInStock?.color ?? "");
  const [added, setAdded] = useState(false);

  const sizes = [...new Set(product.variants.map((v) => v.size))];
  const colors = [...new Set(product.variants.map((v) => v.color))];
  const variant = product.variants.find((v) => v.size === size && v.color === color);
  const stockFor = (s: string, c: string) => product.variants.find((v) => v.size === s && v.color === c)?.stock ?? 0;
  const priced = product.price > 0;
  const available = priced && !!variant && variant.stock > 0;

  function add() {
    if (!variant || !available) return false;
    addItem({ variantId: variant.id, productId: product.id, name: product.name, price: product.price, image: product.image, size, color, quantity: 1 });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
    return true;
  }

  return (
    <div className="buy">
      {colors.length > 0 && (
        <fieldset className="opts">
          <legend>Color <span>{color}</span></legend>
          <div className="opts__row">
            {colors.map((c) => (
              <button key={c} type="button" className="opt" aria-pressed={color === c} onClick={() => setColor(c)}>{c}</button>
            ))}
          </div>
        </fieldset>
      )}

      {sizes.length > 0 && (
        <fieldset className="opts">
          <legend>Talla <span>{size}</span></legend>
          <div className="opts__row">
            {sizes.map((s) => (
              <button key={s} type="button" className="opt" aria-pressed={size === s} disabled={priced && stockFor(s, color) <= 0} onClick={() => setSize(s)}>
                {s}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <p className="stock" aria-live="polite">
        {!priced ? "Todavía no está a la venta." : !variant ? "Elige color y talla." : variant.stock <= 0 ? "Agotado en esta combinación." : variant.stock <= 3 ? `Quedan ${variant.stock}.` : "Disponible."}
      </p>

      {!priced ? (
        <div className="buy__actions">
          <Link href="/#lista" className="btn btn--primary btn--block">Avísame cuando salga</Link>
        </div>
      ) : (
      <div className="buy__actions">
        <button type="button" onClick={add} disabled={!available} className="btn btn--block">
          {added ? "Añadido al carrito" : "Añadir a la cesta"}
        </button>
        <button type="button" onClick={() => add() && openCart()} disabled={!available} className="btn btn--primary btn--block">
          Comprar ahora
        </button>
      </div>
      )}
    </div>
  );
}
