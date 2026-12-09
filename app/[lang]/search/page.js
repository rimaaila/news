import Link from "next/link";
import { Item } from "@/components/Story";
import { searchArticles } from "@/lib/articles";
import { ui } from "@/lib/i18n";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: ui(lang).search };
}

export default async function SearchPage({ params, searchParams }) {
  const { lang } = await params;
  const sp = await searchParams;
  const q = (Array.isArray(sp.q) ? sp.q[0] : sp.q) ?? "";
  const d = ui(lang);
  const results = await searchArticles(q);

  return (
    <main className="wrap page">
      <Link className="back" href={`/${lang}`}>
        {d.back}
      </Link>
      <h1 className="sec-title cat-h">
        {d.search}: {q}
      </h1>
      {results.length ? (
        <div className="grid auto">
          {results.map((a) => (
            <Item key={a.slug} a={a} lang={lang} thumb />
          ))}
        </div>
      ) : (
        <p className="empty">{d.noResults}</p>
      )}
    </main>
  );
}
