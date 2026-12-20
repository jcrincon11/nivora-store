"use client";

import { Suspense, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

const safe = (n: string | null) => (n && n.startsWith("/") && !n.startsWith("//") ? n : "/");

function RegisterForm() {
  const router = useRouter();
  const callbackUrl = safe(useSearchParams().get("callbackUrl"));
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "No se pudo crear la cuenta.");
      setLoading(false);
      return;
    }
    // sign the new customer straight in
    const login = await signIn("credentials", { email, password, redirect: false });
    setLoading(false);
    if (login && !login.error) {
      router.push(callbackUrl);
      router.refresh();
    } else {
      router.push("/auth/login");
    }
  }

  return (
    <div className="auth">
      <div className="auth__card">
        <h1>Registro.</h1>
        <p className="lead">Crea tu cuenta para comprar y seguir tus pedidos.</p>
        <form onSubmit={handleSubmit} className="auth__form">
          <div className="field">
            <label htmlFor="name">Nombre</label>
            <input id="name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="input" required />
          </div>
          <div className="field">
            <label htmlFor="email">Correo electrónico</label>
            <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" required />
          </div>
          <div className="field">
            <label htmlFor="password">Contraseña</label>
            <input id="password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} className="input" minLength={8} required aria-describedby="pw-hint" />
            <p id="pw-hint" className="sum-note">Mínimo 8 caracteres.</p>
          </div>
          <p className="form-msg is-error" role="alert">{error}</p>
          <button type="submit" disabled={loading} aria-busy={loading} className="btn btn--primary btn--block">
            {loading ? "Creando cuenta…" : "Crear cuenta"}
          </button>
        </form>
        <p className="auth__alt">¿Ya tienes cuenta? <Link href="/auth/login" className="link">Iniciar sesión</Link></p>
        <p className="auth__alt auth__legal">
          <Link href="/terms" className="link">Términos y condiciones</Link> <Link href="/privacy" className="link">Política de datos</Link>
        </p>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterForm />
    </Suspense>
  );
}
