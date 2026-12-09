"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// items: [{ key, label, href }]. Sticky section bar; collapses to a menu on phones.
export default function Nav({ items, menuLabel }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onClick = (e) => !e.target.closest("nav") && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <nav aria-label="Sections">
      <div className="wrap">
        <button
          className="burger"
          type="button"
          aria-expanded={open}
          aria-controls="nav-list"
          onClick={() => setOpen((o) => !o)}
        >
          <span>{menuLabel}</span>
          <i aria-hidden="true">☰</i>
        </button>
        <ul id="nav-list" className={open ? "open" : ""}>
          {items.map((it) => (
            <li key={it.key}>
              <Link
                href={it.href}
                className={pathname === it.href ? "on" : ""}
                aria-current={pathname === it.href ? "page" : undefined}
              >
                {it.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
