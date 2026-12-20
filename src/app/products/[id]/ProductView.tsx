"use client";

import { useState } from "react";
import { imagesForColor } from "@/lib/catalog";
import AddToCartButton from "./AddToCartButton";
import Gallery from "./Gallery";

interface Variant { id: string; size: string; color: string; stock: number }

/** The gallery and the buy box share one colour: choosing Ruta Pink shows the Ruta Pink photographs. */
export default function ProductView({
  product,
  images,
  head,
  children,
}: {
  product: { id: string; name: string; price: number; variants: Variant[] };
  images: string[];
  head: React.ReactNode;
  children: React.ReactNode;
}) {
  const first = product.variants.find((v) => v.stock > 0) ?? product.variants[0];
  const [color, setColor] = useState(first?.color ?? "");
  const shown = imagesForColor(images, color);

  return (
    <div className="pdp">
      <Gallery key={color} images={shown} name={color ? `${product.name}, ${color}` : product.name} />
      <div className="pdp__buy">
        {head}
        <AddToCartButton product={{ ...product, image: shown[0] ?? "" }} color={color} onColorChange={setColor} comingSoon={images.length === 0} />
        {children}
      </div>
    </div>
  );
}
