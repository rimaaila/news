import Link from "next/link";
import { UI } from "@/data/dictionary";

export default function NotFound() {
  return (
    <main className="wrap page" style={{ textAlign: "center" }}>
      <h1 className="sec-title cat-h">404</h1>
      <p className="empty">
        {UI.en.notFound} · {UI.dv.notFound}
      </p>
      <p>
        <Link className="back" href="/en">English</Link>{" "}
        <Link className="back" href="/dv">ދިވެހި</Link>
      </p>
    </main>
  );
}
