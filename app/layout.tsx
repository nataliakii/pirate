import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { HERO_PHOTO } from "./copy";

const display = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Пират — рыжий котёнок ищет дом",
  description:
    "Пират, рыжий котёнок 7 месяцев из Неа Калликратии. Один глаз не видит. Привит, есть ветпаспорт. Ищет дом.",
  openGraph: {
    title: "Пират — рыжий котёнок ищет дом",
    description:
      "Ему не нужны два глаза, чтобы любить всем сердцем. Неа Калликратия, Халкидики.",
    images: [{ url: HERO_PHOTO, width: 1440, height: 1920, alt: "Пират" }],
    locale: "ru_RU",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
