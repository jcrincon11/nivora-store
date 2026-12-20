import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { currentUserId } from "@/lib/session";
import { ORDER_STATUS } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import AccountNav from "../AccountNav";

export default async function OrdersPage() {
  const userId = await currentUserId();
  if (!userId) redirect("/auth/login?callbackUrl=/account/orders");

  const orders = await prisma.order.findMany({
    where: { userId },
    include: { items: { include: { variant: { include: { product: true } } } }, shippingAddress: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="container doc">
      <h1>Pedidos.</h1>
      <AccountNav current="orders" />

      {orders.length === 0 ? (
        <div className="empty">
          <p>Aún no tienes pedidos.</p>
          <Link href="/products" className="btn btn--primary">Ir a comprar</Link>
        </div>
      ) : (
        <ul className="cards">
          {orders.map((order) => (
            <li key={order.id} className="card">
              <div className="card__head">
                <h2>Pedido #{order.id.slice(-8).toUpperCase()}</h2>
                <span className={`status status--${order.status}`}>{ORDER_STATUS[order.status] ?? order.status}</span>
              </div>
              <p className="card__meta">
                {new Date(order.createdAt).toLocaleDateString("es-CO", { day: "numeric", month: "long", year: "numeric" })}, a {order.shippingAddress.street}, {order.shippingAddress.city}
              </p>
              <ul className="card__lines">
                {order.items.map((item) => (
                  <li key={item.id} className="sum-row">
                    <span>{item.variant.product.name} ({item.variant.size}, {item.variant.color}) x{item.quantity}</span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </li>
                ))}
              </ul>
              <div className="sum-row sum-row--total"><span>Total</span><span>{formatPrice(order.total)}</span></div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
