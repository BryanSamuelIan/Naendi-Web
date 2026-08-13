import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import Link from "next/link";
import "./app.css";
import { getMessages } from "@/lib/locale";
import SiteNav from "@/components/site-nav";
import ScrollEffects from "@/components/scroll-effects";

export const metadata: Metadata = {
  title: "Naendi — Your All-in-One Place Discovery App",
  description:
    "Naendi — Your all-in-one place discovery and decision-making app for Surabaya.",
};

export const viewport: Viewport = {
  themeColor: "#032C1C",
};

/* Runs before paint so a dark-mode user never sees a light flash. */
const themeInit = `(function () {
  var s = localStorage.getItem('naendi-theme');
  var p = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (s === 'dark' || (!s && p)) {
    document.documentElement.classList.add('dark');
  }
}());`;

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { locale, t } = await getMessages();

  return (
    <html lang={locale}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>

      <body>
        <SiteNav locale={locale} nav={t.nav} />

        <main id="main-content">{children}</main>

        <footer className="footer" role="contentinfo">
          {/* Curved line decoration */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/curvedline/deco9.png"
            alt=""
            className="footer-deco"
            aria-hidden="true"
          />

          <div className="container">
            <div className="footer-inner">
              <div className="footer-brand">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/logo/logo-text-dark.png"
                  alt="Naendi"
                  className="footer-logo"
                />
                <p>{t.footer.tagline}</p>
              </div>

              <div className="footer-col">
                <h4>{t.footer.pages_title}</h4>
                <ul>
                  <li>
                    <Link href="/">{t.nav.home}</Link>
                  </li>
                  <li>
                    <Link href="/about">{t.nav.about}</Link>
                  </li>
                  <li>
                    <Link href="/privacy">{t.nav.privacy}</Link>
                  </li>
                </ul>
              </div>

              <div className="footer-col">
                <h4>{t.footer.contact_title}</h4>
                <ul>
                  <li>
                    <a href={`mailto:${t.footer.contact_email}`}>
                      {t.footer.contact_email}
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="footer-bottom">
              <p className="footer-copy">{t.footer.copyright}</p>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo/logo-square-dark.png"
                alt="Naendi"
                className="footer-sq-logo"
              />
            </div>
          </div>
        </footer>

        <ScrollEffects />
        <Analytics />
      </body>
    </html>
  );
}