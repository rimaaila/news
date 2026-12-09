import Image from "next/image";
import Link from "next/link";
import LangSwitch from "./LangSwitch";
import TodayDate from "./TodayDate";

export default function Header({ lang, d }) {
  return (
    <header className="top">
      <div className="wrap">
        <div className="meta">
          <TodayDate lang={lang} />
          {/* Sample value. Connect a weather service later, or delete this line. */}
          <span className="w">☀ 29°C</span>
        </div>
        <Link className="logo" href={`/${lang}`} aria-label="Home">
          <Image src="/logo.png" alt="" width={400} height={70} priority />
        </Link>
        <div className="tools">
          <form action={`/${lang}/search`} role="search">
            <label className="search">
              <span aria-hidden="true">⌕</span>
              <input type="search" name="q" placeholder={d.search} aria-label={d.search} />
            </label>
          </form>
          <LangSwitch lang={lang} label={d.toggle} />
        </div>
      </div>
    </header>
  );
}
