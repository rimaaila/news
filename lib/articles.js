// The ONE place the site reads stories from.
// Today it reads data/articles.js. When you add PostgreSQL, rewrite these
// functions to run queries instead; no page or component needs to change.
import { ARTICLES, SAMPLE_BODY } from "@/data/articles";

const sorted = [...ARTICLES].sort(
  (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)
);

export async function getAllArticles() {
  return sorted;
}

export async function getArticleBySlug(slug) {
  return sorted.find((a) => a.slug === slug) ?? null;
}

export async function getArticlesByCategory(key) {
  return sorted.filter((a) => a.category === key);
}

// The story before and after this one (wraps around at the ends).
export async function getAdjacent(slug) {
  const i = sorted.findIndex((a) => a.slug === slug);
  const n = sorted.length;
  return { prev: sorted[(i - 1 + n) % n], next: sorted[(i + 1) % n] };
}

// Same-section stories first, then the newest others.
export async function getRelated(slug, count = 3) {
  const me = sorted.find((a) => a.slug === slug);
  const others = sorted.filter((a) => a.slug !== slug);
  const same = others.filter((a) => a.category === me?.category);
  const rest = others.filter((a) => a.category !== me?.category);
  return [...same, ...rest].slice(0, count);
}

export async function searchArticles(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return sorted.filter((a) => {
    const text = [a.title.dv, a.title.en, ...(a.body?.dv ?? []), ...(a.body?.en ?? [])]
      .join(" ")
      .toLowerCase();
    return text.includes(q);
  });
}

export function bodyOf(article, lang) {
  return (article.body ?? SAMPLE_BODY)[lang];
}
