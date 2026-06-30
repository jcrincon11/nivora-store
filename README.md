# NIVORA — Tienda E-Commerce de Moda Urbana

> Plataforma de comercio electrónico completa para la marca de ropa urbana **NIVORA**, construida con las tecnologías más modernas del ecosistema JavaScript/TypeScript. Diseñada con animaciones cinematográficas, experiencia de usuario premium y arquitectura escalable lista para producción.

---

## Tabla de Contenidos

1. [Descripción General](#descripción-general)
2. [Stack Tecnológico](#stack-tecnológico)
3. [Arquitectura del Proyecto](#arquitectura-del-proyecto)
4. [Estructura de Archivos](#estructura-de-archivos)
5. [Base de Datos y Modelos](#base-de-datos-y-modelos)
6. [Páginas y Rutas](#páginas-y-rutas)
7. [API Routes](#api-routes)
8. [Componentes UI](#componentes-ui)
9. [Sistema de Animaciones](#sistema-de-animaciones)
10. [Autenticación](#autenticación)
11. [Carrito de Compras](#carrito-de-compras)
12. [Cómo Ejecutar el Proyecto](#cómo-ejecutar-el-proyecto)
13. [Variables de Entorno](#variables-de-entorno)
14. [Scripts Disponibles](#scripts-disponibles)

---

## Descripción General

NIVORA es una tienda online de moda urbana colombiana con catálogo completo de **80 productos** distribuidos en 8 categorías: camisetas, hoodies, pantalones, bermudas, camisas, chaquetas, accesorios y una sección especial de ofertas (SALE).

La aplicación está construida con **Next.js 16 App Router**, lo que permite combinar renderizado en servidor (SSR) para SEO y velocidad, con componentes de cliente para interactividad. El resultado es una experiencia de compra rápida, fluida y visualmente impresionante.

### Características Principales

- **Catálogo completo** con 80 productos, imágenes reales (Unsplash) y variantes por talla y color
- **Hero cinematográfico** con planeta flotante animado, campo de estrellas, cuadrícula de perspectiva retro y texto con efecto glow
- **Cursor personalizado** con anillo de seguimiento con interpolación lineal (lerp) y expansión en hover
- **Animaciones de scroll** — cada sección revela su contenido suavemente al entrar en pantalla
- **Botones magnéticos** que reaccionan al movimiento del cursor
- **Sidebar de navegación** con las 7 categorías de ropa, sección de cuenta y redes sociales
- **Sistema de autenticación** completo (registro, login, sesión persistente con JWT)
- **Carrito de compras** con persistencia en localStorage
- **Checkout multi-paso** con selección de dirección y resumen de orden
- **Marquee ticker** animado con frases de la marca
- **Diseño 100% responsive** adaptado a móvil, tablet y escritorio
- **SEO optimizado** con metadata, Open Graph y rutas estáticas/dinámicas

---

## Stack Tecnológico

### Frontend

| Tecnología | Versión | Uso |
|---|---|---|
| **Next.js** | 16.2.9 | Framework principal (App Router, SSR, SSG) |
| **React** | 19 | UI components |
| **TypeScript** | 5 | Tipado estático en todo el proyecto |
| **Tailwind CSS** | v4 | Estilos utilitarios + sistema de diseño |

### Backend / Base de Datos

| Tecnología | Versión | Uso |
|---|---|---|
| **Prisma** | 7 | ORM para manejo de base de datos |
| **SQLite** | — | Base de datos embebida (archivo local) |
| **@prisma/adapter-libsql** | — | Adaptador requerido por Prisma 7 |
| **@libsql/client** | — | Cliente libSQL para SQLite |

### Autenticación

| Tecnología | Versión | Uso |
|---|---|---|
| **NextAuth.js** | v4 | Autenticación completa (sesiones JWT) |
| **bcryptjs** | — | Hash seguro de contraseñas |

### Estado Global

| Tecnología | Versión | Uso |
|---|---|---|
| **Zustand** | v5 | Estado del carrito (persiste en localStorage) |

### Imágenes

| Tecnología | Uso |
|---|---|
| **Unsplash CDN** | Imágenes de productos de alta calidad |
| **next/image** | Optimización automática de imágenes (WebP, lazy loading) |

---

## Arquitectura del Proyecto

```
App Router (Next.js 16)
├── Server Components  →  Páginas, layouts, fetching de datos
├── Client Components  →  Interactividad, animaciones, carrito
└── API Routes         →  Endpoints REST para operaciones CRUD
```

La arquitectura sigue el patrón **Server-first** de Next.js 14+:

- Las páginas que solo muestran datos (catálogo, productos) son **Server Components** — se renderizan en el servidor, son más rápidas y favorecen el SEO.
- Los componentes que necesitan interactividad (carrito, filtros, animaciones, cursor) son **Client Components** marcados con `"use client"`.
- Las API Routes manejan las operaciones que modifican datos (crear orden, newsletter, registro de usuarios).

---

## Estructura de Archivos

```
nivora-store/
├── prisma/
│   ├── schema.prisma          # Esquema de la base de datos
│   ├── seed.ts                # Script para poblar 80 productos
│   ├── prisma.config.ts       # Configuración del datasource (Prisma 7)
│   └── dev.db                 # Base de datos SQLite (generada al migrar)
│
├── src/
│   ├── app/                   # App Router de Next.js
│   │   ├── layout.tsx         # Layout raíz (Header, Footer, Providers)
│   │   ├── page.tsx           # Página de inicio (Hero, catálogo, secciones)
│   │   ├── globals.css        # Estilos globales + sistema de animaciones
│   │   │
│   │   ├── products/
│   │   │   ├── page.tsx       # Catálogo de productos con filtros
│   │   │   └── [id]/
│   │   │       ├── page.tsx           # Detalle del producto
│   │   │       └── AddToCartButton.tsx # Botón agregar al carrito (client)
│   │   │
│   │   ├── collections/
│   │   │   └── page.tsx       # Página de colecciones
│   │   │
│   │   ├── checkout/
│   │   │   └── page.tsx       # Checkout multi-paso
│   │   │
│   │   ├── auth/
│   │   │   ├── login/page.tsx     # Página de inicio de sesión
│   │   │   └── register/page.tsx  # Página de registro
│   │   │
│   │   ├── account/
│   │   │   ├── orders/page.tsx      # Mis pedidos
│   │   │   └── addresses/
│   │   │       ├── page.tsx         # Mis direcciones
│   │   │       └── edit/page.tsx    # Editar dirección
│   │   │
│   │   ├── contact/page.tsx   # Formulario de contacto
│   │   ├── privacy/page.tsx   # Política de privacidad
│   │   ├── terms/page.tsx     # Términos y condiciones
│   │   │
│   │   └── api/               # API Routes (endpoints REST)
│   │       ├── auth/[...nextauth]/route.ts  # NextAuth handler
│   │       ├── auth/register/route.ts       # Registro de usuarios
│   │       ├── products/route.ts            # GET productos con filtros
│   │       ├── cart/route.ts                # GET/POST/DELETE carrito
│   │       ├── orders/route.ts              # GET/POST órdenes
│   │       ├── user/addresses/route.ts      # CRUD direcciones
│   │       ├── newsletter/route.ts          # Suscripción newsletter
│   │       └── contact/route.ts             # Formulario de contacto
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx     # Navbar con logo, búsqueda, iconos
│   │   │   ├── Footer.tsx     # Footer con links, newsletter, redes
│   │   │   └── Sidebar.tsx    # Menú lateral con categorías
│   │   │
│   │   └── ui/
│   │       ├── Providers.tsx      # SessionProvider + CartProvider
│   │       ├── CustomCursor.tsx   # Cursor personalizado con lerp
│   │       ├── AnimateIn.tsx      # Wrapper de animación scroll
│   │       ├── TextReveal.tsx     # Revelación palabra por palabra
│   │       └── MagneticButton.tsx # Botón con efecto magnético
│   │
│   ├── hooks/
│   │   └── useInView.ts       # Hook IntersectionObserver
│   │
│   ├── store/
│   │   └── cart.ts            # Zustand store del carrito
│   │
│   └── lib/
│       ├── db.ts              # Instancia global de PrismaClient
│       └── auth.ts            # Configuración de NextAuth
│
├── next.config.ts             # Config Next.js (imágenes Unsplash)
├── tailwind.config.ts         # Config Tailwind CSS v4
├── tsconfig.json              # Config TypeScript
└── package.json               # Dependencias y scripts
```

---

## Base de Datos y Modelos

La base de datos es **SQLite** manejada por **Prisma 7** con el adaptador `@prisma/adapter-libsql`. El archivo de base de datos se guarda en `prisma/dev.db`.

### Modelos

#### `User` — Usuarios registrados
```
id            String   (CUID, PK)
name          String
email         String   (único)
password      String   (hash bcrypt)
createdAt     DateTime
addresses     Address[]
orders        Order[]
cartItems     CartItem[]
```

#### `Product` — Catálogo de productos
```
id            String   (CUID, PK)
name          String
description   String
price         Float
category      String   (camisetas | hoodies | pantalones | bermudas | camisas | chaquetas | accesorios | sale)
image         String   (URL Unsplash)
featured      Boolean
inStock       Boolean
createdAt     DateTime
variants      ProductVariant[]
orderItems    OrderItem[]
cartItems     CartItem[]
```

#### `ProductVariant` — Variantes de talla y color
```
id            String   (CUID, PK)
productId     String   (FK → Product)
size          String   (XS | S | M | L | XL | XXL)
color         String
stock         Int
```

#### `Address` — Direcciones de envío
```
id            String   (CUID, PK)
userId        String   (FK → User)
label         String   ("Casa", "Oficina", etc.)
street        String
city          String
department    String
postalCode    String
isDefault     Boolean
```

#### `Order` — Órdenes de compra
```
id            String   (CUID, PK)
userId        String   (FK → User)
total         Float
status        String   (pending | processing | shipped | delivered)
addressId     String   (FK → Address)
createdAt     DateTime
items         OrderItem[]
```

#### `OrderItem` — Ítems de cada orden
```
id            String   (CUID, PK)
orderId       String   (FK → Order)
productId     String   (FK → Product)
quantity      Int
price         Float
size          String
color         String
```

#### `CartItem` — Carrito persistido en BD (usuarios autenticados)
```
id            String   (CUID, PK)
userId        String   (FK → User)
productId     String   (FK → Product)
quantity      Int
size          String
color         String
```

#### `NewsletterSubscriber` — Suscriptores al newsletter
```
id            String   (CUID, PK)
email         String   (único)
createdAt     DateTime
```

---

## Páginas y Rutas

### `/` — Página de Inicio
La página más elaborada del proyecto. Contiene:

- **Hero Section** (100svh): Cuadrícula de perspectiva retro animada con CSS, campo de 80 estrellas generadas dinámicamente, planeta flotante con anillo orbital que gira (`animate-spin-slow`) y pulso de luz cian (`animate-pulse-glow`), el nombre NIVORA con tipografía enorme (`clamp(5rem, 18vw, 16rem)`), efecto de glow con `drop-shadow`, dos CTAs con efecto de relleno desde la izquierda al hover, y un indicador de scroll animado.
- **Marquee Ticker**: Banda de texto que se desplaza infinitamente con frases de la marca.
- **Grilla de Categorías**: 8 tarjetas de categoría con imagen de fondo, nombre y una barra cian animada que aparece al hover.
- **Sección Editorial**: Fondo oscuro con overlay de líneas de escaneo (efecto de pantalla CRT), título revelado por palabras y CTA.
- **SALE Section**: Fondo con rayas diagonales decorativas, texto con glow amarillo y productos destacados.
- **Split Banner**: Dos banners lado a lado para Camisas y Chaquetas con imágenes de fondo y overlay.

### `/products` — Catálogo de Productos
Lista paginada de productos. Soporta filtros por categoría vía query params (`?category=hoodies`). Muestra tarjetas de producto con imagen, nombre, precio, y un botón "Quick View" que aparece con animación al hacer hover.

### `/products/[id]` — Detalle de Producto
Página dinámica (SSR) que muestra:
- Imagen principal del producto
- Nombre, descripción, precio
- Selector de talla y color (variantes disponibles)
- Botón "Agregar al carrito" (componente cliente)
- Sección de productos recomendados

### `/collections` — Colecciones
Página estática que muestra las colecciones disponibles con imagen y número de productos.

### `/checkout` — Proceso de Compra
Multi-paso:
1. **Dirección**: Selección de dirección guardada o nueva
2. **Pago**: UI de tarjeta de crédito (formulario visual)
3. **Confirmación**: Resumen de orden y número de pedido

### `/auth/login` — Inicio de Sesión
Formulario con email y contraseña. Usa NextAuth `signIn("credentials")`. Redirige al home al autenticarse.

### `/auth/register` — Registro
Formulario de nombre, email y contraseña. Llama a `/api/auth/register`, luego inicia sesión automáticamente.

### `/account/orders` — Mis Pedidos
Lista de órdenes del usuario autenticado con estado, fecha y total.

### `/account/addresses` — Mis Direcciones
CRUD completo de direcciones de envío del usuario.

### `/contact` — Contacto
Formulario de nombre, email, asunto y mensaje. Llama a `/api/contact`.

### `/privacy` y `/terms` — Legal
Páginas estáticas con política de privacidad y términos de uso.

---

## API Routes

Todos los endpoints están en `src/app/api/`.

| Método | Ruta | Descripción | Auth |
|---|---|---|---|
| `POST` | `/api/auth/register` | Registra un nuevo usuario | No |
| `GET` | `/api/products` | Lista productos (soporta `?category=`, `?featured=true`) | No |
| `GET` | `/api/cart` | Obtiene el carrito del usuario | Sí |
| `POST` | `/api/cart` | Agrega ítem al carrito | Sí |
| `DELETE` | `/api/cart` | Elimina ítem del carrito | Sí |
| `GET` | `/api/orders` | Lista órdenes del usuario | Sí |
| `POST` | `/api/orders` | Crea una nueva orden | Sí |
| `GET` | `/api/user/addresses` | Lista direcciones del usuario | Sí |
| `POST` | `/api/user/addresses` | Crea una nueva dirección | Sí |
| `PUT` | `/api/user/addresses` | Actualiza una dirección | Sí |
| `DELETE` | `/api/user/addresses` | Elimina una dirección | Sí |
| `POST` | `/api/newsletter` | Suscribe un email al newsletter | No |
| `POST` | `/api/contact` | Envía mensaje de contacto | No |

---

## Componentes UI

### `CustomCursor.tsx`
Cursor personalizado que reemplaza el cursor del sistema en escritorio (detecta `pointer: fine`). Tiene dos capas:
- Un **punto negro** pequeño que sigue el cursor instantáneamente
- Un **anillo** que sigue con interpolación lineal (`lerp(current, target, 0.12)`) usando `requestAnimationFrame`, creando un efecto de "cola" fluida

Al pasar sobre links, botones o elementos con `data-cursor="magnetic"`, el anillo se expande a 56px y cambia a color cian, indicando interactividad.

### `TextReveal.tsx`
Divide el texto en palabras y las revela una por una al entrar en el viewport. Cada palabra está envuelta en un `overflow: hidden` y su contenido se desliza desde `translateY(110%)` hasta `translateY(0)` con un stagger de 60ms por palabra. Usa el hook `useInView` para detectar cuándo disparar la animación.

### `MagneticButton.tsx`
Botón con efecto magnético. Al mover el mouse sobre él, calcula el delta entre el cursor y el centro del elemento, y aplica una traslación del 35% de ese delta. Al salir, vuelve a su posición con una transición `cubic-bezier(.16,1,.3,1)`. Puede renderizarse como `<button>` o `<a>` según si recibe `href`.

### `AnimateIn.tsx`
Wrapper genérico de animación scroll. Acepta cualquier tag HTML (`div`, `section`, `article`, etc.), una animación CSS (por defecto `animate-fade-up`), y un delay. Usa `useInView` para agregar la clase de animación cuando el elemento entra en pantalla.

### `Header.tsx`
Navbar con:
- Logo de la marca (izquierda)
- Ícono de menú hamburguesa que abre el Sidebar
- Barra de búsqueda
- Íconos de usuario (login/cuenta), favoritos y carrito con contador de ítems
- Fondo con `backdrop-blur` y borde inferior sutil

### `Sidebar.tsx`
Panel lateral deslizante desde la izquierda que contiene:
- **Categorías de ropa** (colapsable): Camisetas 👕, Hoodies 🧥, Pantalones 👖, Bermudas 🩳, Camisas 👔, Chaquetas 🧣, Accesorios 🎩
- **Explorar**: Novedades, Sale (badge "Hot"), Colecciones
- **Mi Cuenta**: Acceso, Registro, Mis pedidos, Mis direcciones, Contacto
- Footer con iconos de redes sociales
- Overlay con `backdrop-blur` al fondo

### `Footer.tsx`
Footer completo con:
- Logo y descripción de la marca
- 4 columnas de links (Tienda, Ayuda, Legal, Síguenos)
- Formulario de suscripción al newsletter
- Copyright y métodos de pago

---

## Sistema de Animaciones

Todo el sistema de animaciones está definido en `src/app/globals.css`.

### Keyframes Definidos

| Nombre | Efecto |
|---|---|
| `fadeUp` | Aparece desde abajo (translateY 40px → 0) |
| `fadeDown` | Aparece desde arriba (translateY -30px → 0) |
| `fadeIn` | Aparece con fade simple |
| `slideLeft` | Entra desde la derecha (translateX 60px → 0) |
| `slideRight` | Entra desde la izquierda (translateX -60px → 0) |
| `scaleIn` | Aparece escalando (scale 0.88 → 1) |
| `clipUp` | Revelación con clip-path desde abajo |
| `marquee` | Desplazamiento horizontal infinito |
| `spin` | Rotación continua (usado en el anillo orbital) |
| `pulse-glow` | Pulso de luz cian (box-shadow animado) |
| `float` | Flotación suave arriba/abajo (translateY 0 ↔ -12px) |
| `shimmer` | Efecto skeleton loader |

### Clases de Animación

```css
.animate-fade-up      /* fadeUp 0.7s */
.animate-fade-down    /* fadeDown 0.6s */
.animate-fade-in      /* fadeIn 0.6s */
.animate-slide-left   /* slideLeft 0.7s */
.animate-slide-right  /* slideRight 0.7s */
.animate-scale-in     /* scaleIn 0.6s */
.animate-clip-up      /* clipUp 0.8s */
.animate-float        /* float 4s infinite */
.animate-spin-slow    /* spin 12s linear infinite */
.animate-pulse-glow   /* pulse-glow 2.5s infinite */
```

### Utilidades de Delay

```css
.delay-50   /* 50ms */
.delay-100  /* 100ms */
...
.delay-1000 /* 1000ms */
```

### Hook `useInView`
```typescript
// src/hooks/useInView.ts
// Usa IntersectionObserver con threshold 0.12
// Se desconecta automáticamente después del primer trigger (animación única)
const { ref, inView } = useInView();
```

### Easing Global
Todas las animaciones y transiciones usan la curva `cubic-bezier(.16,1,.3,1)` — una curva de resorte suave que empieza rápido y desacelera con un ligero overshoot, similar a las animaciones nativas de iOS/macOS.

---

## Autenticación

Implementada con **NextAuth.js v4** usando el proveedor `credentials` (email + contraseña).

### Flujo
1. El usuario se registra → la contraseña se hashea con `bcryptjs (rounds: 12)` → se guarda en BD
2. Al hacer login → NextAuth verifica el hash → crea una sesión **JWT**
3. El JWT se guarda en una cookie `httpOnly` y se verifica automáticamente en cada request
4. Los Server Components pueden acceder a la sesión con `getServerSession(authOptions)`
5. Los Client Components usan el hook `useSession()` de NextAuth

### Protección de Rutas
Las rutas de cuenta (`/account/*`, `/checkout`) redirigen al login si no hay sesión activa.

### Configuración de Sesión
```typescript
// src/lib/auth.ts
session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 } // 30 días
```

---

## Carrito de Compras

Implementado con **Zustand v5** con middleware `persist` para guardar el estado en `localStorage`.

### Estado del Carrito (`src/store/cart.ts`)
```typescript
interface CartItem {
  productId: string
  name: string
  price: number
  image: string
  size: string
  color: string
  quantity: number
}

interface CartStore {
  items: CartItem[]
  addItem(item: CartItem): void     // Agrega o incrementa cantidad
  removeItem(productId, size, color): void
  updateQuantity(productId, size, color, qty): void
  clearCart(): void
  total(): number
  itemCount(): number
}
```

El carrito persiste automáticamente en `localStorage` bajo la clave `"nivora-cart"`. Cuando el usuario cierra y vuelve a abrir el navegador, el carrito se restaura.

---

## Cómo Ejecutar el Proyecto

### Requisitos Previos
- **Node.js** v18 o superior
- **npm** v9 o superior

### Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/jcrincon11/nivora-store.git
cd nivora-store

# 2. Instalar dependencias
npm install

# 3. Crear el archivo de variables de entorno
# Crea un archivo .env con el contenido de la sección Variables de Entorno

# 4. Generar el cliente Prisma
npx prisma generate

# 5. Crear la base de datos y ejecutar migraciones
npx prisma migrate dev --name init

# 6. Poblar la base de datos con 80 productos de muestra
npx prisma db seed

# 7. Iniciar el servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
# NextAuth — Secreto para firmar los JWT
# Genera uno seguro con: openssl rand -base64 32
NEXTAUTH_SECRET=tu_secreto_super_seguro_aqui

# URL base de la aplicación
NEXTAUTH_URL=http://localhost:3000
```

> **Nota sobre la base de datos**: La URL de SQLite se configura directamente en `prisma/prisma.config.ts` usando la ruta del sistema de archivos, por lo que NO necesita variable de entorno.

---

## Scripts Disponibles

| Script | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo en puerto 3000 (con Turbopack) |
| `npm run build` | Genera el build de producción optimizado |
| `npm run start` | Inicia el servidor de producción (requiere build previo) |
| `npm run lint` | Ejecuta ESLint sobre el código |
| `npm run db:generate` | Genera el cliente Prisma a partir del schema |
| `npm run db:migrate` | Ejecuta las migraciones pendientes |
| `npm run db:seed` | Pobla la BD con los 80 productos de muestra |
| `npm run db:studio` | Abre Prisma Studio (interfaz visual de la BD) en puerto 5555 |
| `npm run db:reset` | Resetea la BD y vuelve a ejecutar seed (borra todos los datos) |

---

## Créditos

- **Imágenes**: [Unsplash](https://unsplash.com) — Fotografías de moda de alta resolución
- **Fuente**: [Inter](https://fonts.google.com/specimen/Inter) — Google Fonts
- **Iconos**: [Lucide React](https://lucide.dev)
- **Desarrollado con**: [Claude Code](https://claude.ai/code) + Next.js 16

---

*NIVORA — Moda Urbana Colombia © 2026*
