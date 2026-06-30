import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "**.cloudinary.com",
        pathname: "/**",
      },
    ],
  },

  // Expone las variables de entorno al cliente si se necesitasen
  // (TURSO_* nunca se exponen al cliente — solo viven en el servidor)
  serverExternalPackages: ["@prisma/client", "@prisma/adapter-libsql"],
};

export default nextConfig;
