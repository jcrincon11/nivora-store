import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { currentUserId } from "@/lib/session";
import DeleteAddressButton from "./DeleteAddressButton";
import AccountNav from "../AccountNav";

export default async function AddressesPage() {
  const userId = await currentUserId();
  if (!userId) redirect("/auth/login?callbackUrl=/account/addresses");

  const addresses = await prisma.address.findMany({ where: { userId } });

  return (
    <div className="container doc">
      <h1>Direcciones.</h1>
      <AccountNav current="addresses" />

      {addresses.length === 0 ? (
        <div className="empty"><p>Aún no tienes direcciones.</p></div>
      ) : (
        <ul className="cards">
          {addresses.map((addr) => (
            <li key={addr.id} className="card card--row">
              <div>
                <h2>{addr.street}</h2>
                <p className="card__meta">{addr.city}, {addr.department}, {addr.country}</p>
              </div>
              <div className="card__actions">
                <Link href={`/account/addresses/edit?id=${addr.id}`} className="link">Editar</Link>
                <DeleteAddressButton id={addr.id} />
              </div>
            </li>
          ))}
        </ul>
      )}

      <Link href="/account/addresses/edit" className="btn btn--primary">Añadir una dirección</Link>
    </div>
  );
}
