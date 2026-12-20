"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/store/cart";
import { useHydrated } from "@/hooks/useHydrated";
import { FREE_SHIPPING_FROM, formatPrice, shippingFor } from "@/lib/format";

interface Address { id: string; street: string; city: string; department: string }

export default function CheckoutPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const hydrated = useHydrated();
  const { items, clearCart } = useCart();
  const [addresses, setAddresses] = useState<Address[] | null>(null);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [step, setStep] = useState<"address" | "review" | "done">("address");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [orderRef, setOrderRef] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") router.push("/auth/login?callbackUrl=/checkout");
  }, [status, router]);

  useEffect(() => {
    if (!session) return;
    fetch("/api/user/addresses")
      .then((r) => (r.ok ? r.json() : []))
      .then((data: Address[]) => {
        setAddresses(data);
        if (data.length > 0) setSelectedAddress(data[0].id);
      })
      .catch(() => setAddresses([]));
  }, [session]);

  const lines = hydrated ? items : [];
  const subtotal = lines.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = shippingFor(subtotal);

  async function placeOrder() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shippingAddressId: selectedAddress,
          items: lines.map((i) => ({ variantId: i.variantId, quantity: i.quantity })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "No se pudo crear el pedido.");
      setOrderRef(String(data.id ?? "").slice(-8).toUpperCase());
      clearCart();
      setStep("done");
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo crear el pedido.");
    } finally {
      setLoading(false);
    }
  }

  if (step === "done") {
    return (
      <div className="container doc">
        <h1>Pedido recibido.</h1>
        <p className="lead">Pedido #{orderRef}. Queda pendiente de pago: te escribimos al correo de tu cuenta para coordinarlo.</p>
        <div className="hero__actions">
          <Link href="/account/orders" className="btn btn--primary">Ver mis pedidos</Link>
          <Link href="/" className="btn">Volver al inicio</Link>
        </div>
      </div>
    );
  }

  if (!hydrated || status === "loading") {
    return <div className="container doc"><p className="lead" role="status">Cargando…</p></div>;
  }

  if (lines.length === 0) {
    return (
      <div className="container doc">
        <h1>Tu carrito está vacío.</h1>
        <Link href="/products" className="btn btn--primary">Ir a comprar</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="listing-head">
        <h1>Checkout.</h1>
      </header>

      <div className="checkout section">
        <div>
          {step === "address" && (
            <section aria-labelledby="addr-title">
              <h2 id="addr-title" className="step-title">Dirección de envío</h2>
              {addresses === null ? (
                <p role="status">Cargando direcciones…</p>
              ) : addresses.length === 0 ? (
                <div className="empty">
                  <p>Aún no tienes direcciones.</p>
                  <Link href="/account/addresses/edit?next=/checkout" className="btn">Añadir dirección</Link>
                </div>
              ) : (
                <fieldset className="choices">
                  <legend className="visually-hidden">Elige una dirección</legend>
                  {addresses.map((addr) => (
                    <label key={addr.id} className="choice">
                      <input type="radio" name="address" value={addr.id} checked={selectedAddress === addr.id} onChange={() => setSelectedAddress(addr.id)} />
                      <span>
                        <b>{addr.street}</b>
                        <span className="choice__meta">{addr.city}, {addr.department}</span>
                      </span>
                    </label>
                  ))}
                  <Link href="/account/addresses/edit?next=/checkout" className="link">Añadir otra dirección</Link>
                </fieldset>
              )}
              <button type="button" onClick={() => setStep("review")} disabled={!selectedAddress} className="btn btn--primary btn--block step-next">
                Revisar pedido
              </button>
            </section>
          )}

          {step === "review" && (
            <section aria-labelledby="pay-title">
              <button type="button" onClick={() => setStep("address")} className="link link--button">Cambiar dirección</button>
              <h2 id="pay-title" className="step-title">Pago</h2>
              <p className="notice">
                El pago en línea todavía no está conectado. Al confirmar, tu pedido queda pendiente y te contactamos para el pago.
              </p>
              <p className="form-msg is-error" role="alert">{error}</p>
              <button type="button" onClick={placeOrder} disabled={loading} aria-busy={loading} className="btn btn--primary btn--block">
                {loading ? "Procesando…" : `Confirmar pedido por ${formatPrice(subtotal + shipping)}`}
              </button>
            </section>
          )}
        </div>

        <aside className="summary" aria-labelledby="sum-title">
          <h2 id="sum-title" className="step-title">Resumen</h2>
          <ul className="cart-lines">
            {lines.map((item) => (
              <li key={item.variantId} className="cart-line">
                <div className="cart-line__thumb">
                  {item.image ? <Image src={item.image} alt="" fill sizes="80px" /> : <span aria-hidden="true">{item.name}</span>}
                </div>
                <div>
                  <p>{item.name}</p>
                  <p className="cart-line__meta">{item.size} / {item.color}, x{item.quantity}</p>
                </div>
                <b>{formatPrice(item.price * item.quantity)}</b>
              </li>
            ))}
          </ul>
          <div className="summary__sums">
            <div className="sum-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="sum-row"><span>Envío</span><span>{shipping === 0 ? "Gratis" : formatPrice(shipping)}</span></div>
            {shipping > 0 && <p className="sum-note">Gratis desde {formatPrice(FREE_SHIPPING_FROM)}.</p>}
            <div className="sum-row sum-row--total"><span>Total</span><span>{formatPrice(subtotal + shipping)}</span></div>
          </div>
        </aside>
      </div>
    </div>
  );
}
