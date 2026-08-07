import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Kōgetsu Omakase",
    default: "Kōgetsu | Seattle Omakase",
  },
  description: "An intimate eight-seat counter serving traditional Edomae omakase in Seattle. One moon. No two nights the same.",
  keywords: ["omakase", "sushi", "Seattle", "fine dining", "Japanese restaurant", "edomae sushi", "Kogetsu"],
  openGraph: {
    title: "Kōgetsu | Seattle Omakase",
    description: "An intimate eight-seat counter serving traditional Edomae omakase in Seattle. One moon. No two nights the same.",
    url: "https://kogetsu.com",
    siteName: "Kōgetsu",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kōgetsu | Seattle Omakase",
    description: "An intimate eight-seat counter serving traditional Edomae omakase in Seattle.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
