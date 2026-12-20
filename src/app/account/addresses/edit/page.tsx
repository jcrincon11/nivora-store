"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

const DEPARTMENTS = [
  "Bogotá D.C.", "Antioquia", "Valle del Cauca", "Atlántico", "Santander",
  "Cundinamarca", "Bolívar", "Nariño", "Córdoba", "Tolima", "Cauca",
  "Norte de Santander", "Magdalena", "Boyacá", "Meta", "Risaralda",
  "Cesar", "Sucre", "Huila", "Caldas", "La Guajira", "Quindío",
  "Caquetá", "Casanare", "Chocó", "Putumayo", "Arauca", "San Andrés y Providencia",
  "Amazonas", "Guainía", "Guaviare", "Vaupés", "Vichada",
];

/** Only same-site paths may be used as the return address. */
const safeNext = (n: string | null) => (n && n.startsWith("/") && !n.startsWith("//") ? n : "/account/addresses");

function AddressForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const next = safeNext(searchParams.get("next"));
  const [form, setForm] = useState({ street: "", city: "", department: "Bogotá D.C.", zipCode: "", country: "Colombia" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    fetch("/api/user/addresses")
      .then((r) => (r.ok ? r.json() : []))
      .then((addresses: Array<typeof form & { id: string }>) => {
        const addr = addresses.find((a) => a.id === id);
        if (addr) setForm({ street: addr.street, city: addr.city, department: addr.department, zipCode: addr.zipCode ?? "", country: addr.country });
      });
  }, [id]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/user/addresses", {
      method: id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(id ? { id, ...form } : form),
    });
    setLoading(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(res.status === 401 ? "Inicia sesión para guardar direcciones." : data.error || "No se pudo guardar.");
      return;
    }
    router.push(next);
    router.refresh();
  }

  return (
    <div className="auth">
      <div className="auth__card">
        <h1>{id ? "Editar dirección." : "Nueva dirección."}</h1>
        <form onSubmit={handleSubmit} className="auth__form">
          <div className="field">
            <label htmlFor="street">Dirección</label>
            <input id="street" name="street" value={form.street} onChange={handleChange} autoComplete="street-address" className="input" required />
          </div>
          <div className="field">
            <label htmlFor="city">Ciudad</label>
            <input id="city" name="city" value={form.city} onChange={handleChange} autoComplete="address-level2" className="input" required />
          </div>
          <div className="field">
            <label htmlFor="department">Departamento</label>
            <select id="department" name="department" value={form.department} onChange={handleChange} className="input">
              {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="zipCode">Código postal (opcional)</label>
            <input id="zipCode" name="zipCode" value={form.zipCode} onChange={handleChange} autoComplete="postal-code" inputMode="numeric" className="input" />
          </div>
          <div className="field">
            <label htmlFor="country">País</label>
            <input id="country" name="country" value={form.country} onChange={handleChange} autoComplete="country-name" className="input" />
          </div>
          <p className="form-msg is-error" role="alert">{error}</p>
          <button type="submit" disabled={loading} aria-busy={loading} className="btn btn--primary btn--block">
            {loading ? "Guardando…" : "Guardar"}
          </button>
          <Link href={next} className="btn btn--block">Cancelar</Link>
        </form>
      </div>
    </div>
  );
}

export default function EditAddressPage() {
  return (
    <Suspense fallback={<div className="container doc"><p role="status">Cargando…</p></div>}>
      <AddressForm />
    </Suspense>
  );
}
