import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;
if (!url) throw new Error("TURSO_DATABASE_URL is not set");

const adapter = new PrismaLibSql({ url, authToken });
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const prisma = new PrismaClient({ adapter } as any);

const SIZES_STD   = ["XS","S","M","L","XL","XXL"];
const SIZES_DENIM = ["28","30","32","34","36"];
const SIZES_UNI   = ["Único"];

function variants(sizes: string[], colors: string[], stock = 12) {
  return sizes.flatMap(size => colors.map(color => ({ size, color, stock })));
}

const products = [
  /* ─── CAMISETAS ─────────────────────────────── */
  {
    name: "Camiseta INOVA Retro Grid",
    description: "Camiseta oversized con gráfico retro grid INOVA. Algodón 220g ring-spun.",
    price: 89000, category: "camisetas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=700&q=80","https://images.unsplash.com/photo-1562157873-818bc0726f68?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro","Blanco"]),
  },
  {
    name: "Camiseta Floral Slim",
    description: "Slim fit con gráfico floral exclusivo en serigrafía de alta definición.",
    price: 75000, category: "camisetas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro","Gris"]),
  },
  {
    name: "Camiseta Angels Print",
    description: "Diseño urbano ángeles en impresión DTF. Oversize fit.",
    price: 85000, category: "camisetas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=700&q=80"]),
    variants: variants(["S","M","L","XL"], ["Gris","Blanco"]),
  },
  {
    name: "Camiseta Don't Taste",
    description: "Edición limitada art-print en algodón suave ring-spun 180g.",
    price: 92000, category: "camisetas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Blanco","Negro"]),
  },
  {
    name: "Camiseta Básica Essential",
    description: "Básica de cuello redondo, algodón peinado 200g. Infaltable en tu guardarropa.",
    price: 59000, category: "camisetas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro","Blanco","Gris","Beige"]),
  },
  {
    name: "Camiseta Street Graphic",
    description: "Gráfico urbano de gran formato, impresión pigmentada lavada.",
    price: 95000, category: "camisetas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=700&q=80"]),
    variants: variants(["S","M","L","XL","XXL"], ["Negro","Marrón"]),
  },
  {
    name: "Camiseta Tie-Dye Nivora",
    description: "Tie-dye artesanal único. Algodón orgánico 100%.",
    price: 98000, category: "camisetas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1554568218-0f1715e72254?w=700&q=80"]),
    variants: variants(["S","M","L","XL"], ["Multicolor"]),
  },
  {
    name: "Camiseta Vintage Wash",
    description: "Lavado ácido para un look vintage auténtico. Oversized.",
    price: 82000, category: "camisetas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Gris claro","Arena"]),
  },
  {
    name: "Camiseta Manga Larga Ribbed",
    description: "Manga larga acanalada slim fit. Perfecta para entretiempo.",
    price: 79000, category: "camisetas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1542574621-e088a4464f7e?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro","Crema"]),
  },
  {
    name: "Camiseta Drop Shoulder",
    description: "Hombro caído ultra trendy. Algodón grueso 240g.",
    price: 88000, category: "camisetas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1618517351616-38fb9c5210c6?w=700&q=80"]),
    variants: variants(["S","M","L","XL"], ["Negro","Blanco","Verde militar"]),
  },

  /* ─── HOODIES ────────────────────────────────── */
  {
    name: "Hoodie NIVORA Classic",
    description: "Hoodie unisex con bordado premium. Interior felpa suave 320g.",
    price: 185000, category: "hoodies",
    images: JSON.stringify(["https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=700&q=80","https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro","Azul marino"]),
  },
  {
    name: "Hoodie Angels Oversize",
    description: "Hoodie oversize angels print. Corte relajado street style.",
    price: 195000, category: "hoodies",
    images: JSON.stringify(["https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?w=700&q=80"]),
    variants: variants(["S","M","L","XL","XXL"], ["Crema","Gris"]),
  },
  {
    name: "Hoodie Zip-Up Técnico",
    description: "Cierre central, bolsillos con cremallera. Tejido técnico anti-pilling.",
    price: 215000, category: "hoodies",
    images: JSON.stringify(["https://images.unsplash.com/photo-1614975059251-992f11792b9f?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro","Gris antracita"]),
  },
  {
    name: "Hoodie Tie-Dye Retro",
    description: "Tie-dye artesanal en hoodie premium. Pieza única.",
    price: 210000, category: "hoodies",
    images: JSON.stringify(["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700&q=80"]),
    variants: variants(["S","M","L","XL"], ["Multicolor"]),
  },
  {
    name: "Hoodie Cropped Femenino",
    description: "Hoodie cropped fit para mujer. Canguro frontal, puños acanalados.",
    price: 175000, category: "hoodies",
    images: JSON.stringify(["https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700&q=80"]),
    variants: variants(["XS","S","M","L"], ["Rosa empolvado","Negro","Lavanda"]),
  },
  {
    name: "Hoodie Vintage Fleece",
    description: "Fleece interior ultra suave. Bordado vintage en pecho.",
    price: 188000, category: "hoodies",
    images: JSON.stringify(["https://images.unsplash.com/photo-1516826957135-700dedea698c?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Marrón","Verde oliva"]),
  },
  {
    name: "Hoodie Lightweight Summer",
    description: "Hoodie ligero para primavera-verano. Algodón 240g.",
    price: 155000, category: "hoodies",
    images: JSON.stringify(["https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Blanco","Beige","Gris claro"]),
  },
  {
    name: "Hoodie Graphic Full-Print",
    description: "Full-print sublimado con diseño exclusivo INOVA all-over.",
    price: 225000, category: "hoodies",
    images: JSON.stringify(["https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=700&q=80"]),
    variants: variants(["S","M","L","XL"], ["Negro print","Blanco print"]),
  },
  {
    name: "Hoodie Quarter-Zip",
    description: "Quarter-zip estilo college. Cómodo y versátil.",
    price: 198000, category: "hoodies",
    images: JSON.stringify(["https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro","Gris","Azul"]),
  },
  {
    name: "Hoodie Sherpa Interior",
    description: "Interior sherpa ultra abrigado. Ideal para invierno.",
    price: 245000, category: "hoodies",
    images: JSON.stringify(["https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro","Café"]),
  },

  /* ─── PANTALONES ─────────────────────────────── */
  {
    name: "Jean Slim Urbano Negro",
    description: "Jean slim fit, lavado negro intenso. 98% algodón, 2% elastano.",
    price: 145000, category: "pantalones",
    images: JSON.stringify(["https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=700&q=80"]),
    variants: variants(SIZES_DENIM, ["Negro"]),
  },
  {
    name: "Jean Slim Azul Clásico",
    description: "El jean clásico que nunca falla. Corte slim fit ideal.",
    price: 138000, category: "pantalones",
    images: JSON.stringify(["https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=700&q=80"]),
    variants: variants(SIZES_DENIM, ["Azul claro","Azul oscuro"]),
  },
  {
    name: "Jean Wide Leg Beige",
    description: "Tendencia wide leg con lavado beige vintage. Pierna ancha relajada.",
    price: 158000, category: "pantalones",
    images: JSON.stringify(["https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=700&q=80"]),
    variants: variants(SIZES_DENIM, ["Beige","Blanco"]),
  },
  {
    name: "Cargo Pants Tactical",
    description: "Pantalón cargo con 6 bolsillos funcionales. Tela ripstop resistente.",
    price: 168000, category: "pantalones",
    images: JSON.stringify(["https://images.unsplash.com/photo-1555689502-c4b22d76c56f?w=700&q=80"]),
    variants: variants(SIZES_DENIM, ["Negro","Verde militar","Arena"]),
  },
  {
    name: "Jogger Premium Nivora",
    description: "Jogger con elástico en cintura y tobillo. Tela French Terry.",
    price: 128000, category: "pantalones",
    images: JSON.stringify(["https://images.unsplash.com/photo-1542272604-787c3835535d?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro","Gris","Beige"]),
  },
  {
    name: "Pantalón Chino Slim",
    description: "Chino slim fit en algodón stretch. Versátil para cualquier ocasión.",
    price: 135000, category: "pantalones",
    images: JSON.stringify(["https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Beige","Navy","Gris"]),
  },
  {
    name: "Jean Distressed Patches",
    description: "Jean con roturas y parches artesanales. Edición limitada.",
    price: 175000, category: "pantalones",
    images: JSON.stringify(["https://images.unsplash.com/photo-1475178626620-a4d074967452?w=700&q=80"]),
    variants: variants(SIZES_DENIM, ["Azul medio"]),
  },
  {
    name: "Pantalón Parachute",
    description: "Estilo parachute con cordones y múltiples bolsillos. Ultra tendencia.",
    price: 185000, category: "pantalones",
    images: JSON.stringify(["https://images.unsplash.com/photo-1509631179647-0177331693ae?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro","Gris","Caqui"]),
  },
  {
    name: "Jean Carpenter Oversized",
    description: "Estilo carpenter con presilla lateral. Denim pesado 14oz.",
    price: 162000, category: "pantalones",
    images: JSON.stringify(["https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=700&q=80"]),
    variants: variants(SIZES_DENIM, ["Índigo"]),
  },
  {
    name: "Pantalón Lino Summer",
    description: "Lino 100% para días de calor. Corte relajado y fresco.",
    price: 118000, category: "pantalones",
    images: JSON.stringify(["https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Blanco","Beige","Azul"]),
  },

  /* ─── BERMUDAS ───────────────────────────────── */
  {
    name: "Bermuda Cargo Utility",
    description: "Bermuda cargo con bolsillos laterales. Tejido ripstop ligero.",
    price: 115000, category: "bermudas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro","Verde militar","Caqui"]),
  },
  {
    name: "Bermuda Denim Básica",
    description: "Short denim clásico con lavado medio. Infaltable para el verano.",
    price: 98000, category: "bermudas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Azul","Negro"]),
  },
  {
    name: "Bermuda Chino Slim",
    description: "Bermuda chino en algodón stretch. Corte slim fit.",
    price: 105000, category: "bermudas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1562183241-b937e95585b6?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Beige","Navy","Blanco"]),
  },
  {
    name: "Bermuda Streetwear Print",
    description: "Bermuda con print exclusivo all-over. Tela sublimada.",
    price: 125000, category: "bermudas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=700&q=80"]),
    variants: variants(["S","M","L","XL"], ["Print negro","Print blanco"]),
  },
  {
    name: "Bermuda Linen Flow",
    description: "Lino mezclado, ultra fresco. Cintura elástica con cordón.",
    price: 95000, category: "bermudas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1560243563-062bfc001d68?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Blanco","Beige","Terracota"]),
  },
  {
    name: "Bermuda Nylon Tech",
    description: "Nylon resistente al agua, secado rápido. Estilo outdoor.",
    price: 132000, category: "bermudas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1519058082700-08a0b56da9b4?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro","Azul"]),
  },
  {
    name: "Bermuda Fleece Cozy",
    description: "Bermuda en fleece para interiores y outfits casuales.",
    price: 88000, category: "bermudas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1587828941842-30bfef9fe6e9?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Gris","Negro","Beige"]),
  },
  {
    name: "Bermuda Varsity Stripe",
    description: "Bermuda con banda lateral estilo varsity. Algodón 100%.",
    price: 108000, category: "bermudas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1606902965551-dce093cda6e7?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro/blanco","Negro/rojo"]),
  },
  {
    name: "Bermuda Denim Distressed",
    description: "Denim con roturas y efecto desgastado. Cut-off finish.",
    price: 112000, category: "bermudas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1617952236317-0bd127407984?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Azul desgastado"]),
  },
  {
    name: "Bermuda Parachute Pocket",
    description: "Estilo parachute en bermuda. Múltiples bolsillos utilitarios.",
    price: 138000, category: "bermudas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro","Gris"]),
  },

  /* ─── CAMISAS ────────────────────────────────── */
  {
    name: "Camisa Oxford Button-Down",
    description: "Oxford clásica 100% algodón. Cuello button-down. Fit slim.",
    price: 128000, category: "camisas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Blanco","Azul claro","Negro"]),
  },
  {
    name: "Camisa Lino Verano",
    description: "Lino puro, transpirable y fresco. Perfecta para días calurosos.",
    price: 118000, category: "camisas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Blanco","Beige","Celeste"]),
  },
  {
    name: "Camisa Flannel Cuadros",
    description: "Franela de algodón con patrón cuadros. Oversized para capas.",
    price: 138000, category: "camisas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1518894781321-630e638d0742?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro/rojo","Azul/negro","Verde/negro"]),
  },
  {
    name: "Camisa Cuban Collar",
    description: "Cuello cubano estilo resort. Impresión tropical exclusiva.",
    price: 145000, category: "camisas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro","Blanco","Azul tropical"]),
  },
  {
    name: "Camisa Denim Overshirt",
    description: "Overshirt en denim ligero. Ideal sobre camisetas.",
    price: 155000, category: "camisas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Azul medio","Negro","Gris"]),
  },
  {
    name: "Camisa Militar Utility",
    description: "Camisa estilo militar con bolsillos frontales. Algodón grueso.",
    price: 142000, category: "camisas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1512353087810-25dfcd100962?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Verde militar","Arena","Negro"]),
  },
  {
    name: "Camisa Seersucker Stripe",
    description: "Seersucker a rayas, tela texturizada ligera y fresca.",
    price: 122000, category: "camisas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1588359348347-9bc6cbbb689e?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Azul/blanco","Rosa/blanco"]),
  },
  {
    name: "Camisa Henley Manga Corta",
    description: "Henley con 3 botones al cuello. Algodón suave 180g.",
    price: 96000, category: "camisas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1519058082700-08a0b56da9b4?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro","Blanco","Gris"]),
  },
  {
    name: "Camisa Poplin Formal",
    description: "Poplin de algodón sin arrugas. Para looks más formales.",
    price: 132000, category: "camisas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Blanco","Azul","Gris claro"]),
  },
  {
    name: "Camisa Corduroy Velvet",
    description: "Pana fina suave al tacto. Estilo retro renovado.",
    price: 148000, category: "camisas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1617952236317-0bd127407984?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Terracota","Verde musgo","Camel"]),
  },

  /* ─── CHAQUETAS ──────────────────────────────── */
  {
    name: "Bomber Satin Nivora",
    description: "Bomber en satén brillante con ribetes en contraste. Emblema bordado.",
    price: 285000, category: "chaquetas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro","Verde militar"]),
  },
  {
    name: "Chaqueta Denim Trucker",
    description: "Trucker jacket en denim 12oz. Clásico reinventado.",
    price: 248000, category: "chaquetas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Azul claro","Negro","Azul oscuro"]),
  },
  {
    name: "Chaqueta Cuero PU Moto",
    description: "PU premium efecto cuero, forro interior. Estilo moto.",
    price: 320000, category: "chaquetas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro"]),
  },
  {
    name: "Cortavientos Nylon",
    description: "Nylon ligero impermeable, empacable. Esencial para el viaje.",
    price: 195000, category: "chaquetas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1604644401890-0bd678c83788?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro","Beige","Azul"]),
  },
  {
    name: "Chaqueta Varsity College",
    description: "Varsity wool-blend con mangas de cuero y parches bordados.",
    price: 345000, category: "chaquetas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1516826957135-700dedea698c?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro/beige","Navy/blanco"]),
  },
  {
    name: "Parka Oversize Utility",
    description: "Parka larga con capucha. Múltiples bolsillos con cremallera.",
    price: 375000, category: "chaquetas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro","Verde oliva"]),
  },
  {
    name: "Chaqueta Shearling Teddy",
    description: "Teddy shearling sintético ultra suave. Cuello redondo.",
    price: 298000, category: "chaquetas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1608063615781-e2ef8c73d114?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Camel","Gris","Negro"]),
  },
  {
    name: "Chaqueta Coach Nylon",
    description: "Coach jacket ligera en nylon ripstop. Bordado en pecho.",
    price: 215000, category: "chaquetas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro","Blanco","Azul marino"]),
  },
  {
    name: "Chaqueta Puffer Ligera",
    description: "Puffer acolchada desmontable. Relleno sintético reciclado.",
    price: 265000, category: "chaquetas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1578681994506-b8f463449011?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro","Gris","Beige"]),
  },
  {
    name: "Chaqueta Fleece Polar",
    description: "Polar 300g con cremallera full. Cuello alto protector.",
    price: 178000, category: "chaquetas",
    images: JSON.stringify(["https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=700&q=80"]),
    variants: variants(SIZES_STD, ["Negro","Gris","Azul marino"]),
  },

  /* ─── ACCESORIOS ─────────────────────────────── */
  {
    name: "Gorra Snapback NIVORA",
    description: "Snapback 6 paneles con bordado 3D. Ajuste trasero.",
    price: 65000, category: "accesorios",
    images: JSON.stringify(["https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=700&q=80"]),
    variants: variants(SIZES_UNI, ["Negro","Blanco","Verde","Rojo"]),
  },
  {
    name: "Gorra Dad Hat Vintage",
    description: "Dad hat en algodón lavado. Cierre metálico ajustable.",
    price: 58000, category: "accesorios",
    images: JSON.stringify(["https://images.unsplash.com/photo-1534215754734-18e55d13e346?w=700&q=80"]),
    variants: variants(SIZES_UNI, ["Beige","Negro","Azul"]),
  },
  {
    name: "Beanie Ribbed Lana",
    description: "Beanie acanalado 100% lana merino. Cálido y estiloso.",
    price: 48000, category: "accesorios",
    images: JSON.stringify(["https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=700&q=80"]),
    variants: variants(SIZES_UNI, ["Negro","Gris","Camel","Blanco"]),
  },
  {
    name: "Bolso Tote Canvas",
    description: "Tote bag de lona resistente 12oz. Asa doble reforzada.",
    price: 72000, category: "accesorios",
    images: JSON.stringify(["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=80"]),
    variants: variants(SIZES_UNI, ["Negro","Beige","Blanco"]),
  },
  {
    name: "Cinturón Cuero Reversible",
    description: "Cuero genuino reversible negro/marrón. Hebilla sólida.",
    price: 85000, category: "accesorios",
    images: JSON.stringify(["https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?w=700&q=80"]),
    variants: [
      { size: "S (80cm)", color: "Negro/Marrón", stock: 15 },
      { size: "M (90cm)", color: "Negro/Marrón", stock: 20 },
      { size: "L (100cm)", color: "Negro/Marrón", stock: 12 },
    ],
  },
  {
    name: "Calcetines Pack x3 NIVORA",
    description: "Pack de 3 pares. Algodón con bordado NIVORA. Varios diseños.",
    price: 38000, category: "accesorios",
    images: JSON.stringify(["https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=700&q=80"]),
    variants: [
      { size: "36-39", color: "Pack clásico", stock: 30 },
      { size: "40-43", color: "Pack clásico", stock: 25 },
      { size: "36-39", color: "Pack color", stock: 20 },
      { size: "40-43", color: "Pack color", stock: 18 },
    ],
  },
  {
    name: "Mochila Urbana 20L",
    description: "Mochila de 20L en tela balística. Compartimento laptop 15\".",
    price: 148000, category: "accesorios",
    images: JSON.stringify(["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=80"]),
    variants: variants(SIZES_UNI, ["Negro","Gris","Verde militar"]),
  },
  {
    name: "Bufanda Knit Oversize",
    description: "Bufanda tejida de punto grueso. Extra larga para múltiples estilos.",
    price: 55000, category: "accesorios",
    images: JSON.stringify(["https://images.unsplash.com/photo-1520903074185-8eca362b3dce?w=700&q=80"]),
    variants: variants(SIZES_UNI, ["Negro","Gris","Camel"]),
  },
  {
    name: "Gafas Retro Square",
    description: "Montura cuadrada retro UV400. Varios tonos de cristal.",
    price: 78000, category: "accesorios",
    images: JSON.stringify(["https://images.unsplash.com/photo-1473496169904-658ba7574b0d?w=700&q=80"]),
    variants: variants(SIZES_UNI, ["Negro/negro","Carey/verde","Carey/marrón"]),
  },
  {
    name: "Riñonera Nylon Tech",
    description: "Riñonera crossbody en nylon resistente. 2 compartimentos.",
    price: 92000, category: "accesorios",
    images: JSON.stringify(["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700&q=80"]),
    variants: variants(SIZES_UNI, ["Negro","Beige","Gris"]),
  },

  /* ─── SALE ───────────────────────────────────── */
  {
    name: "Camiseta INOVA — SALE",
    description: "Edición especial INOVA en liquidación. Stock limitado.",
    price: 49000, category: "sale",
    images: JSON.stringify(["https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=700&q=80"]),
    variants: variants(["M","L","XL"], ["Negro"]),
  },
  {
    name: "Hoodie Básico — SALE",
    description: "Hoodie de temporada pasada. Descuento especial.",
    price: 99000, category: "sale",
    images: JSON.stringify(["https://images.unsplash.com/photo-1614975059251-992f11792b9f?w=700&q=80"]),
    variants: variants(["S","M","L"], ["Gris"]),
  },
  {
    name: "Jean Slim Negro — SALE",
    description: "Jean slim negro liquidación. Tallas limitadas.",
    price: 89000, category: "sale",
    images: JSON.stringify(["https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=700&q=80"]),
    variants: variants(["30","32","34"], ["Negro"]),
  },
  {
    name: "Bermuda Cargo — SALE",
    description: "Bermuda cargo en liquidación final. Hasta agotar existencias.",
    price: 68000, category: "sale",
    images: JSON.stringify(["https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=700&q=80"]),
    variants: variants(["S","M","L"], ["Negro","Verde"]),
  },
  {
    name: "Camisa Oxford — SALE",
    description: "Camisa oxford descuento 40%. Tallas reducidas.",
    price: 75000, category: "sale",
    images: JSON.stringify(["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700&q=80"]),
    variants: variants(["S","M","L","XL"], ["Blanco"]),
  },
  {
    name: "Chaqueta Denim — SALE",
    description: "Trucker denim temporada anterior. Gran descuento.",
    price: 148000, category: "sale",
    images: JSON.stringify(["https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=700&q=80"]),
    variants: variants(["S","M","L"], ["Azul claro"]),
  },
  {
    name: "Gorra Snapback — SALE",
    description: "Gorra colección anterior. 50% de descuento.",
    price: 32000, category: "sale",
    images: JSON.stringify(["https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=700&q=80"]),
    variants: variants(SIZES_UNI, ["Negro","Blanco"]),
  },
  {
    name: "Hoodie Zip-Up — SALE",
    description: "Hoodie con cremallera. Descuento 45%.",
    price: 118000, category: "sale",
    images: JSON.stringify(["https://images.unsplash.com/photo-1614975059251-992f11792b9f?w=700&q=80"]),
    variants: variants(["M","L","XL"], ["Negro","Gris"]),
  },
  {
    name: "Pantalón Chino — SALE",
    description: "Chino slim liquidación. Varios colores disponibles.",
    price: 78000, category: "sale",
    images: JSON.stringify(["https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=700&q=80"]),
    variants: variants(["S","M","L","XL"], ["Beige","Navy"]),
  },
  {
    name: "Mochila 20L — SALE",
    description: "Mochila urbana. Última unidad en descuento.",
    price: 95000, category: "sale",
    images: JSON.stringify(["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=80"]),
    variants: variants(SIZES_UNI, ["Negro"]),
  },
];

async function main() {
  console.log("🌱  Seeding Nivora database — " + products.length + " productos...\n");

  await prisma.orderItem.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.product.deleteMany();

  const byCategory: Record<string, number> = {};

  for (const p of products) {
    const { variants: pvs, ...data } = p;
    await prisma.product.create({ data: { ...data, variants: { create: pvs } } });
    byCategory[p.category] = (byCategory[p.category] || 0) + 1;
    process.stdout.write(`  ✓  [${p.category.padEnd(12)}]  ${p.name}\n`);
  }

  console.log("\n─────────────────────────────");
  for (const [cat, n] of Object.entries(byCategory)) {
    console.log(`  ${cat.padEnd(14)} ${n} productos`);
  }
  console.log("─────────────────────────────");
  console.log(`✅  Total: ${products.length} productos insertados.\n`);
}

main().catch(console.error).finally(() => prisma.$disconnect());
