import Link from "next/link";
import Rail from "@/components/Rail";
import { Card, Item, Feature } from "@/components/Story";
import { getAllArticles } from "@/lib/articles";
import { ui, DIR } from "@/lib/i18n";

export default async function Home({ params }) {
  const { lang } = await params;
  const d = ui(lang);
  const list = await getAllArticles();
  const [hero, colA, feature, colC, more] = [
    list.slice(0, 4),
    list.slice(4, 6),
    list[6],
    list.slice(7, 9),
    list.slice(9, 12),
  ];

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>
            <span>{d.latest1}</span> <b>{d.latest2}</b>
          </h1>
          <Rail dir={DIR[lang]} prevLabel={d.prev} nextLabel={d.next}>
            {hero.map((a, i) => (
              <Card key={a.slug} a={a} lang={lang} priority={i < 3} />
            ))}
          </Rail>
          <Link className="more" href="#all">
            {d.more}
          </Link>
        </div>
      </section>

      <main id="all">
        <div className="wrap">
          <div className="grid">
            <div className="col">
              {colA.map((a) => (
                <Item key={a.slug} a={a} lang={lang} />
              ))}
              <div className="ad ad-box">{d.ad}</div>
            </div>
            <div className="col feature">{feature && <Feature a={feature} lang={lang} />}</div>
            <div className="col">
              {colC.map((a) => (
                <Item key={a.slug} a={a} lang={lang} thumb />
              ))}
            </div>
          </div>

          <h2 className="sec-title">{d.more_sec}</h2>
          <div className="grid auto">
            {more.map((a) => (
              <Item key={a.slug} a={a} lang={lang} thumb />
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
