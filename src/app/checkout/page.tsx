"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useCart } from "@/store/cart";
import Link from "next/link";
import Image from "next/image";

interface Address {
  id: string;
  street: string;
  city: string;
  department: string;
}

export default function CheckoutPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { items, total, clearCart } = useCart();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [step, setStep] = useState<"address" | "payment" | "done">("address");
  const [loading, setLoading] = useState(false);
  const [cardNumber, setCardNumber] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") router.push("/auth/login");
  }, [status, router]);

  useEffect(() => {
    if (session) {
      fetch("/api/user/addresses")
        .then((r) => r.json())
        .then((data) => {
          setAddresses(data);
          if (data.length > 0) setSelectedAddress(data[0].id);
        });
    }
  }, [session]);

  const subtotal = total();

  async function placeOrder() {
    setLoading(true);
    await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        shippingAddressId: selectedAddress,
        items: items.map((i) => ({ variantId: i.variantId, quantity: i.quantity, price: i.price })),
      }),
    });
    clearCart();
    setLoading(false);
    setStep("done");
  }

  if (items.length === 0 && step !== "done") {
    return (
      <div className="max-w-screen-sm mx-auto px-4 py-20 text-center">
        <p className="text-gray-400 text-sm mb-6">Tu carrito está vacío.</p>
        <Link href="/products" className="inline-block border border-black px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors">
          IR A COMPRAR
        </Link>
      </div>
    );
  }

  if (step === "done") {
    return (
      <div className="max-w-screen-sm mx-auto px-4 py-20 text-center">
        <div className="text-5xl mb-4">✓</div>
        <h1 className="text-2xl font-black uppercase tracking-wider mb-2">¡Pedido realizado!</h1>
        <p className="text-gray-500 text-sm mb-8">Te enviaremos una confirmación por correo.</p>
        <Link href="/" className="inline-block bg-black text-white px-8 py-3 text-sm font-bold uppercase tracking-widest hover:bg-gray-900">
          Volver al inicio
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-screen-lg mx-auto px-4 py-8">
      <h1 className="text-xl font-black uppercase tracking-widest mb-6">Checkout</h1>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left: Form */}
        <div>
          {step === "address" && (
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider mb-4">Dirección de envío</h2>

              {addresses.length === 0 ? (
                <div>
                  <p className="text-sm text-gray-500 mb-4">No tienes direcciones guardadas.</p>
                  <Link href="/account/addresses/edit?next=/checkout" className="text-sm underline">
                    Añadir dirección
                  </Link>
                </div>
              ) : (
                <div className="space-y-2 mb-6">
                  {addresses.map((addr) => (
                    <label key={addr.id} className={`flex items-start gap-3 border p-3 cursor-pointer transition-colors ${selectedAddress === addr.id ? "border-black" : "border-gray-200"}`}>
                      <input
                        type="radio"
                        name="address"
                        value={addr.id}
                        checked={selectedAddress === addr.id}
                        onChange={() => setSelectedAddress(addr.id)}
                        className="mt-0.5"
                      />
                      <div className="text-sm">
                        <p className="font-semibold">{addr.street}</p>
                        <p className="text-gray-500">{addr.city}, {addr.department}</p>
                      </div>
                    </label>
                  ))}
                  <Link href="/account/addresses/edit" className="text-xs underline text-gray-500 block mt-2">
                    + Añadir nueva dirección
                  </Link>
                </div>
              )}

              <button
                onClick={() => setStep("payment")}
                disabled={!selectedAddress}
                className="w-full bg-black text-white py-3.5 text-sm font-black uppercase tracking-widest hover:bg-gray-900 disabled:opacity-40 transition-colors"
              >
                Continuar al pago
              </button>
            </div>
          )}

          {step === "payment" && (
            <div>
              <button onClick={() => setStep("address")} className="flex items-center gap-1 text-xs text-gray-500 mb-4 hover:text-black">
                ← Volver
              </button>
              <h2 className="text-sm font-bold uppercase tracking-wider mb-4">Pago</h2>

              <div className="border border-gray-200 p-4 mb-4">
                <div className="flex justify-center mb-4">
                  <div className="w-48 h-28 bg-gradient-to-r from-gray-800 to-gray-900 rounded-lg flex items-center justify-center text-white text-sm font-mono tracking-widest">
                    {cardNumber || "•••• •••• •••• ••••"}
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-1">Número de tarjeta</label>
                    <input
                      type="text"
                      maxLength={19}
                      value={cardNumber}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "").slice(0, 16);
                        setCardNumber(val.replace(/(.{4})/g, "$1 ").trim());
                      }}
                      placeholder="1234 5678 9012 3456"
                      className="w-full border border-gray-300 px-3 py-2.5 text-sm font-mono focus:outline-none focus:border-black"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-1">Vencimiento</label>
                      <input type="text" placeholder="MM / AA" className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-black" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-1">CVV</label>
                      <input type="text" placeholder="•••" maxLength={3} className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-black" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-1">Nombre en tarjeta</label>
                    <input type="text" className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-black" />
                  </div>
                </div>
              </div>

              <button
                onClick={placeOrder}
                disabled={loading}
                className="w-full bg-black text-white py-3.5 text-sm font-black uppercase tracking-widest hover:bg-gray-900 disabled:opacity-40 transition-colors"
              >
                {loading ? "Procesando..." : `Realizar pedido · $${subtotal.toLocaleString("es-CO")}`}
              </button>
            </div>
          )}
        </div>

        {/* Right: Order summary */}
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider mb-4">Resumen del pedido</h2>
          <div className="border border-gray-100 p-4">
            <ul className="space-y-3 mb-4">
              {items.map((item) => (
                <li key={item.variantId} className="flex gap-3 items-start">
                  <div className="w-14 h-14 bg-gray-100 relative flex-shrink-0 overflow-hidden">
                    {item.image && <Image src={item.image} alt={item.name} fill className="object-cover" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold truncate">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.size} / {item.color}</p>
                    <p className="text-xs">x{item.quantity}</p>
                  </div>
                  <p className="text-xs font-bold">${(item.price * item.quantity).toLocaleString("es-CO")}</p>
                </li>
              ))}
            </ul>
            <div className="border-t pt-3 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span>${subtotal.toLocaleString("es-CO")}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Envío</span>
                <span className="text-green-600">Gratis</span>
              </div>
              <div className="flex justify-between font-black text-base border-t pt-2">
                <span>Total</span>
                <span>${subtotal.toLocaleString("es-CO")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
