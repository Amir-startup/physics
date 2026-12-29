import type { Metadata, Viewport } from "next";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/400-italic.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/500-italic.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/600-italic.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { PwaRegister } from "@/components/PwaRegister";

export const viewport: Viewport = {
  themeColor: "#121413",
};

export const metadata: Metadata = {
  title: "Physica — Зачем нужна физика, великие учёные и все формулы 8 класса",
  description:
    "Интерактивный сайт о природе физики: зачем она нужна, кто открыл главные законы Вселенной, и полный справочник формул по физике за весь 8 класс с калькулятором и таблицей констант.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Physica",
  },
  icons: {
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-white text-[#141514] antialiased selection:bg-[#E2F63B] selection:text-[#111211]">
        {children}
        <PwaRegister />
      </body>
    </html>
  );
}
