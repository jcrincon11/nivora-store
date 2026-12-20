# 931 Athletic Studio

Tienda online de 931 Athletic Studio, ropa de running y gym hecha en Bogotá. From Base to Peak.

## Stack

- Next.js 16 (App Router), React 19, Tailwind CSS v4
- Prisma 7 con libSQL: SQLite en local, Turso en producción
- NextAuth (credenciales), Zustand para el carrito, Zod para validar la API
- Despliegue en Netlify (`netlify.toml`)

## Arrancar en local

```bash
npm install
cp .env.example .env        # completa NEXTAUTH_SECRET
npx prisma generate
npm run db:seed             # carga el Drop 01
npm run dev
```

## El catálogo

Todo el Drop 01 vive en `prisma/drop01.ts`: nombre, descripción, precio en COP, categoría (`running`, `gym`, `accesorios`), tallas, colores, stock e imágenes. Después de editarlo, `npm run db:seed` lo vuelve a cargar.

- El seed borra el catálogo anterior y no corre si ya hay pedidos.
- Un producto con `price: 0` aparece como "Precio por confirmar" y no se puede comprar; la API de pedidos también lo rechaza.
- Las fotos van en `public/drop01/` con el nombre `<prenda>-<color>-<n>.webp`. La foto 1 es el frente y la 2 la espalda: la tienda muestra la espalda al pasar el cursor, y en la ficha enseña solo las fotos del color elegido.

## Marca

- Colores (60/30/10): Negro Carbono `#0A0A0A`, Cima Grey `#2A2A2E`, Ruta Pink `#FF0A8A`; texto en Blanco Puro y el foil dorado `#C8A96A` solo como detalle. Están como tokens en `src/app/tokens.css`.
- Tipografía: Archivo condensada y Hanken Grotesk, en lugar de Founders Grotesk Condensed y Suisse Int'l mientras no haya licencia. Se cambian en `src/app/layout.tsx`.
- Las imágenes de la sede de la Calle 95 son renders del proyecto y se presentan como tales.
