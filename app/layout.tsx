import "./globals.css";
import React from "react";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "HK SYNDIC – Syndic professionnel à Casablanca",
    template: "%s | HK SYNDIC",
  },
  description:
    "HK SYNDIC, syndic professionnel agréé à Casablanca. Gestion administrative, financière et technique de copropriétés. Transparence, réactivité et expertise reconnue. Devis gratuit.",
  metadataBase: new URL("https://hksyndic.ma"),
  keywords: [
    "syndic Casablanca",
    "syndic professionnel Maroc",
    "gestion copropriété Casablanca",
    "syndic immeuble Casablanca",
    "gestion immobilière Maroc",
    "syndic agréé Casablanca",
    "HK SYNDIC",
  ],
  authors: [{ name: "HK SYNDIC" }],
  creator: "HK SYNDIC",
  category: "Immobilier",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: "https://hksyndic.ma",
    siteName: "HK SYNDIC",
    title: "HK SYNDIC – Syndic professionnel à Casablanca",
    description:
      "Gestion rigoureuse et transparente de votre copropriété à Casablanca. Expertise financière et juridique. Contactez-nous pour un devis gratuit.",
    images: [{ url: "/logoHK.png", width: 400, height: 200, alt: "HK SYNDIC – Syndic professionnel Casablanca" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "HK SYNDIC – Syndic professionnel à Casablanca",
    description: "Gestion rigoureuse et transparente de votre copropriété à Casablanca.",
    images: ["/logoHK.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`h-full antialiased ${poppins.variable}`}>
      <body className="min-h-full flex flex-col text-slate-800 bg-white font-[family-name:var(--font-poppins)]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
