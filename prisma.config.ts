import "dotenv/config";
import { defineConfig } from "prisma/config";

// prisma.config.ts solo es usado por el CLI (prisma generate, migrate diff…).
// La conexión real a Turso la maneja el adaptador PrismaLibSql en src/lib/db.ts
// usando TURSO_DATABASE_URL + TURSO_AUTH_TOKEN en tiempo de ejecución.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
});
