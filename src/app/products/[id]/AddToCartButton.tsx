"use client";

import { useState } from "react";
import { useCart } from "@/store/cart";

interface Variant {
  id: string;
  size: string;
  color: string;
  stock: number;
}

interface Props {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
    variants: Variant[];
  };
}

export default function AddToCartButton({ product }: Props) {
  const { addItem, openCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(product.variants[0]?.size || "");
  const [selectedColor, setSelectedColor] = useState(product.variants[0]?.color || "");
  const [added, setAdded] = useState(false);

  const sizes = [...new Set(product.variants.map((v) => v.size))];
  const colors = [...new Set(product.variants.map((v) => v.color))];

  function getVariant() {
    return product.variants.find((v) => v.size === selectedSize && v.color === selectedColor);
  }

  function handleAddToCart() {
    const variant = getVariant();
    if (!variant) return;
    addItem({
      variantId: variant.id,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize,
      color: selectedColor,
      quantity: 1,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  function handleBuyNow() {
    handleAddToCart();
    openCart();
  }

  return (
    <div className="space-y-3 mt-4">
      {sizes.length > 0 && (
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider mb-2">Talla</p>
          <div className="flex gap-2 flex-wrap">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-3 py-1.5 border text-xs font-semibold transition-colors ${selectedSize === size ? "border-black bg-black text-white" : "border-gray-300 hover:border-black"}`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {colors.length > 0 && (
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider mb-2">Color</p>
          <div className="flex gap-2 flex-wrap">
            {colors.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`px-3 py-1.5 border text-xs transition-colors ${selectedColor === color ? "border-black bg-black text-white" : "border-gray-300 hover:border-black"}`}
              >
                {color}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={handleAddToCart}
        className={`w-full py-3.5 text-sm font-black uppercase tracking-widest border-2 transition-colors ${added ? "border-green-600 bg-green-600 text-white" : "border-black bg-white text-black hover:bg-black hover:text-white"}`}
      >
        {added ? "✓ Añadido" : "Añadir a la cesta"}
      </button>

      <button
        onClick={handleBuyNow}
        className="w-full py-3.5 bg-black text-white text-sm font-black uppercase tracking-widest hover:bg-gray-900 transition-colors"
      >
        Comprar ahora
      </button>
    </div>
  );
}
