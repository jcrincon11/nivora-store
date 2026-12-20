"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import { ChatIcon, HomeIcon, InstagramIcon, SearchIcon, TikTokIcon, UserIcon, XIcon, BagIcon } from "@/components/icons";

const SHOP_LINKS = [
  { label: "Todo el Drop 01", href: "/products" },
  { label: "Hombre", href: "/products?gender=hombre" },
  { label: "Mujer", href: "/products?gender=mujer" },
  { label: "Running", href: "/products?category=running" },
  { label: "Gym", href: "/products?category=gym" },
  { label: "Accesorios", href: "/products?category=accesorios" },
  { label: "La sede", href: "/#sede" },
];

const INFO_LINKS = [
  { label: "Términos y condiciones", href: "/terms" },
  { label: "Política de datos", href: "/privacy" },
  { label: "Registro", href: "/auth/register" },
  { label: "Acceso", href: "/auth/login" },
  { label: "Pedidos", href: "/account/orders" },
  { label: "Dirección", href: "/account/addresses" },
  { label: "Contacto", href: "/contact" },
];

const TABS = [
  { label: "Inicio", href: "/", Icon: HomeIcon },
  { label: "Buscar", href: "/products#buscar", Icon: SearchIcon },
  { label: "Tienda", href: "/products", Icon: BagIcon },
  { label: "Contacto", href: "/contact", Icon: ChatIcon },
  { label: "Cuenta", href: "/account/orders", Icon: UserIcon },
];

export default function Footer() {
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error();
      setStatus("done");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__statement">
          <Logo size={120} />
          <p>From Base to Peak. Forged in Bogotá.</p>
        </div>

        <div className="footer__cols">
          <div>
            <h2>Tienda</h2>
            <ul>
              {SHOP_LINKS.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h2>Cuenta</h2>
            <ul>
              {INFO_LINKS.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h2>La lista</h2>
            {status === "done" ? (
              <p role="status">Estás en la lista. Te escribimos con el próximo drop.</p>
            ) : (
              <form onSubmit={handleSubscribe} className="footer__form" noValidate={false}>
                <p>Próximos drops y salidas del club, directo a tu correo.</p>
                <label htmlFor="footer-email" className="visually-hidden">Correo electrónico</label>
                <div className="footer__row">
                  <input
                    id="footer-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@email.com"
                    required
                    className="input"
                    aria-invalid={status === "error" || undefined}
                    aria-describedby="footer-msg"
                  />
                  <button type="submit" className="btn" aria-busy={status === "sending"} disabled={status === "sending"}>
                    Avísame
                  </button>
                </div>
                <p id="footer-msg" className={`form-msg ${status === "error" ? "is-error" : ""}`} aria-live="polite">
                  {status === "error" ? "No se pudo suscribir. Revisa el correo e inténtalo de nuevo." : ""}
                </p>
              </form>
            )}
          </div>

          <div>
            <h2>Síguenos</h2>
            <div className="footer__social">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="Instagram"><InstagramIcon /></a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="TikTok"><TikTokIcon /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="Twitter/X"><XIcon /></a>
            </div>
          </div>
        </div>

        <div className="footer__legal">
          <p>© {new Date().getFullYear()} 931 Athletic Studio. Bogotá, Colombia.</p>
          <p>Imágenes de la sede: renders del proyecto de la Calle 95.</p>
        </div>
      </div>

      <nav className="tabbar" aria-label="Navegación rápida">
        {TABS.map(({ label, href, Icon }) => (
          <Link key={label} href={href} aria-current={pathname === href ? "page" : undefined}>
            <Icon />
            <span>{label}</span>
          </Link>
        ))}
      </nav>
      <div className="tabbar-spacer" />
    </footer>
  );
}
