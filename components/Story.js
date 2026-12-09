import Link from "next/link";
import Thumb from "./Thumb";
import { catLabel, formatDate } from "@/lib/i18n";

const href = (lang, a) => `/${lang}/news/${a.slug}`;

// Big card used in the top carousel.
export function Card({ a, lang, priority }) {
  return (
    <Link className="card" href={href(lang, a)}>
      <span className="pill">{catLabel(a.category, lang)}</span>
      <Thumb src={a.image} className="card-img" sizes="300px" priority={priority} />
      <div className="body">
        <h3>{a.title[lang]}</h3>
        <div className="date">{formatDate(a.publishedAt, lang)}</div>
      </div>
    </Link>
  );
}

// Standard list entry, optionally with a picture.
export function Item({ a, lang, thumb = false }) {
  return (
    <Link className="item" href={href(lang, a)}>
      {thumb && <Thumb src={a.image} className="thumb" />}
      <span className="tag">{catLabel(a.category, lang)}</span>
      <h3>{a.title[lang]}</h3>
      <div className="date">{formatDate(a.publishedAt, lang)}</div>
    </Link>
  );
}

// The large centre story on the homepage.
export function Feature({ a, lang }) {
  return (
    <Link href={href(lang, a)}>
      <Thumb src={a.image} className="feature-img" sizes="(max-width: 860px) 100vw, 45vw" priority />
      <div className="date feature-date">{formatDate(a.publishedAt, lang)}</div>
      <h2>{a.title[lang]}</h2>
    </Link>
  );
}
