import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { currentUserId, unauthorized } from "@/lib/session";

export async function GET() {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  const items = await prisma.cartItem.findMany({
    where: { userId },
    include: { variant: { include: { product: true } } },
  });
  return NextResponse.json(items);
}

export async function POST(req: NextRequest) {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  const body = await req.json().catch(() => null);
  const variantId = typeof body?.variantId === "string" ? body.variantId : "";
  const quantity = Number.isInteger(body?.quantity) ? Math.min(Math.max(body.quantity, 1), 20) : 1;
  if (!variantId) return NextResponse.json({ error: "Falta la variante" }, { status: 400 });
  const item = await prisma.cartItem.upsert({
    where: { userId_variantId: { userId, variantId } },
    update: { quantity: { increment: quantity } },
    create: { userId, variantId, quantity },
  });
  return NextResponse.json(item);
}

export async function DELETE(req: NextRequest) {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  const body = await req.json().catch(() => null);
  if (typeof body?.variantId !== "string") return NextResponse.json({ error: "Falta la variante" }, { status: 400 });
  await prisma.cartItem.deleteMany({ where: { userId, variantId: body.variantId } });
  return NextResponse.json({ success: true });
}
