import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { HERO_PHOTO, SITE_URL, langs, urlForLang } from "./copy";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("days");

  const languageAlternates = Object.fromEntries(
    langs.map((lang) => [lang, urlForLang(lang)]),
  ) as Record<string, string>;
  languageAlternates["x-default"] = urlForLang("en");

  const image = new URL(HERO_PHOTO, SITE_URL).toString();

  return langs.map((lang) => ({
    url: urlForLang(lang),
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: lang === "en" ? 1 : 0.9,
    alternates: {
      languages: languageAlternates,
    },
    images: [image],
  }));
}
