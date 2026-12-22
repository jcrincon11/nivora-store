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
 * Pone al día el catálogo con drop01.ts sin recrearlo: los productos y variantes
 * que siguen conservan su id, así que los carritos y enlaces no se rompen.
 * Borra lo que ya no está en el archivo y fija el stock inicial. Se niega a
 * correr si ya hay pedidos, para no pisar el stock vendido.
 */
async function main() {
  const orders = await prisma.order.count();
  if (orders > 0) {
    throw new Error(`Hay ${orders} pedidos en la base: el seed no toca el catálogo con pedidos encima.`);
  }

  const key = (p: { name: string; gender: string }) => `${p.gender}|${p.name}`;
  const variantKey = (v: { size: string; color: string }) => `${v.size}|${v.color}`;
  const current = new Map(
    (await prisma.product.findMany({ include: { variants: true } })).map((p) => [key(p), p]),
  );
  let created = 0;

  for (const p of DROP_01) {
    const data = {
      name: p.name,
      description: p.description,
      price: p.price,
      category: p.category,
      gender: p.gender,
      images: JSON.stringify(p.images),
    };
    const old = current.get(key(p));
    if (!old) {
      await prisma.product.create({ data: { ...data, variants: { create: p.variants } } });
      created++;
      continue;
    }
    current.delete(key(p));
    await prisma.product.update({ where: { id: old.id }, data });

    const oldVariants = new Map(old.variants.map((v) => [variantKey(v), v]));
    for (const v of p.variants) {
      const same = oldVariants.get(variantKey(v));
      oldVariants.delete(variantKey(v));
      if (!same) await prisma.productVariant.create({ data: { ...v, productId: old.id } });
      else if (same.stock !== v.stock) await prisma.productVariant.update({ where: { id: same.id }, data: { stock: v.stock } });
    }
    await removeVariants([...oldVariants.values()].map((v) => v.id));
  }

  const gone = [...current.values()];
  await removeVariants(gone.flatMap((p) => p.variants.map((v) => v.id)));
  await prisma.product.deleteMany({ where: { id: { in: gone.map((p) => p.id) } } });
  console.log(`Drop 01 al día: ${DROP_01.length} productos (${created} nuevos, ${gone.length} retirados).`);
}

async function removeVariants(ids: string[]) {
  if (ids.length === 0) return;
  await prisma.cartItem.deleteMany({ where: { variantId: { in: ids } } });
  await prisma.productVariant.deleteMany({ where: { id: { in: ids } } });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
