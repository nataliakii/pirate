import { notFound } from "next/navigation";
import { isLang } from "../copy";
import { JsonLd } from "../json-ld";
import { PirateSite } from "../pirate-site";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <>
      <JsonLd lang={lang} />
      <PirateSite lang={lang} />
    </>
  );
}
