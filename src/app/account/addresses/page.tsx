import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { redirect } from "next/navigation";
import DeleteAddressButton from "./DeleteAddressButton";

export default async function AddressesPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/auth/login");
  const userId = (session.user as { id: string }).id;

  const addresses = await prisma.address.findMany({ where: { userId } });

  return (
    <div className="max-w-screen-sm mx-auto px-4 py-10">
      <h1 className="text-xl font-black uppercase tracking-widest mb-2 flex items-center gap-2">
        Dirección
        <span className="w-2 h-2 bg-black rounded-full inline-block" />
      </h1>
      <p className="text-xs text-gray-500 mb-6">Seguimiento de tu entrega</p>

      {addresses.length === 0 ? (
        <p className="text-sm text-gray-400 mb-6">No tienes direcciones guardadas.</p>
      ) : (
        <div className="space-y-3 mb-6">
          {addresses.map((addr) => (
            <div key={addr.id} className="border border-gray-200 p-4 flex justify-between items-start">
              <div className="text-sm">
                <p className="font-semibold">{addr.street}</p>
                <p className="text-gray-500">{addr.city}, {addr.department}</p>
                <p className="text-gray-500">{addr.country}</p>
              </div>
              <div className="flex gap-2">
                <Link href={`/account/addresses/edit?id=${addr.id}`} className="text-xs underline hover:opacity-70">
                  Editar
                </Link>
                <DeleteAddressButton id={addr.id} />
              </div>
            </div>
          ))}
        </div>
      )}

      <Link
        href="/account/addresses/edit"
        className="inline-block border border-black px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
      >
        + Añadir una nueva dirección
      </Link>

      <div className="mt-10 pt-6 border-t border-gray-100">
        <div className="bg-black text-white p-4 text-xs space-y-2">
          <p className="text-gray-400">Cuenta</p>
          <div className="grid grid-cols-2 gap-2">
            <Link href="/account/orders" className="text-gray-400 hover:text-white">Pedidos</Link>
            <Link href="/terms" className="text-gray-400 hover:text-white">Términos</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
