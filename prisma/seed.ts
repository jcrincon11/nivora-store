import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import path from "path";

const dbPath = `file:${path.join(process.cwd(), "prisma", "dev.db")}`;
const adapter = new PrismaLibSql({ url: dbPath });
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const prisma = new PrismaClient({ adapter } as any);

const products = [
  {
    name: "Camiseta INOVA Retro",
    description: "Camiseta de algodón premium con gráfico INOVA retro. Fit regular, cuello redondo. 100% algodón peinado.",
    price: 89000,
    category: "camisetas",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&q=80",
    ]),
    variants: [
      { size: "S", color: "Negro", stock: 15 },
      { size: "M", color: "Negro", stock: 20 },
      { size: "L", color: "Negro", stock: 12 },
      { size: "XL", color: "Negro", stock: 8 },
      { size: "S", color: "Blanco", stock: 10 },
      { size: "M", color: "Blanco", stock: 18 },
      { size: "L", color: "Blanco", stock: 14 },
    ],
  },
  {
    name: "Camiseta Floral Slim",
    description: "Camiseta slim fit con gráfico floral exclusivo. Tela suave y duradera, perfecta para el día a día.",
    price: 75000,
    category: "camisetas",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
    ]),
    variants: [
      { size: "S", color: "Negro", stock: 20 },
      { size: "M", color: "Negro", stock: 25 },
      { size: "L", color: "Negro", stock: 15 },
      { size: "XL", color: "Negro", stock: 10 },
    ],
  },
  {
    name: "Camiseta Angels Gráfico",
    description: "Diseño urbano exclusivo de Nivora. Oversize con gráfico de alta resolución. Algodón 200g.",
    price: 85000,
    category: "camisetas",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80",
    ]),
    variants: [
      { size: "M", color: "Gris", stock: 12 },
      { size: "L", color: "Gris", stock: 18 },
      { size: "XL", color: "Gris", stock: 10 },
      { size: "XXL", color: "Gris", stock: 5 },
    ],
  },
  {
    name: "Hoodie NIVORA Classic",
    description: "Hoodie unisex con bordado de alta calidad. Interior de felpa suave, bolsillo canguro. Ideal para clima frío.",
    price: 185000,
    category: "hoodies",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80",
      "https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=600&q=80",
    ]),
    variants: [
      { size: "S", color: "Negro", stock: 8 },
      { size: "M", color: "Negro", stock: 15 },
      { size: "L", color: "Negro", stock: 12 },
      { size: "XL", color: "Negro", stock: 6 },
      { size: "M", color: "Azul marino", stock: 10 },
      { size: "L", color: "Azul marino", stock: 8 },
    ],
  },
  {
    name: "Hoodie Angels Oversize",
    description: "Hoodie oversize con gráfico Angels print. Corte relajado y moderno, perfecto para el street style.",
    price: 195000,
    category: "hoodies",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?w=600&q=80",
    ]),
    variants: [
      { size: "S", color: "Crema", stock: 5 },
      { size: "M", color: "Crema", stock: 12 },
      { size: "L", color: "Crema", stock: 10 },
      { size: "XL", color: "Crema", stock: 7 },
    ],
  },
  {
    name: "Jean Slim Urbano",
    description: "Jean slim fit de mezclilla de alta calidad. Diseño urbano con lavado especial. 98% algodón, 2% elastano.",
    price: 145000,
    category: "denim",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=600&q=80",
      "https://images.unsplash.com/photo-1475178626620-a4d074967452?w=600&q=80",
    ]),
    variants: [
      { size: "28", color: "Azul claro", stock: 8 },
      { size: "30", color: "Azul claro", stock: 15 },
      { size: "32", color: "Azul claro", stock: 12 },
      { size: "34", color: "Azul claro", stock: 8 },
      { size: "30", color: "Negro", stock: 10 },
      { size: "32", color: "Negro", stock: 14 },
      { size: "34", color: "Negro", stock: 6 },
    ],
  },
  {
    name: "Jean Wide Leg",
    description: "Tendencia wide leg con acabado premium. Lavado stone para un look vintage auténtico.",
    price: 155000,
    category: "denim",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80",
    ]),
    variants: [
      { size: "28", color: "Beige", stock: 6 },
      { size: "30", color: "Beige", stock: 10 },
      { size: "32", color: "Beige", stock: 8 },
      { size: "34", color: "Beige", stock: 4 },
    ],
  },
  {
    name: "Jean Cargo Denim",
    description: "Diseño cargo con múltiples bolsillos. Durabilidad y estilo urbano en un solo pantalón.",
    price: 165000,
    category: "denim",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1555689502-c4b22d76c56f?w=600&q=80",
    ]),
    variants: [
      { size: "30", color: "Azul oscuro", stock: 10 },
      { size: "32", color: "Azul oscuro", stock: 12 },
      { size: "34", color: "Azul oscuro", stock: 8 },
    ],
  },
  {
    name: "Gorra Snapback Nivora",
    description: "Gorra snapback con bordado de Nivora. Material premium de 6 paneles. Ajuste universal.",
    price: 65000,
    category: "accesorios",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&q=80",
    ]),
    variants: [
      { size: "Único", color: "Negro", stock: 25 },
      { size: "Único", color: "Blanco", stock: 20 },
      { size: "Único", color: "Beige", stock: 15 },
    ],
  },
  {
    name: "Camiseta INOVA — SALE",
    description: "Camiseta de edición especial INOVA con descuento exclusivo. Liquidación de inventario.",
    price: 49000,
    category: "sale",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=80",
    ]),
    variants: [
      { size: "M", color: "Negro", stock: 5 },
      { size: "L", color: "Negro", stock: 3 },
      { size: "XL", color: "Negro", stock: 2 },
    ],
  },
  {
    name: "Hoodie Básico — SALE",
    description: "Hoodie básico de temporada pasada. Descuento especial por liquidación.",
    price: 99000,
    category: "sale",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1614975059251-992f11792b9f?w=600&q=80",
    ]),
    variants: [
      { size: "S", color: "Gris", stock: 4 },
      { size: "M", color: "Gris", stock: 6 },
      { size: "L", color: "Gris", stock: 3 },
    ],
  },
  {
    name: "Camiseta Gráfica Don't Taste",
    description: "Edición limitada con gráfico artístico. Algodón ring-spun de alta suavidad.",
    price: 92000,
    category: "camisetas",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=600&q=80",
    ]),
    variants: [
      { size: "S", color: "Blanco", stock: 8 },
      { size: "M", color: "Blanco", stock: 15 },
      { size: "L", color: "Blanco", stock: 10 },
      { size: "XL", color: "Blanco", stock: 5 },
      { size: "M", color: "Negro", stock: 12 },
      { size: "L", color: "Negro", stock: 8 },
    ],
  },
];

async function main() {
  console.log("🌱 Seeding Nivora database...");

  // Clear existing
  await prisma.orderItem.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.product.deleteMany();

  for (const p of products) {
    const { variants, ...productData } = p;
    const product = await prisma.product.create({
      data: {
        ...productData,
        variants: {
          create: variants,
        },
      },
    });
    console.log(`  ✓ ${product.name} (${variants.length} variantes)`);
  }

  console.log(`\n✅ Seed completado: ${products.length} productos creados.`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
