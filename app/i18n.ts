export const langs = ["en", "el", "es"] as const;
export type Lang = (typeof langs)[number];
export const DEFAULT_LANG: Lang = "en";

export function isLang(value: string): value is Lang {
  return (langs as readonly string[]).includes(value);
}
