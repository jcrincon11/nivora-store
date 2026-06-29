"use client";

import { useState, useEffect } from "react";

export default function NewsletterModal() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem("newsletter-seen");
    if (!seen) {
      const t = setTimeout(() => setOpen(true), 3000);
      return () => clearTimeout(t);
    }
  }, []);

  function close() {
    localStorage.setItem("newsletter-seen", "1");
    setOpen(false);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setDone(true);
    setTimeout(close, 2000);
  }

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/70 z-50" onClick={close} />
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
        <div className="bg-black text-white w-full max-w-md p-8 relative">
          <button onClick={close} className="absolute top-4 right-4 text-gray-400 hover:text-white">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
            </svg>
          </button>
          {done ? (
            <div className="text-center py-6">
              <p className="text-lg font-bold">¡Bienvenido a la familia!</p>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-black uppercase tracking-wider mb-2">¡ÚNETE A NUESTRA FAMILIA!</h2>
              <p className="text-gray-400 text-sm mb-6">
                Recibe lanzamientos exclusivos, descuentos y contenido especial directo a tu correo.
              </p>
              <form onSubmit={submit} className="space-y-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Tu correo electrónico"
                  className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-500 px-4 py-3 text-sm focus:outline-none focus:border-white"
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-white text-black py-3 text-sm font-black uppercase tracking-widest hover:bg-gray-200 transition-colors"
                >
                  Suscribirme
                </button>
              </form>
              <button onClick={close} className="mt-4 text-xs text-gray-600 hover:text-gray-400 underline block mx-auto">
                No, gracias
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
}
