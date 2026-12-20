"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useCart } from "@/store/cart";
import { useHydrated } from "@/hooks/useHydrated";
import CartModal from "@/components/cart/CartModal";
import Sidebar from "./Sidebar";
import Logo from "@/components/Logo";
import { BagIcon, MenuIcon, SearchIcon, UserIcon } from "@/components/icons";

const LINKS = [
  { label: "Hombre", href: "/products?gender=hombre" },
  { label: "Mujer", href: "/products?gender=mujer" },
  { label: "Running", href: "/products?category=running" },
  { label: "Gym", href: "/products?category=gym" },
  { label: "Accesorios", href: "/products?category=accesorios" },
];

export default function Header() {
  const { data: session } = useSession();
  const hydrated = useHydrated();
  const itemCount = useCart((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));
  const openCart = useCart((s) => s.openCart);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const count = hydrated ? itemCount : 0;
  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  return (
    <>
      <header className="nav">
        <div className="container nav__bar">
          <div className="nav__start">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="icon-btn nav__menu"
              aria-label="Abrir menú"
              aria-expanded={sidebarOpen}
              aria-controls="site-menu"
            >
              <MenuIcon />
            </button>
            <Link href="/" className="nav__brand" aria-label="931 Athletic Studio, inicio">
              <Logo size={44} priority />
            </Link>
          </div>

          <nav className="nav__links" aria-label="Principal">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href}>{l.label}</Link>
            ))}
          </nav>

          <div className="nav__tools">
            <Link href="/products#buscar" className="icon-btn" aria-label="Buscar"><SearchIcon /></Link>
            <Link href={session ? "/account/orders" : "/auth/login"} className="icon-btn" aria-label={session ? "Mi cuenta" : "Iniciar sesión"}>
              <UserIcon />
            </Link>
            <button type="button" onClick={openCart} className="icon-btn" aria-label={count > 0 ? `Carrito, ${count} productos` : "Carrito"} aria-controls="cart-drawer">
              <BagIcon />
              {count > 0 && <span className="badge" aria-hidden="true">{count > 9 ? "9+" : count}</span>}
            </button>
          </div>
        </div>
      </header>

      <Sidebar open={sidebarOpen} onClose={closeSidebar} />
      <CartModal />
    </>
  );
}
