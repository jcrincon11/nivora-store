"use client";

import Link from "next/link";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="bg-black text-white py-10 px-4 mt-16">
      <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Col 1: Legal links */}
        <div>
          <h3 className="font-bold text-sm uppercase tracking-widest mb-4">Cuenta</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link href="/terms" className="hover:text-white transition-colors">Términos &amp; Condiciones</Link></li>
            <li><Link href="/privacy" className="hover:text-white transition-colors">Política de Datos</Link></li>
            <li><Link href="/auth/register" className="hover:text-white transition-colors">Registro</Link></li>
            <li><Link href="/auth/login" className="hover:text-white transition-colors">Acceso</Link></li>
            <li><Link href="/account/orders" className="hover:text-white transition-colors">Pedidos</Link></li>
            <li><Link href="/account/addresses" className="hover:text-white transition-colors">Dirección</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contacto</Link></li>
          </ul>
        </div>

        {/* Col 2: Newsletter */}
        <div>
          <h3 className="font-bold text-sm uppercase tracking-widest mb-4">Newsletter</h3>
          <p className="text-sm text-gray-400 mb-4">
            Inscríbete para recibir lanzamientos, descuentos, y contenido creado para nuestra familia.
          </p>
          {subscribed ? (
            <p className="text-sm text-green-400">¡Gracias por suscribirte!</p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                className="flex-1 bg-white/10 border border-white/20 text-white placeholder-gray-500 px-3 py-2 text-sm rounded focus:outline-none focus:border-white"
                required
              />
              <button
                type="submit"
                className="bg-white text-black px-4 py-2 text-sm font-bold uppercase tracking-wider hover:bg-gray-200 transition-colors rounded"
              >
                OK
              </button>
            </form>
          )}
        </div>

        {/* Col 3: Social */}
        <div>
          <h3 className="font-bold text-sm uppercase tracking-widest mb-4">Síguenos</h3>
          <div className="flex gap-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
              </svg>
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.3a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V9.05a8.16 8.16 0 0 0 4.77 1.52V7.12a4.85 4.85 0 0 1-1.01-.43z"/>
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
          </div>
          <div className="mt-6 text-xs text-gray-600">
            <p>© {new Date().getFullYear()} Nivora. Todos los derechos reservados.</p>
          </div>
        </div>
      </div>

      {/* Mobile bottom nav */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex items-center justify-around py-3 md:hidden z-30">
        <Link href="/" className="flex flex-col items-center gap-1 text-xs text-gray-500">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        </Link>
        <button className="flex flex-col items-center gap-1 text-xs text-gray-500">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
        </button>
        <Link href="/auth/register" className="flex flex-col items-center gap-1 text-xs text-gray-500">
          <span className="text-lg font-bold border border-gray-400 px-2 rounded text-sm">A</span>
        </Link>
        <Link href="/contact" className="flex flex-col items-center gap-1 text-xs text-gray-500">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
        </Link>
        <Link href="/account/orders" className="flex flex-col items-center gap-1 text-xs text-gray-500">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
        </Link>
      </div>
    </footer>
  );
}
