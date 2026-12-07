import type { Metadata } from "next";
import { Bricolage_Grotesque, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/Analytics";
import { NEGOCIO, SITIO } from "@/lib/sitio";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Páginas web en Talagante | EmpreWeb",
  description: "Diseño de páginas web, landing pages y tiendas online en Talagante para pymes y emprendedores. Planes desde $99.990, pago único.",
  
  metadataBase: new URL(SITIO),
  
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },

  openGraph: {
    title: "Páginas web en Talagante | EmpreWeb",
    description: "Landing pages, sitios y tiendas online. Planes desde $99.990, pago único.",
    url: SITIO,
    siteName: "EmpreWeb Studio",
    images: [{
      url: "/og.png", 
      width: 1200, 
      height: 630, 
      alt: "EmpreWeb Studio Chile",
    }],
    locale: "es_CL",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Páginas web en Talagante | EmpreWeb",
    description: "Landing pages, sitios y tiendas online. Planes desde $99.990, pago único.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${schibsted.variable} ${bricolage.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(NEGOCIO) }} />
      </body>
    </html>
  );
}
