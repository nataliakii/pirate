import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Barlow_Condensed, Yanone_Kaffeesatz } from "next/font/google";
import "../globals.css";
import {
  HERO_PHOTO,
  SITE_URL,
  copy,
  isLang,
  langs,
  ogLocale,
  urlForLang,
  type Lang,
} from "../copy";

const brand = Yanone_Kaffeesatz({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-brand",
  display: "swap",
});

const sans = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang: raw } = await params;
  if (!isLang(raw)) return {};

  const lang = raw as Lang;
  const t = copy[lang];

  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: urlForLang(lang),
      languages: Object.fromEntries(
        langs.map((code) => [code, urlForLang(code)]),
      ),
    },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url: urlForLang(lang),
      images: [{ url: HERO_PHOTO, width: 1440, height: 1920, alt: t.brand }],
      locale: ogLocale[lang],
      type: "website",
      siteName: "Pirate",
    },
    metadataBase: new URL(SITE_URL),
  };
}

export default async function LangLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <html
      lang={copy[lang].htmlLang}
      className={`${brand.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
