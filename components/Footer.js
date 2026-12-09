import Image from "next/image";
import Link from "next/link";
import { catKeys, catLabel } from "@/lib/i18n";

export default function Footer({ lang, d }) {
  return (
    <footer>
      <div className="wrap">
        <div className="fgrid">
          <div>
            <span className="flogo">
              <Image src="/logo.png" alt="" width={400} height={70} />
            </span>
            <p>{d.tag}</p>
            {/* Replace each "#" with your real page address. */}
            <div className="social" aria-label="Social">
              <a href="#" aria-label="X">X</a>
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="Instagram">IG</a>
              <a href="#" aria-label="WhatsApp">WA</a>
              <a href="#" aria-label="Telegram">TG</a>
            </div>
          </div>
          <div>
            <h4>{d.sections}</h4>
            <ul>
              {catKeys().map((k) => (
                <li key={k}>
                  <Link href={k === "home" ? `/${lang}` : `/${lang}/category/${k}`}>
                    {catLabel(k, lang)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{d.archive}</h4>
            <ul>
              <li><a href="#">2026</a></li>
              <li><a href="#">2025</a></li>
              <li><a href="#">2024</a></li>
            </ul>
          </div>
          <div>
            <h4>{d.contact}</h4>
            <ul dir="ltr" style={{ textAlign: "start" }}>
              <li>news@example.com</li>
              <li>+960 000 0000</li>
            </ul>
          </div>
        </div>
        <p className="copy">{d.copy}</p>
      </div>
    </footer>
  );
}
