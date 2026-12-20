"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    }).catch(() => null);
    if (!res?.ok) {
      const data = await res?.json().catch(() => ({}));
      setError(data?.error || "No se pudo enviar. Inténtalo de nuevo.");
      setStatus("error");
      return;
    }
    setStatus("sent");
  }

  return (
    <div className="auth">
      <div className="auth__card">
        <h1>Contacto.</h1>
        {status === "sent" ? (
          <p className="lead" role="status">Recibimos tu mensaje. Te respondemos a {form.email}.</p>
        ) : (
          <>
            <p className="lead">Escríbenos y te respondemos lo antes posible.</p>
            <form onSubmit={handleSubmit} className="auth__form">
              <div className="field">
                <label htmlFor="name">Nombre</label>
                <input id="name" name="name" autoComplete="name" value={form.name} onChange={handleChange} className="input" required />
              </div>
              <div className="field">
                <label htmlFor="email">Correo electrónico</label>
                <input id="email" type="email" name="email" autoComplete="email" value={form.email} onChange={handleChange} className="input" required />
              </div>
              <div className="field">
                <label htmlFor="message">Mensaje</label>
                <textarea id="message" name="message" value={form.message} onChange={handleChange} rows={5} className="input input--area" required />
              </div>
              <p className="form-msg is-error" role="alert">{error}</p>
              <button type="submit" disabled={status === "sending"} aria-busy={status === "sending"} className="btn btn--primary btn--block">
                {status === "sending" ? "Enviando…" : "Enviar mensaje"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
