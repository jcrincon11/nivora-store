"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useCart } from "@/store/cart";
import CartModal from "@/components/cart/CartModal";
import Sidebar from "./Sidebar";

export default function Header() {
  const { data: session } = useSession();
  const { itemCount, openCart, isOpen } = useCart();
  const count = itemCount();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
        {/* Fake mobile notch bar */}
        <div className="bg-black text-white flex items-center justify-between px-4 py-1 text-xs">
          <span className="font-medium">9:24</span>
          <div className="flex items-center gap-1">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 19l-7-7 7-7"/><path d="M19 12H5"/></svg>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[10px]">▐▐▐</span>
            <span className="text-[10px]">WiFi</span>
            <span className="font-medium">44%</span>
          </div>
        </div>

        {/* Main nav */}
        <nav className="flex items-center justify-between px-4 py-3 max-w-screen-xl mx-auto">
          {/* Menu icon */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-1 hover:opacity-70 transition-opacity"
            aria-label="Menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>

          {/* Logo */}
          <Link href="/" className="text-xl font-bold tracking-widest uppercase">
            Nivora
          </Link>

          {/* Right icons */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <button className="p-1 hover:opacity-70" aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </button>

            {/* User / Account */}
            <button
              onClick={() => setAccountOpen(!accountOpen)}
              className="p-1 hover:opacity-70 relative"
              aria-label="Account"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
            </button>

            {/* Cart */}
            <button
              onClick={openCart}
              className="p-1 hover:opacity-70 relative"
              aria-label="Cart"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {count}
                </span>
              )}
            </button>
          </div>
        </nav>

        {/* Account dropdown */}
        {accountOpen && (
          <div className="absolute right-4 top-20 bg-white border border-gray-200 shadow-lg z-50 w-48 rounded">
            {session ? (
              <>
                <div className="px-4 py-2 text-sm border-b text-gray-500">{session.user?.name}</div>
                <Link href="/account/orders" className="block px-4 py-2 text-sm hover:bg-gray-50" onClick={() => setAccountOpen(false)}>Pedidos</Link>
                <Link href="/account/addresses" className="block px-4 py-2 text-sm hover:bg-gray-50" onClick={() => setAccountOpen(false)}>Direcciones</Link>
                <button onClick={() => { signOut(); setAccountOpen(false); }} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50">Cerrar sesión</button>
              </>
            ) : (
              <>
                <Link href="/auth/login" className="block px-4 py-2 text-sm hover:bg-gray-50" onClick={() => setAccountOpen(false)}>Acceso</Link>
                <Link href="/auth/register" className="block px-4 py-2 text-sm hover:bg-gray-50" onClick={() => setAccountOpen(false)}>Registro</Link>
              </>
            )}
          </div>
        )}
      </header>

      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <CartModal />
    </>
  );
}
