"use client";

import { useRouter } from "next/navigation";

export default function DeleteAddressButton({ id }: { id: string }) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm("¿Eliminar esta dirección?")) return;
    await fetch("/api/user/addresses", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    router.refresh();
  }

  return (
    <button onClick={handleDelete} className="text-xs text-red-500 underline hover:opacity-70">
      Eliminar
    </button>
  );
}
