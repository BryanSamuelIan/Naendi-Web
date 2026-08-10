"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/messages";

type Nav = { home: string; about: string; privacy: string };

const links = (nav: Nav) => [
  { href: "/", label: nav.home },
  { href: "/about", label: nav.about },
  { href: "/privacy", label: nav.privacy },
];

/* The icon and the logo variants are driven by `html.dark` in CSS, so
   toggling the class is all this has to do. */
function toggleTheme() {
  const next = !document.documentElement.classList.contains("dark");
  document.documentElement.classList.toggle("dark", next);
  localStorage.setItem("naendi-theme", next ? "dark" : "light");
}

export default function SiteNav({ locale, nav }: { locale: Locale; nav: Nav }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  /* Plain <a>: /locale/[lang] is a route handler that sets the cookie and
     redirects, so this has to be a real navigation, not a client-side one. */
  const langToggle = (style?: React.CSSProperties) => (
    <div className="lang-toggle" style={style} role="group" aria-label="Language selector">
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a
        href="/locale/en"
        className={locale === "en" ? "active" : ""}
        aria-label="Switch to English"
      >
        EN
      </a>
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a
        href="/locale/id"
        className={locale === "id" ? "active" : ""}
        aria-label="Ganti ke Bahasa Indonesia"
      >
        ID
      </a>
    </div>
  );

  return (
    <>
      <nav className="navbar" id="navbar" role="navigation" aria-label="Main navigation">
        <div className="container">
          <div className="navbar-inner">
            <Link href="/" className="navbar-logo" aria-label="Naendi Home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/logo/logo-text-dark.png" alt="Naendi" id="navbar-logo-img" />
            </Link>

            <ul className="navbar-nav" role="list">
              {links(nav).map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={pathname === href ? "active" : ""}
                    aria-current={pathname === href ? "page" : "false"}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="navbar-controls">
              {langToggle()}

              <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle dark mode">
                <span className="theme-icon" aria-hidden="true" />
              </button>

              <button
                className="hamburger"
                onClick={() => setMenuOpen(true)}
                aria-label="Open mobile menu"
                aria-expanded={menuOpen}
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div
        className={`mobile-nav${menuOpen ? " open" : ""}`}
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <button
          className="mobile-nav-close"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        >
          ✕
        </button>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/logo/logo-square-light.png"
          alt="Naendi"
          style={{ height: 48, marginBottom: 16, opacity: 0.85 }}
        />

        {links(nav).map(({ href, label }) => (
          <Link key={href} href={href} onClick={() => setMenuOpen(false)}>
            {label}
          </Link>
        ))}

        {langToggle({ marginTop: 16 })}

        <button
          className="theme-toggle"
          onClick={toggleTheme}
          style={{ marginTop: 12 }}
          aria-label="Toggle dark mode"
        >
          <span className="theme-icon" aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
