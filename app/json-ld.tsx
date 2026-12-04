import {
  EMAIL,
  HERO_PHOTO,
  PHONE_IE_LABEL,
  PHONE_LABEL,
  SITE_URL,
  copy,
  urlForLang,
  type Lang,
} from "./copy";

export function JsonLd({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const pageUrl = urlForLang(lang);
  const imageUrl = new URL(HERO_PHOTO, SITE_URL).toString();

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Pirate",
        alternateName: ["Little Pirate", "Πειρατής", "Pequeño Pirata"],
        inLanguage: ["en", "el", "es"],
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: t.metaTitle,
        description: t.metaDescription,
        inLanguage: t.htmlLang,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: imageUrl,
        },
        about: { "@id": `${pageUrl}#pet` },
        mainEntity: { "@id": `${pageUrl}#pet` },
      },
      {
        "@type": "Pet",
        "@id": `${pageUrl}#pet`,
        name: t.brand,
        alternateName: "Little Pirate",
        description: t.metaDescription,
        image: imageUrl,
        species: "Cat",
        breed: "Domestic shorthair",
        color: "Ginger",
        gender: "Male",
        url: pageUrl,
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "adoption",
            telephone: PHONE_LABEL,
            email: EMAIL,
            availableLanguage: ["en", "el", "es", "ru", "uk"],
          },
          {
            "@type": "ContactPoint",
            contactType: "adoption",
            telephone: PHONE_IE_LABEL,
            email: EMAIL,
            availableLanguage: ["en", "el", "es", "ru", "uk"],
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
