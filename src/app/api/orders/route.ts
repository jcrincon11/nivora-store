import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { parseImages } from "@/lib/catalog";
import { currentUserId, unauthorized } from "@/lib/session";
import { firstIssue, orderSchema } from "@/lib/validation";
import { shippingFor } from "@/lib/format";

export async function GET() {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  const orders = await prisma.order.findMany({
    where: { userId },
    include: { items: { include: { variant: { include: { product: true } } } }, shippingAddress: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(orders);
}

/**
 * Places an order. Prices, stock and the address are read from the database,
 * never trusted from the browser. Stock is reserved in the same transaction.
 * Payment is not connected yet: the order stays "pending".
 */
export async function POST(req: NextRequest) {
  const userId = await currentUserId();
  if (!userId) return unauthorized();

  const parsed = orderSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: firstIssue(parsed.error) }, { status: 400 });
  const { shippingAddressId, items } = parsed.data;

  const address = await prisma.address.findFirst({ where: { id: shippingAddressId, userId } });
  if (!address) return NextResponse.json({ error: "Elige una dirección de envío válida." }, { status: 400 });

  // merge duplicate lines of the same variant
  const wanted = new Map<string, number>();
  for (const i of items) wanted.set(i.variantId, (wanted.get(i.variantId) ?? 0) + i.quantity);

  const variants = await prisma.productVariant.findMany({
    where: { id: { in: [...wanted.keys()] } },
    include: { product: { select: { name: true, price: true, images: true } } },
  });
  if (variants.length !== wanted.size) {
    return NextResponse.json({ error: "Un producto del carrito ya no está disponible." }, { status: 409 });
  }
  const coming = variants.find((v) => parseImages(v.product.images).length === 0);
  if (coming) {
    return NextResponse.json({ error: `${coming.product.name} todavía no ha salido: aún no se puede comprar.` }, { status: 409 });
  }
  const unpriced = variants.find((v) => v.product.price <= 0);
  if (unpriced) {
    return NextResponse.json({ error: `${unpriced.product.name} todavía no tiene precio: aún no se puede comprar.` }, { status: 409 });
  }
  const short = variants.find((v) => v.stock < (wanted.get(v.id) ?? 0));
  if (short) {
    return NextResponse.json(
      { error: `Solo quedan ${short.stock} de ${short.product.name} (${short.size}, ${short.color}).` },
      { status: 409 }
    );
  }

  const subtotal = variants.reduce((sum, v) => sum + v.product.price * (wanted.get(v.id) ?? 0), 0);
  const total = subtotal + shippingFor(subtotal);

  try {
    const order = await prisma.$transaction(async (tx) => {
      for (const v of variants) {
        const qty = wanted.get(v.id) ?? 0;
        const { count } = await tx.productVariant.updateMany({
          where: { id: v.id, stock: { gte: qty } },
          data: { stock: { decrement: qty } },
        });
        if (count === 0) throw new Error("STOCK");
      }
      const created = await tx.order.create({
        data: {
          userId,
          shippingAddressId,
          total,
          items: {
            create: variants.map((v) => ({ variantId: v.id, quantity: wanted.get(v.id) ?? 0, price: v.product.price })),
          },
        },
        include: { items: true },
      });
      await tx.cartItem.deleteMany({ where: { userId } });
      return created;
    });
    return NextResponse.json(order, { status: 201 });
  } catch (e) {
    if (e instanceof Error && e.message === "STOCK") {
      return NextResponse.json({ error: "El stock cambió mientras comprabas. Revisa tu carrito." }, { status: 409 });
    }
    throw e;
  }
}
