"use client";

import { Suspense, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

const safe = (n: string | null) => (n && n.startsWith("/") && !n.startsWith("//") ? n : "/");

function LoginForm() {
  const router = useRouter();
  const callbackUrl = safe(useSearchParams().get("callbackUrl"));
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await signIn("credentials", { email, password, redirect: false });
    setLoading(false);
    if (!res || res.error) {
      setError("Correo o contraseña incorrectos.");
    } else {
      router.push(callbackUrl);
      router.refresh();
    }
  }

  return (
    <div className="auth">
      <div className="auth__card">
        <h1>Acceso.</h1>
        <p className="lead">Para ver tus pedidos, direcciones y descuentos.</p>
        <form onSubmit={handleSubmit} className="auth__form">
          <div className="field">
            <label htmlFor="email">Correo electrónico</label>
            <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" required aria-invalid={!!error || undefined} />
          </div>
          <div className="field">
            <label htmlFor="password">Contraseña</label>
            <input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="input" required aria-invalid={!!error || undefined} />
          </div>
          <p className="form-msg is-error" role="alert">{error}</p>
          <button type="submit" disabled={loading} aria-busy={loading} className="btn btn--primary btn--block">
            {loading ? "Ingresando…" : "Acceder"}
          </button>
        </form>
        <p className="auth__alt">
          ¿No tienes cuenta? <Link href={`/auth/register${callbackUrl !== "/" ? `?callbackUrl=${encodeURIComponent(callbackUrl)}` : ""}`} className="link">Registro</Link>
        </p>
        <p className="auth__alt auth__legal">
          <Link href="/terms" className="link">Términos y condiciones</Link> <Link href="/privacy" className="link">Política de datos</Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
