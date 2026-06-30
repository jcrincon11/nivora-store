import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/ui/Providers";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nivora — Moda Urbana Colombia",
  description: "Descubre las últimas colecciones de Nivora. Camisetas, hoodies, pantalones, bermudas, camisas, chaquetas y accesorios.",
  keywords: ["moda urbana", "ropa colombia", "streetwear", "nivora"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-white text-black">
        <Providers>
          <CustomCursor />
          <Header />
          <main className="flex-1 pb-16 md:pb-0">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
