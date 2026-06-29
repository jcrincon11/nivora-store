"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

const DEPARTMENTS = [
  "Bogotá D.C.", "Antioquia", "Valle del Cauca", "Atlántico", "Santander",
  "Cundinamarca", "Bolívar", "Nariño", "Córdoba", "Tolima", "Cauca",
  "Norte de Santander", "Magdalena", "Boyacá", "Meta", "Risaralda",
  "Cesar", "Sucre", "Huila", "Caldas", "La Guajira", "Quindío",
];

function AddressForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [form, setForm] = useState({
    street: "", city: "", department: "Bogotá D.C.", zipCode: "", country: "Colombia",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      fetch("/api/user/addresses")
        .then((r) => r.json())
        .then((addresses) => {
          const addr = addresses.find((a: { id: string }) => a.id === id);
          if (addr) setForm({ street: addr.street, city: addr.city, department: addr.department, zipCode: addr.zipCode, country: addr.country });
        });
    }
  }, [id]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    if (id) {
      await fetch("/api/user/addresses", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...form }),
      });
    } else {
      await fetch("/api/user/addresses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    setLoading(false);
    router.push("/account/addresses");
  }

  return (
    <div className="max-w-screen-sm mx-auto px-4 py-10">
      <h1 className="text-xl font-black uppercase tracking-widest mb-6 flex items-center gap-2">
        {id ? "Modificar" : "Nueva Dirección"}
        <span className="w-2 h-2 bg-black rounded-full inline-block" />
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1">Dirección</label>
          <input name="street" value={form.street} onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-black" required />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1">Ciudad</label>
          <input name="city" value={form.city} onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-black" required />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1">Departamento</label>
          <select name="department" value={form.department} onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-black bg-white">
            {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1">Código Postal</label>
          <input name="zipCode" value={form.zipCode} onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-black" />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1">País</label>
          <input name="country" value={form.country} onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-black" />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={loading}
            className="flex-1 bg-black text-white py-3 text-sm font-bold uppercase tracking-widest hover:bg-gray-900 disabled:opacity-50">
            {loading ? "Guardando..." : "Guardar"}
          </button>
          <Link href="/account/addresses"
            className="flex-1 border border-black text-center py-3 text-sm font-bold uppercase tracking-widest hover:bg-gray-50">
            Cancelar
          </Link>
        </div>
      </form>
    </div>
  );
}

export default function EditAddressPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm text-gray-400">Cargando...</div>}>
      <AddressForm />
    </Suspense>
  );
}
