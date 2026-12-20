import type { Metadata } from "next";
import { Big_Shoulders, Golos_Text } from "next/font/google";
import "./globals.css";
import Providers from "@/components/ui/Providers";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const display = Big_Shoulders({ subsets: ["latin"], weight: "variable", axes: ["opsz"], variable: "--nf-display" });
const body = Golos_Text({ subsets: ["latin"], weight: ["400", "500"], variable: "--nf-body" });

export const metadata: Metadata = {
  title: "Nivora — Moda Urbana Colombia",
  description: "Descubre las últimas colecciones de Nivora. Camisetas, hoodies, pantalones, bermudas, camisas, chaquetas y accesorios.",
  keywords: ["moda urbana", "ropa colombia", "streetwear", "nivora"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-dvh flex flex-col">
        <a className="skip" href="#main">Saltar al contenido</a>
        <Providers>
          <Header />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
