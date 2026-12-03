import { notFound } from "next/navigation";
import { isLang } from "../copy";
import { PirateSite } from "../pirate-site";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return <PirateSite lang={lang} />;
}
