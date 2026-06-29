"use client";

import Link from "next/link";
import Image from "next/image";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  dark?: boolean;
  badge?: string;
}

export default function ProductCard({
  id, name, price, originalPrice, image, category, dark, badge,
}: ProductCardProps) {
  const discount = originalPrice
    ? Math.round((1 - price / originalPrice) * 100)
    : null;

  return (
    <Link href={`/products/${id}`} className="group block">
      {/* Image container */}
      <div
        className={`relative overflow-hidden ${dark ? "bg-gray-900" : "bg-[#f5f5f5]"}`}
        style={{ aspectRatio: "3/4" }}
      >
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover card-img"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none"
              stroke={dark ? "#444" : "#ccc"} strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
          </div>
        )}

        {/* Badge */}
        {(badge || discount) && (
          <div className="absolute top-2 left-2 z-10">
            {discount && (
              <span className="bg-black text-white text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider">
                -{discount}%
              </span>
            )}
            {badge && !discount && (
              <span className="bg-white text-black text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider">
                {badge}
              </span>
            )}
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

        {/* Quick view */}
        <div className="absolute bottom-3 left-3 right-3 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <div className="bg-white text-black text-[11px] font-bold uppercase tracking-widest py-2.5 text-center">
            Ver producto
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="mt-2.5 px-0.5">
        <p className={`text-[10px] uppercase tracking-[0.15em] ${dark ? "text-gray-500" : "text-gray-400"}`}>
          Nivora
        </p>
        <p className={`text-[13px] font-semibold mt-0.5 leading-tight ${dark ? "text-white" : "text-black"}`}
          style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {name}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <p className={`text-[13px] font-bold ${dark ? "text-white" : "text-black"}`}>
            ${price.toLocaleString("es-CO")}
          </p>
          {originalPrice && (
            <p className="text-[12px] line-through text-gray-400">
              ${originalPrice.toLocaleString("es-CO")}
            </p>
          )}
        </div>
        {/* Size pills */}
        <div className="flex gap-1 mt-1.5 flex-wrap">
          {["XS","S","M","L","XL"].map((s) => (
            <span key={s}
              className={`text-[9px] px-1.5 py-0.5 border transition-colors
              ${dark ? "border-gray-700 text-gray-500 hover:border-gray-400" : "border-gray-200 text-gray-400 hover:border-black"}`}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
