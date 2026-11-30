import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import { CoffeeStirLoader } from "@/components/CoffeeStirLoader";
import { MotionProvider } from "@/components/MotionPrimitives";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MYSA CAFÉ — Specialty Coffee",
  description:
    "Thoughtfully sourced beans, expertly roasted for a richer, kinder coffee experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-[#160B07] font-sans text-[#F8F3ED] antialiased">
        <CoffeeStirLoader />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
