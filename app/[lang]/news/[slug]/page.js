import Link from "next/link";
import { notFound } from "next/navigation";
import Thumb from "@/components/Thumb";
import { Item } from "@/components/Story";
import {
  getAllArticles,
  getArticleBySlug,
  getAdjacent,
  getRelated,
  bodyOf,
} from "@/lib/articles";
import { LOCALES, ui, catLabel, formatDate } from "@/lib/i18n";

export async function generateStaticParams() {
  const list = await getAllArticles();
  return LOCALES.flatMap((lang) => list.map((a) => ({ lang, slug: a.slug })));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const a = await getArticleBySlug(slug);
  if (!a) return {};
  return { title: a.title[lang], description: bodyOf(a, lang)[0] };
}

export default async function ArticlePage({ params }) {
  const { lang, slug } = await params;
  const a = await getArticleBySlug(slug);
  if (!a) notFound();
  const d = ui(lang);
  const [{ prev, next }, related] = await Promise.all([getAdjacent(slug), getRelated(slug)]);

  return (
    <main className="wrap page">
      <article className="art">
        <Link className="back" href={`/${lang}`}>
          {d.back}
        </Link>
        <br />
        <Link className="tag" href={`/${lang}/category/${a.category}`}>
          {catLabel(a.category, lang)}
        </Link>
        <h1>{a.title[lang]}</h1>
        <div className="meta2">{formatDate(a.publishedAt, lang)}</div>
        <Thumb src={a.image} className="artimg" sizes="(max-width: 780px) 100vw, 740px" priority />
        <div className="prose">
          {bodyOf(a, lang).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="pn">
          <Link href={`/${lang}/news/${prev.slug}`}>{d.prev}</Link>
          <Link href={`/${lang}/news/${next.slug}`}>{d.next}</Link>
        </div>
      </article>

      <h2 className="sec-title">{d.related}</h2>
      <div className="grid auto">
        {related.map((r) => (
          <Item key={r.slug} a={r} lang={lang} thumb />
        ))}
      </div>
    </main>
  );
}
