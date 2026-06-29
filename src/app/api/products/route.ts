import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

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

export async function POST(req: NextRequest) {
  const data = await req.json();
  const product = await prisma.product.create({
    data: {
      name: data.name,
      description: data.description,
      price: data.price,
      category: data.category,
      images: JSON.stringify(data.images || []),
    },
  });
  return NextResponse.json(product, { status: 201 });
}
