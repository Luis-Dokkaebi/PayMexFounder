import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PayMexFounder · BITINVESTMENT × KIILONOVA × PAY MEX",
  description:
    "Autonomous Finance & Trade Venture Studio: propuesta de colaboración, pilotos e inversión. 22 tesis de venture building. Datos demo, no son resultados reales.",
  icons: { icon: "/favicon.png", apple: "/brand/app-icon-192.png" },
  openGraph: {
    title: "BITINVESTMENT × KIILONOVA × PAY MEX",
    description: "Una infraestructura. Dos mercados. 22 oportunidades de negocio. Propuesta no vinculante.",
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#071026",
};

export default function RootLayout({ children }: { readonly children: React.ReactNode }) {
  return (
    <html lang="es-MX">
      <body>{children}</body>
    </html>
  );
}
