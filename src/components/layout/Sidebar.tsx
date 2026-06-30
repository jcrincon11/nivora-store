"use client";

import Link from "next/link";
import { useState } from "react";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const categories = [
  { label: "Camisetas",  href: "/products?category=camisetas",  emoji: "👕" },
  { label: "Hoodies",    href: "/products?category=hoodies",    emoji: "🧥" },
  { label: "Pantalones", href: "/products?category=pantalones", emoji: "👖" },
  { label: "Bermudas",   href: "/products?category=bermudas",   emoji: "🩳" },
  { label: "Camisas",    href: "/products?category=camisas",    emoji: "👔" },
  { label: "Chaquetas",  href: "/products?category=chaquetas",  emoji: "🧣" },
  { label: "Accesorios", href: "/products?category=accesorios", emoji: "🎩" },
];

const secondary = [
  { label: "Novedades",    href: "/products?sort=newest" },
  { label: "Sale",         href: "/products?category=sale" },
  { label: "Colecciones",  href: "/collections" },
];

const account = [
  { label: "Acceso",       href: "/auth/login" },
  { label: "Registro",     href: "/auth/register" },
  { label: "Mis pedidos",  href: "/account/orders" },
  { label: "Direcciones",  href: "/account/addresses" },
  { label: "Contacto",     href: "/contact" },
];

export default function Sidebar({ open, onClose }: SidebarProps) {
  const [catOpen, setCatOpen] = useState(true);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 z-40 transition-all duration-500"
        style={{
          background: open ? "rgba(0,0,0,0.55)" : "transparent",
          pointerEvents: open ? "auto" : "none",
          backdropFilter: open ? "blur(4px)" : "none",
        }}
      />

      {/* Panel */}
      <aside
        className="fixed top-0 left-0 h-full z-50 bg-white flex flex-col"
        style={{
          width: 300,
          transform: open ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 0.45s cubic-bezier(.16,1,.3,1)",
          boxShadow: open ? "6px 0 40px rgba(0,0,0,0.15)" : "none",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <Link href="/" onClick={onClose} className="text-xl font-black tracking-widest uppercase">
            Nivora
          </Link>
          <button onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
            </svg>
          </button>
        </div>

        {/* Scrollable nav */}
        <nav className="flex-1 overflow-y-auto px-6 py-4 space-y-1">

          {/* Categorías */}
          <button
            onClick={() => setCatOpen(!catOpen)}
            className="w-full flex items-center justify-between py-2 text-[11px] font-bold uppercase tracking-[0.25em] text-gray-400 hover:text-black transition-colors"
          >
            <span>Comprar por categoría</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
              style={{ transform: catOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s ease" }}>
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </button>

          <div style={{
            maxHeight: catOpen ? 400 : 0,
            overflow: "hidden",
            transition: "max-height 0.4s cubic-bezier(.16,1,.3,1)",
          }}>
            {categories.map((cat, i) => (
              <Link key={cat.href} href={cat.href} onClick={onClose}
                className="group flex items-center justify-between py-3 border-b border-gray-50
                  text-sm font-semibold hover:pl-2 transition-all duration-200"
                style={{ transitionDelay: catOpen ? `${i * 30}ms` : "0ms" }}
              >
                <span className="flex items-center gap-3">
                  <span className="text-base">{cat.emoji}</span>
                  {cat.label}
                </span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  className="opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 transition-transform">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            ))}
          </div>

          {/* Divider */}
          <div className="pt-4 pb-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-gray-400">Explorar</p>
          </div>
          {secondary.map((item) => (
            <Link key={item.href} href={item.href} onClick={onClose}
              className="group flex items-center justify-between py-2.5 text-sm font-semibold
                hover:pl-2 transition-all duration-200 border-b border-gray-50">
              {item.label}
              {item.label === "Sale" && (
                <span className="bg-yellow-400 text-black text-[10px] font-black px-2 py-0.5 uppercase">Hot</span>
              )}
            </Link>
          ))}

          {/* Account */}
          <div className="pt-4 pb-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-gray-400">Cuenta</p>
          </div>
          {account.map((item) => (
            <Link key={item.href} href={item.href} onClick={onClose}
              className="block py-2 text-sm text-gray-500 hover:text-black hover:pl-2 transition-all duration-200">
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50">
          <div className="flex gap-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
              className="text-gray-400 hover:text-black transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
              </svg>
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer"
              className="text-gray-400 hover:text-black transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.3a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V9.05a8.16 8.16 0 0 0 4.77 1.52V7.12a4.85 4.85 0 0 1-1.01-.43z"/>
              </svg>
            </a>
          </div>
          <p className="text-[10px] text-gray-400 mt-3">© {new Date().getFullYear()} Nivora SAS · Colombia</p>
        </div>
      </aside>
    </>
  );
}
