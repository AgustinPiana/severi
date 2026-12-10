import type { Metadata, Viewport } from "next";
import { Young_Serif, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { ProveedorCarrito } from "@/lib/carrito";
import { Encabezado } from "@/components/Encabezado";
import { Pie } from "@/components/Pie";
import { Revelar } from "@/components/Revelar";

const serif = Young_Serif({ subsets: ["latin"], weight: "400", variable: "--fuente-serif", display: "swap" });
const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--fuente-sans", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Aldo Severi — Obra gráfica y láminas",
    template: "%s — Aldo Severi",
  },
  description:
    "Grabados originales y láminas autorizadas de Aldo Severi (1928–2005), el pintor del tango, el fútbol, la murga y los paisajes de Quilmes.",
  openGraph: {
    title: "Aldo Severi — Obra gráfica y láminas",
    description: "Grabados originales y reproducciones autorizadas por la familia del artista.",
    locale: "es_AR",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#f5f0e6" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <ProveedorCarrito>
          <Encabezado />
          {children}
          <Pie />
          <Revelar />
        </ProveedorCarrito>
      </body>
    </html>
  );
}
