"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setLoading(false);
    setSent(true);
  }

  return (
    <div className="max-w-screen-sm mx-auto px-4 py-10">
      <h1 className="text-xl font-black uppercase tracking-widest mb-2">Contacto</h1>
      <p className="text-xs text-gray-500 mb-8">Escríbenos y te responderemos lo antes posible.</p>

      {sent ? (
        <div className="text-center py-10">
          <p className="text-lg font-bold">¡Mensaje enviado!</p>
          <p className="text-sm text-gray-500 mt-2">Nos pondremos en contacto contigo pronto.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-1">Nombre</label>
            <input name="name" value={form.name} onChange={handleChange}
              className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-black" required />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-1">Correo electrónico</label>
            <input type="email" name="email" value={form.email} onChange={handleChange}
              className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-black" required />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-1">Mensaje</label>
            <textarea name="message" value={form.message} onChange={handleChange} rows={5}
              className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-black resize-none" required />
          </div>
          <button type="submit" disabled={loading}
            className="w-full bg-black text-white py-3 text-sm font-bold uppercase tracking-widest hover:bg-gray-900 disabled:opacity-50">
            {loading ? "Enviando..." : "Enviar mensaje"}
          </button>
        </form>
      )}
    </div>
  );
}
