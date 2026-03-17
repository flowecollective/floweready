import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "FLOWEREADY - Salon Training Management",
    template: "%s | FLOWEREADY",
  },
  description:
    "The training management platform built by a salon, for salons. Structure your assistant programs, track skill progression, and build your team with confidence.",
  openGraph: {
    title: "FLOWEREADY - Salon Training Management",
    description:
      "Structure your assistant programs, track skill progression, and build your team with confidence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} font-body antialiased`}
      >
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
