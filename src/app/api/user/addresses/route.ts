import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const addresses = await prisma.address.findMany({ where: { userId } });
  return NextResponse.json(addresses);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const data = await req.json();
  const address = await prisma.address.create({
    data: { userId, street: data.street, city: data.city, department: data.department, zipCode: data.zipCode || "", country: data.country || "Colombia" },
  });
  return NextResponse.json(address, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const data = await req.json();
  const address = await prisma.address.update({
    where: { id: data.id },
    data: { street: data.street, city: data.city, department: data.department, zipCode: data.zipCode, country: data.country },
  });
  return NextResponse.json(address);
}

export async function DELETE(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await req.json();
  await prisma.address.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
