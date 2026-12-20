import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const sort = searchParams.get("sort");

  const products = await prisma.product.findMany({
    where: category ? { category } : undefined,
    include: { variants: true },
    orderBy: sort === "newest" ? { createdAt: "desc" } : { name: "asc" },
  });
  return NextResponse.json(products);
}

/**
 * Creating products is for the store's admins only: emails listed in
 * ADMIN_EMAILS (comma separated). Before this check anyone could add products.
 */
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  const admins = (process.env.ADMIN_EMAILS ?? "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
  const email = session?.user?.email?.toLowerCase();
  if (!email || !admins.includes(email)) {
    return NextResponse.json({ error: "No autorizado" }, { status: 403 });
  }

  const data = await req.json().catch(() => null);
  if (!data?.name || !data?.description || typeof data.price !== "number" || !data?.category) {
    return NextResponse.json({ error: "Faltan datos del producto." }, { status: 400 });
  }
  const product = await prisma.product.create({
    data: {
      name: String(data.name),
      description: String(data.description),
      price: data.price,
      category: String(data.category),
      images: JSON.stringify(Array.isArray(data.images) ? data.images : []),
    },
  });
  return NextResponse.json(product, { status: 201 });
}
