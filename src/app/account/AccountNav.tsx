import Link from "next/link";

export default function AccountNav({ current }: { current: "orders" | "addresses" }) {
  return (
    <nav aria-label="Tu cuenta">
      <ul className="chips account-nav">
        <li><Link href="/account/orders" aria-current={current === "orders" ? "page" : undefined}>Pedidos</Link></li>
        <li><Link href="/account/addresses" aria-current={current === "addresses" ? "page" : undefined}>Direcciones</Link></li>
        <li><Link href="/terms">Términos</Link></li>
      </ul>
    </nav>
  );
}
