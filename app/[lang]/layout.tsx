import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Barlow_Condensed, Yanone_Kaffeesatz } from "next/font/google";
import "../globals.css";
import {
  DEFAULT_LANG,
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

  const pageUrl = urlForLang(lang);
  const languageAlternates: Record<string, string> = Object.fromEntries(
    langs.map((code) => [code, urlForLang(code)]),
  );
  languageAlternates["x-default"] = urlForLang(DEFAULT_LANG);

  return {
    metadataBase: new URL(SITE_URL),
    title: t.metaTitle,
    description: t.metaDescription,
    applicationName: "Pirate",
    keywords: [...t.metaKeywords],
    authors: [{ name: "nataliaki", url: "https://nataliaki.eu" }],
    creator: "nataliaki",
    publisher: "nataliaki",
    category: "pets",
    alternates: {
      canonical: pageUrl,
      languages: languageAlternates,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url: pageUrl,
      images: [
        {
          url: HERO_PHOTO,
          width: 1280,
          height: 720,
          alt: t.brand,
        },
      ],
      locale: ogLocale[lang],
      alternateLocale: langs
        .filter((code) => code !== lang)
        .map((code) => ogLocale[code]),
      type: "website",
      siteName: "Pirate",
    },
    twitter: {
      card: "summary_large_image",
      title: t.metaTitle,
      description: t.metaDescription,
      images: [HERO_PHOTO],
    },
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
