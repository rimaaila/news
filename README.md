# News site (Next.js)

Your static `index.html` rebuilt as a Next.js project. Dhivehi (right-to-left) and English, real page addresses for every story, and the same design with a new news-site colour scheme.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000  (opens /dv)
npm run build    # production build
```

Needs Node.js 18.18 or newer.

## Pages

| Address | What it is |
| --- | --- |
| `/dv`, `/en` | Homepage |
| `/dv/news/<slug>` | A story |
| `/dv/category/sports` | A section |
| `/dv/search?q=budget` | Search results |

## Where things are

| To change | Edit |
| --- | --- |
| Colours | the `:root` block at the top of `app/globals.css` |
| Interface wording, section names | `data/dictionary.js` |
| Stories | `data/articles.js` (for now) |
| Header, menu, footer | `components/` |

## Colour scheme

White page, near-black text, one news-red accent (`#bb1919`, the red BBC News uses), a charcoal menu bar and footer. Red on white and grey text on white both pass the WCAG AA contrast check. To try another accent, change `--accent` and `--accent-dark` only.

## Moving to PostgreSQL

Every page reads stories through `lib/articles.js` and nothing else. Rewrite the functions in that file to run database queries (keep the same names and return shapes) and the pages keep working. Story fields: `slug`, `category`, `publishedAt`, `image`, `title {dv,en}`, optional `body {dv:[...], en:[...]}`.

If story pictures come from another website, allow its address in `next.config.mjs` under `images.remotePatterns`.

## Still placeholders

- `public/logo.png` and `app/favicon.ico` are the files from your repo (the logo is a sample "Logoipsum" image).
- Top banner ad, the grey ad box, social links, archive links, contact details, and the `29°C` in the header are sample values.
- Two Dhivehi phrases were added for the new search and 404 pages (`noResults`, `notFound` in `data/dictionary.js`). Please have a Dhivehi speaker check them.
- All 18 stories and their pictures are the samples from the old page.
