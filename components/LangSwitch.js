"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Link to the same page in the other language (/dv/... <-> /en/...).
export default function LangSwitch({ lang, label }) {
  const pathname = usePathname() || `/${lang}`;
  const other = lang === "dv" ? "en" : "dv";
  const href = pathname.replace(/^\/(dv|en)(?=\/|$)/, `/${other}`);
  return (
    <Link className="lang" href={href} lang={other} hrefLang={other}>
      {label}
    </Link>
  );
}
