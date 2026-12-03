import type { Metadata } from "next";
import { Barlow_Condensed, Yanone_Kaffeesatz } from "next/font/google";
import "./globals.css";
import { HERO_PHOTO } from "./copy";

const brand = Yanone_Kaffeesatz({
  subsets: ["latin", "greek"],
  weight: ["600", "700"],
  variable: "--font-brand",
  display: "swap",
});

const sans = Barlow_Condensed({
  subsets: ["latin", "greek"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});


export const metadata: Metadata = {
  title: "Πειρατής — κοκκινόξανθο γατάκι ψάχνει σπίτι",
  description:
    "Ο Πειρατής, κοκκινόξανθο γατάκι 7 μηνών στη Νέα Καλλικράτεια. Το ένα μάτι δεν βλέπει. Εμβολιασμένος, με βιβλιάριο. Ψάχνει σπίτι.",
  openGraph: {
    title: "Πειρατής — κοκκινόξανθο γατάκι ψάχνει σπίτι",
    description:
      "Τον βρήκαμε με την κόρη μου κάτω από αυτοκίνητο στη ζέστη. Δεν ήταν έτοιμος να φύγει. Νέα Καλλικράτεια, Χαλκιδική.",
    images: [{ url: HERO_PHOTO, width: 1440, height: 1920, alt: "Πειρατής" }],
    locale: "el_GR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="el"
      className={`${brand.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
