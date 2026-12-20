"use client";

import { useState } from "react";

/** Joins the newsletter list, which is also the Drop 01 waitlist. */
export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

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
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") return <p className="waitlist__done" role="status">Estás en la lista.</p>;

  return (
    <form onSubmit={submit} className="waitlist">
      <label htmlFor="waitlist-email">Tu correo</label>
      <div className="waitlist__row">
        <input
          id="waitlist-email"
          name="waitlist-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="tu@email.com"
          className="input"
          required
          aria-invalid={status === "error" || undefined}
          aria-describedby="waitlist-msg"
        />
        <button type="submit" className="btn btn--primary" disabled={status === "sending"} aria-busy={status === "sending"}>
          Entrar a la lista
        </button>
      </div>
      <p id="waitlist-msg" className={`form-msg ${status === "error" ? "is-error" : ""}`} aria-live="polite">
        {status === "error" ? "No se pudo guardar tu correo. Inténtalo de nuevo." : ""}
      </p>
    </form>
  );
}
