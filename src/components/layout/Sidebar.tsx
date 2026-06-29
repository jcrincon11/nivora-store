"use client";

import Link from "next/link";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

interface MenuItem {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
}

const menuItems: MenuItem[] = [
  { label: "Colecciones", href: "/collections" },
  {
    label: "Compra por Producto",
    children: [
      { label: "Camisetas", href: "/products?category=camisetas" },
      { label: "Hoodies", href: "/products?category=hoodies" },
      { label: "Jeans / Denim", href: "/products?category=denim" },
      { label: "Accesorios", href: "/products?category=accesorios" },
    ],
  },
  { label: "Sale", href: "/products?category=sale" },
  { label: "Novedades", href: "/products?sort=newest" },
];

export default function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-white z-50 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <span className="font-bold text-lg tracking-widest uppercase">Nivora</span>
          <button onClick={onClose} className="p-1 hover:opacity-70">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18" /><path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <nav className="p-4 overflow-y-auto h-[calc(100%-130px)]">
          {menuItems.map((item) => (
            <div key={item.label} className="mb-2">
              {item.href ? (
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="block py-3 text-sm font-semibold uppercase tracking-wider border-b border-gray-100 hover:opacity-70"
                >
                  {item.label}
                </Link>
              ) : (
                <>
                  <p className="py-3 text-sm font-semibold uppercase tracking-wider border-b border-gray-100 text-gray-400">
                    {item.label}
                  </p>
                  {item.children && (
                    <div className="pl-4 mt-1 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          onClick={onClose}
                          className="block py-2 text-sm hover:opacity-70"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </nav>

        <div className="absolute bottom-8 left-4 right-4 text-xs text-gray-400 space-y-1 border-t pt-4">
          <Link href="/auth/login" onClick={onClose} className="block hover:text-black py-1">Acceso</Link>
          <Link href="/auth/register" onClick={onClose} className="block hover:text-black py-1">Registro</Link>
          <Link href="/contact" onClick={onClose} className="block hover:text-black py-1">Contacto</Link>
        </div>
      </aside>
    </>
  );
}
