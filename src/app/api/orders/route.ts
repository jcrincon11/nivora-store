import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const orders = await prisma.order.findMany({
    where: { userId },
    include: { items: { include: { variant: { include: { product: true } } } }, shippingAddress: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(orders);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const { shippingAddressId, items } = await req.json();

  if (!shippingAddressId || !items?.length) {
    return NextResponse.json({ error: "Faltan datos del pedido." }, { status: 400 });
  }

  const total = items.reduce((sum: number, item: { price: number; quantity: number }) => sum + item.price * item.quantity, 0);

  const order = await prisma.order.create({
    data: {
      userId,
      shippingAddressId,
      total,
      items: {
        create: items.map((item: { variantId: string; quantity: number; price: number }) => ({
          variantId: item.variantId,
          quantity: item.quantity,
          price: item.price,
        })),
      },
    },
    include: { items: true },
  });

  // Clear cart
  await prisma.cartItem.deleteMany({ where: { userId } });

  return NextResponse.json(order, { status: 201 });
}
