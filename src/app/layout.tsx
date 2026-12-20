import type { Metadata } from "next";
import { Archivo, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import Providers from "@/components/ui/Providers";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// Stand-ins for the brand faces: Founders Grotesk Condensed (display) and Suisse Int'l (body).
const display = Archivo({ subsets: ["latin"], weight: "variable", axes: ["wdth"], variable: "--nf-display" });
const body = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500"], variable: "--nf-body" });

export const metadata: Metadata = {
  title: "931 Athletic Studio — From Base to Peak",
  description: "Ropa de running y training forjada en Bogotá. Drop 01: running jacket, half-tight y medias técnicas.",
  keywords: ["931", "nine three one", "running", "ropa de running", "Bogotá", "athletic studio"],
  icons: { icon: "/brand/931-mark.png" },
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
