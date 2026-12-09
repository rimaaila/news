import { notFound } from "next/navigation";
import AdBanner from "@/components/AdBanner";
import Header from "@/components/Header";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { LOCALES, DIR, isLocale, ui, catKeys, catLabel } from "@/lib/i18n";
import "../globals.css";

export const dynamicParams = false; // only /dv and /en exist

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: {
      default: lang === "dv" ? "ޚަބަރު | News" : "News | ޚަބަރު",
      template: "%s | ޚަބަރު",
    },
    description: ui(lang).tag,
  };
}

export default async function LangLayout({ children, params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = ui(lang);
  const items = catKeys().map((key) => ({
    key,
    label: catLabel(key, lang),
    href: key === "home" ? `/${lang}` : `/${lang}/category/${key}`,
  }));

  return (
    <html lang={lang} dir={DIR[lang]}>
      <body>
        <AdBanner d={d} />
        <Header lang={lang} d={d} />
        <Nav items={items} menuLabel={d.menu} />
        {children}
        <Footer lang={lang} d={d} />
      </body>
    </html>
  );
}
