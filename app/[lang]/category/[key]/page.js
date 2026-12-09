import Link from "next/link";
import { notFound } from "next/navigation";
import { Item } from "@/components/Story";
import { getArticlesByCategory } from "@/lib/articles";
import { LOCALES, ui, catKeys, catLabel } from "@/lib/i18n";

const sections = () => catKeys().filter((k) => k !== "home");

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => sections().map((key) => ({ lang, key })));
}

export async function generateMetadata({ params }) {
  const { lang, key } = await params;
  return { title: catLabel(key, lang) };
}

export default async function CategoryPage({ params }) {
  const { lang, key } = await params;
  if (!sections().includes(key)) notFound();
  const d = ui(lang);
  const list = await getArticlesByCategory(key);

  return (
    <main className="wrap page">
      <Link className="back" href={`/${lang}`}>
        {d.back}
      </Link>
      <h1 className="sec-title cat-h">{catLabel(key, lang)}</h1>
      {list.length ? (
        <div className="grid auto">
          {list.map((a) => (
            <Item key={a.slug} a={a} lang={lang} thumb />
          ))}
        </div>
      ) : (
        <p className="empty">{d.noResults}</p>
      )}
    </main>
  );
}
