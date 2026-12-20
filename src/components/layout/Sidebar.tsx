"use client";

import Link from "next/link";
import { useRef } from "react";
import { useSession, signOut } from "next-auth/react";
import { useOverlay } from "@/hooks/useOverlay";
import { CloseIcon, InstagramIcon, TikTokIcon } from "@/components/icons";
import { GENDERS, CATEGORIES } from "@/lib/catalog";
import Logo from "@/components/Logo";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const secondary = [
  { label: "Drop 01", href: "/products" },
  { label: "Colecciones", href: "/collections" },
  { label: "La sede", href: "/#sede" },
];

export default function Sidebar({ open, onClose }: SidebarProps) {
  const { data: session } = useSession();
  const panel = useRef<HTMLDivElement>(null);
  useOverlay(open, onClose, panel);

  return (
    <>
      {open && <button type="button" className="scrim" onClick={onClose} aria-label="Cerrar menú" tabIndex={-1} />}

      <div
        id="site-menu"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Menú"
        className={`drawer drawer--left ${open ? "is-open" : ""}`}
        inert={!open}
      >
        <div className="drawer__head">
          <Link href="/" onClick={onClose} className="nav__brand" aria-label="931 Athletic Studio, inicio"><Logo size={44} /></Link>
          <button type="button" onClick={onClose} className="icon-btn" aria-label="Cerrar menú">
            <CloseIcon />
          </button>
        </div>

        <nav className="drawer__body" aria-label="Menú principal">
          <ul className="menu-list">
            {GENDERS.map((g) => (
              <li key={g.slug}>
                <Link href={`/products?gender=${g.slug}`} onClick={onClose}>{g.label}</Link>
              </li>
            ))}
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/products?category=${c.slug}`} onClick={onClose} >
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="menu-sub">
            <h3>Explorar</h3>
            <ul>
              {secondary.map((s) => (
                <li key={s.href}><Link href={s.href} onClick={onClose} className="link">{s.label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="menu-sub">
            <h3>Cuenta</h3>
            <ul>
              {session ? (
                <>
                  <li className="menu-sub__who">{session.user?.name}</li>
                  <li><Link href="/account/orders" onClick={onClose} className="link">Mis pedidos</Link></li>
                  <li><Link href="/account/addresses" onClick={onClose} className="link">Direcciones</Link></li>
                  <li>
                    <button type="button" className="link link--button" onClick={() => { onClose(); signOut(); }}>
                      Cerrar sesión
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li><Link href="/auth/login" onClick={onClose} className="link">Acceso</Link></li>
                  <li><Link href="/auth/register" onClick={onClose} className="link">Registro</Link></li>
                  <li><Link href="/account/orders" onClick={onClose} className="link">Mis pedidos</Link></li>
                  <li><Link href="/account/addresses" onClick={onClose} className="link">Direcciones</Link></li>
                </>
              )}
              <li><Link href="/contact" onClick={onClose} className="link">Contacto</Link></li>
            </ul>
          </div>
        </nav>

        <div className="drawer__foot drawer__foot--row">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="Instagram"><InstagramIcon /></a>
          <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="TikTok"><TikTokIcon /></a>
        </div>
      </div>
    </>
  );
}
