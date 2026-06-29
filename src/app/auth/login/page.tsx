"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    setLoading(false);
    if (res?.error) {
      setError("Correo o contraseña incorrectos.");
    } else {
      router.push("/");
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-black uppercase tracking-widest text-center mb-2">Acceso</h1>
          <p className="text-xs text-gray-500 text-center mb-8 tracking-wider">
            Para ver información de tu cuenta, descuentos, y más.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-1">E-mail</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-black"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-1">Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-black"
                required
              />
            </div>
            {error && <p className="text-red-500 text-xs">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-3 text-sm font-bold uppercase tracking-widest hover:bg-gray-900 transition-colors disabled:opacity-50"
            >
              {loading ? "Ingresando..." : "Acceder"}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-100 text-center space-y-2">
            <p className="text-xs text-gray-500">¿No tienes cuenta?</p>
            <Link href="/auth/register" className="text-xs font-bold underline uppercase tracking-wider">
              Registro
            </Link>
          </div>
        </div>
      </div>

      {/* Footer links */}
      <div className="bg-black text-white py-6 px-4">
        <div className="max-w-sm mx-auto grid grid-cols-2 gap-2 text-xs text-gray-400">
          <div>
            <p className="text-white font-semibold text-[10px] uppercase tracking-widest mb-2">Políticas</p>
            <Link href="/terms" className="block hover:text-white">Términos &amp; Condiciones</Link>
            <Link href="/privacy" className="block hover:text-white mt-1">Política de Datos</Link>
          </div>
          <div>
            <p className="text-white font-semibold text-[10px] uppercase tracking-widest mb-2">Cuenta</p>
            <Link href="/account/orders" className="block hover:text-white">Pedidos</Link>
            <Link href="/account/addresses" className="block hover:text-white mt-1">Dirección</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
