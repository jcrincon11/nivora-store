"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useOverlay } from "@/hooks/useOverlay";
import { CloseIcon } from "@/components/icons";

const SEEN_KEY = "newsletter-seen";

/** Opens once per visitor, a few seconds after the first visit. */
export default function NewsletterModal() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (localStorage.getItem(SEEN_KEY)) return;
    const t = setTimeout(() => setOpen(true), 3000);
    return () => clearTimeout(t);
  }, []);

  const close = useCallback(() => {
    localStorage.setItem(SEEN_KEY, "1");
    setOpen(false);
  }, []);

  useOverlay(open, close, panel);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error();
      setStatus("done");
      localStorage.setItem(SEEN_KEY, "1");
      setTimeout(close, 2000);
    } catch {
      setStatus("error");
    }
  }

  if (!open) return null;

  return (
    <div className="dialog">
      <button type="button" className="scrim" onClick={close} aria-label="Cerrar" tabIndex={-1} />
      <div ref={panel} className="dialog__panel" role="dialog" aria-modal="true" aria-labelledby="nl-title">
        <button type="button" className="icon-btn dialog__close" onClick={close} aria-label="Cerrar">
          <CloseIcon />
        </button>
        {status === "done" ? (
          <p id="nl-title" className="dialog__done" role="status">Bienvenido a la familia.</p>
        ) : (
          <>
            <h2 id="nl-title">Únete a la familia.</h2>
            <p>Lanzamientos, descuentos y contenido especial directo a tu correo.</p>
            <form onSubmit={submit} className="dialog__form">
              <label htmlFor="nl-email" className="visually-hidden">Correo electrónico</label>
              <input
                id="nl-email"
                name="newsletter-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Tu correo electrónico"
                className="input"
                required
                aria-invalid={status === "error" || undefined}
                aria-describedby="nl-msg"
              />
              <button type="submit" className="btn btn--primary btn--block" disabled={status === "sending"} aria-busy={status === "sending"}>
                Suscribirme
              </button>
              <p id="nl-msg" className={`form-msg ${status === "error" ? "is-error" : ""}`} aria-live="polite">
                {status === "error" ? "No se pudo suscribir. Inténtalo de nuevo." : ""}
              </p>
            </form>
            <button type="button" className="dialog__dismiss" onClick={close}>No, gracias</button>
          </>
        )}
      </div>
    </div>
  );
}
