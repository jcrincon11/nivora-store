"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeleteAddressButton({ id }: { id: string }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleDelete() {
    if (!confirm("¿Eliminar esta dirección?")) return;
    setBusy(true);
    setError("");
    const res = await fetch("/api/user/addresses", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    setBusy(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "No se pudo eliminar.");
      return;
    }
    router.refresh();
  }

  return (
    <>
      <button type="button" onClick={handleDelete} disabled={busy} className="link link--button link--danger">Eliminar</button>
      {error && <p className="form-msg is-error" role="alert">{error}</p>}
    </>
  );
}
