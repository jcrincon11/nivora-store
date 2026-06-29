import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function OrdersPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/auth/login");
  const userId = (session.user as { id: string }).id;

  const orders = await prisma.order.findMany({
    where: { userId },
    include: { items: { include: { variant: { include: { product: true } } } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-screen-sm mx-auto px-4 py-10">
      <h1 className="text-xl font-black uppercase tracking-widest mb-6 flex items-center gap-2">
        Pedidos
        <span className="w-2 h-2 bg-black rounded-full inline-block" />
      </h1>

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 text-sm mb-6">No tienes pedidos aún.</p>
          <Link
            href="/products"
            className="inline-block border border-black px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
          >
            IR A COMPRAR
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="border border-gray-200 p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">Pedido #{order.id.slice(-8).toUpperCase()}</p>
                  <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleDateString("es-CO")}</p>
                </div>
                <span className={`text-xs px-2 py-1 font-semibold uppercase ${order.status === "completed" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                  {order.status}
                </span>
              </div>
              <div className="space-y-1 mb-3">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span>{item.variant.product.name} x{item.quantity}</span>
                    <span>${(item.price * item.quantity).toLocaleString("es-CO")}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between font-bold text-sm border-t pt-2">
                <span>Total</span>
                <span>${order.total.toLocaleString("es-CO")}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-10 pt-6 border-t border-gray-100">
        <div className="bg-black text-white p-4 text-xs space-y-1">
          <p className="text-gray-400">Políticas</p>
          <div className="grid grid-cols-2 gap-2 mt-2">
            <Link href="/terms" className="text-gray-400 hover:text-white">Términos &amp; Cond.</Link>
            <Link href="/account/addresses" className="text-gray-400 hover:text-white">Dirección</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
