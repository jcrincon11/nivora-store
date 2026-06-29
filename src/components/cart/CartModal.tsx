"use client";

import { useCart } from "@/store/cart";
import Link from "next/link";
import Image from "next/image";

export default function CartModal() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, total } = useCart();
  const subtotal = total();

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" onClick={closeCart} />
      <aside className="fixed top-0 right-0 h-full w-full max-w-sm bg-white z-50 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b">
          <h2 className="font-bold text-base uppercase tracking-wider">Tu carrito</h2>
          <button onClick={closeCart} className="p-1 hover:opacity-70">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 py-2">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-gray-400">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              <p className="text-sm">Tu carrito está vacío</p>
              <button onClick={closeCart} className="text-sm underline text-black">Seguir comprando</button>
            </div>
          ) : (
            <ul className="space-y-4 py-2">
              {items.map((item) => (
                <li key={item.variantId} className="flex gap-3 py-2 border-b border-gray-100">
                  <div className="w-20 h-20 bg-gray-100 relative flex-shrink-0 overflow-hidden">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-400 uppercase tracking-wider">Nivora</p>
                    <p className="text-sm font-semibold truncate">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.size} / {item.color}</p>
                    <p className="text-sm font-bold mt-1">${item.price.toLocaleString("es-CO")}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                        className="w-6 h-6 border border-gray-300 flex items-center justify-center text-sm hover:bg-gray-50"
                      >
                        -
                      </button>
                      <span className="text-sm w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                        className="w-6 h-6 border border-gray-300 flex items-center justify-center text-sm hover:bg-gray-50"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeItem(item.variantId)}
                        className="ml-auto text-gray-400 hover:text-black"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Summary */}
        {items.length > 0 && (
          <div className="border-t px-4 py-4 space-y-3">
            <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-2">Resumen del pedido</div>
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>${subtotal.toLocaleString("es-CO")}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Envío</span>
              <span className="text-green-600">Calculado al pagar</span>
            </div>
            <div className="flex justify-between font-bold text-base border-t pt-3">
              <span>Total</span>
              <span>${subtotal.toLocaleString("es-CO")}</span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="block w-full bg-black text-white text-center py-3 text-sm font-bold uppercase tracking-wider hover:bg-gray-900 transition-colors mt-2"
            >
              Continuar
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
