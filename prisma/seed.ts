import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { DROP_01 } from "./drop01";

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;
if (!url) throw new Error("TURSO_DATABASE_URL is not set");

const adapter = new PrismaLibSql({ url, authToken });
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const prisma = new PrismaClient({ adapter } as any);

/**
 * Carga el Drop 01 de 931. Reemplaza el catálogo: borra productos, variantes
 * y carritos. Se niega a correr si ya hay pedidos, para no romperlos.
 */
async function main() {
  const orders = await prisma.order.count();
  if (orders > 0) {
    throw new Error(`Hay ${orders} pedidos en la base: el seed no borra el catálogo con pedidos encima.`);
  }
  await prisma.cartItem.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.product.deleteMany();

  for (const p of DROP_01) {
    await prisma.product.create({
      data: {
        name: p.name,
        description: p.description,
        price: p.price,
        category: p.category,
        gender: p.gender,
        images: JSON.stringify(p.images),
        variants: { create: p.variants },
      },
    });
  }
  console.log(`Drop 01 cargado: ${DROP_01.length} productos.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
