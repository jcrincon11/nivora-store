"use client";

import Link from "next/link";
import Image from "next/image";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  dark?: boolean;
}

export default function ProductCard({ id, name, price, image, category, dark }: ProductCardProps) {
  return (
    <Link href={`/products/${id}`} className="group block">
      <div className={`aspect-square relative overflow-hidden ${dark ? "bg-gray-900" : "bg-gray-100"}`}>
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={dark ? "#444" : "#ccc"} strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
          </div>
        )}
        {/* Quick add badge on hover */}
        <div className="absolute bottom-2 left-2 right-2 bg-white text-black text-[10px] font-bold uppercase tracking-wider py-1.5 text-center opacity-0 group-hover:opacity-100 transition-opacity">
          Ver producto
        </div>
      </div>
      <div className="mt-2 px-0.5">
        <p className={`text-[10px] uppercase tracking-widest ${dark ? "text-gray-500" : "text-gray-400"}`}>Nivora</p>
        <p className={`text-sm font-semibold truncate mt-0.5 ${dark ? "text-white" : "text-black"}`}>{name}</p>
        <p className={`text-sm mt-0.5 ${dark ? "text-gray-300" : "text-gray-700"}`}>
          ${price.toLocaleString("es-CO")}
        </p>
        <div className="flex gap-1 mt-1">
          {["S", "M", "L", "XL"].map((s) => (
            <span key={s} className={`text-[9px] border px-1 ${dark ? "border-gray-700 text-gray-500" : "border-gray-200 text-gray-400"}`}>{s}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}
