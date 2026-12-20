import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { currentUserId, unauthorized } from "@/lib/session";
import { addressSchema, firstIssue } from "@/lib/validation";

export async function GET() {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  const addresses = await prisma.address.findMany({ where: { userId } });
  return NextResponse.json(addresses);
}

export async function POST(req: NextRequest) {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  const parsed = addressSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: firstIssue(parsed.error) }, { status: 400 });
  const address = await prisma.address.create({ data: { userId, ...parsed.data } });
  return NextResponse.json(address, { status: 201 });
}

/** Only the owner may change an address: the update is scoped to the session's user. */
export async function PUT(req: NextRequest) {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  const body = await req.json().catch(() => null);
  const parsed = addressSchema.safeParse(body);
  if (!body?.id || !parsed.success) {
    return NextResponse.json({ error: parsed.success ? "Falta la dirección" : firstIssue(parsed.error) }, { status: 400 });
  }
  const { count } = await prisma.address.updateMany({ where: { id: String(body.id), userId }, data: parsed.data });
  if (count === 0) return NextResponse.json({ error: "Dirección no encontrada" }, { status: 404 });
  return NextResponse.json({ success: true });
}

export async function DELETE(req: NextRequest) {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  const body = await req.json().catch(() => null);
  if (!body?.id) return NextResponse.json({ error: "Falta la dirección" }, { status: 400 });
  const used = await prisma.order.count({ where: { shippingAddressId: String(body.id), userId } });
  if (used > 0) {
    return NextResponse.json({ error: "Esta dirección tiene pedidos asociados y no se puede eliminar." }, { status: 409 });
  }
  const { count } = await prisma.address.deleteMany({ where: { id: String(body.id), userId } });
  if (count === 0) return NextResponse.json({ error: "Dirección no encontrada" }, { status: 404 });
  return NextResponse.json({ success: true });
}
