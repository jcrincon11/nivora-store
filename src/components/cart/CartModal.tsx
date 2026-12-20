"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/store/cart";
import { useHydrated } from "@/hooks/useHydrated";
import { useOverlay } from "@/hooks/useOverlay";
import { CloseIcon } from "@/components/icons";
import { FREE_SHIPPING_FROM, formatPrice, shippingFor } from "@/lib/format";

export default function CartModal() {
  const hydrated = useHydrated();
  const { items, isOpen, closeCart, removeItem, updateQuantity } = useCart();
  const panel = useRef<HTMLDivElement>(null);
  const open = hydrated && isOpen;
  useOverlay(open, closeCart, panel);

  const lines = hydrated ? items : [];
  const subtotal = lines.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = shippingFor(subtotal);
  const missing = FREE_SHIPPING_FROM - subtotal;

  return (
    <>
      {open && <button type="button" className="scrim" onClick={closeCart} aria-label="Cerrar carrito" tabIndex={-1} />}
      <div
        id="cart-drawer"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className={`drawer drawer--right ${open ? "is-open" : ""}`}
        inert={!open}
      >
        <div className="drawer__head">
          <h2 id="cart-title">Tu carrito</h2>
          <button type="button" onClick={closeCart} className="icon-btn" aria-label="Cerrar carrito">
            <CloseIcon />
          </button>
        </div>

        <div className="drawer__body">
          {lines.length === 0 ? (
            <div className="empty">
              <p>Tu carrito está vacío.</p>
              <button type="button" className="btn" onClick={closeCart}>Seguir comprando</button>
            </div>
          ) : (
            <ul className="cart-lines">
              {lines.map((item) => (
                <li key={item.variantId} className="cart-line">
                  <div className="cart-line__thumb">
                    {item.image ? <Image src={item.image} alt="" fill sizes="80px" /> : <span aria-hidden="true">{item.name}</span>}
                  </div>
                  <div>
                    <p>{item.name}</p>
                    <p className="cart-line__meta">{item.size} / {item.color}</p>
                    <div className="qty qty--s" role="group" aria-label={`Cantidad de ${item.name}`}>
                      <button type="button" onClick={() => updateQuantity(item.variantId, item.quantity - 1)} aria-label="Quitar una unidad">−</button>
                      <output aria-live="polite">{item.quantity}</output>
                      <button type="button" onClick={() => updateQuantity(item.variantId, item.quantity + 1)} disabled={item.quantity >= 20} aria-label="Agregar una unidad">+</button>
                    </div>
                  </div>
                  <div className="cart-line__end">
                    <b>{formatPrice(item.price * item.quantity)}</b>
                    <button type="button" className="link link--button" onClick={() => removeItem(item.variantId)}>
                      Quitar<span className="visually-hidden"> {item.name}</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <div className="drawer__foot">
            <div className="sum-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="sum-row"><span>Envío</span><span>{shipping === 0 ? "Gratis" : formatPrice(shipping)}</span></div>
            {missing > 0 && <p className="sum-note">Te faltan {formatPrice(missing)} para el envío gratis.</p>}
            <div className="sum-row sum-row--total"><span>Total</span><span>{formatPrice(subtotal + shipping)}</span></div>
            <Link href="/checkout" onClick={closeCart} className="btn btn--primary btn--block">Continuar</Link>
          </div>
        )}
      </div>
    </>
  );
}
