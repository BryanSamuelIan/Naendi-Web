/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { getMessages } from "@/lib/locale";

export const metadata: Metadata = {
  title: "Naendi — Your All-in-One Place Discovery App",
  description:
    "Discover and choose the right places in Surabaya with Naendi — the all-in-one place discovery app.",
};

export default async function HomePage() {
  const { t } = await getMessages();

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero" id="hero" aria-labelledby="hero-title">
        <img
          src="/images/curvedline/deco1.png"
          alt=""
          className="hero-deco hero-deco-1"
          aria-hidden="true"
        />
        <img
          src="/images/curvedline/deco5.png"
          alt=""
          className="hero-deco hero-deco-2"
          aria-hidden="true"
        />

        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-dot" aria-hidden="true"></span>
              {t.hero.badge}
            </div>

            <h1 className="hero-title" id="hero-title">
              {t.hero.title_1} <span className="accent">{t.hero.title_accent}</span>
            </h1>

            <p className="hero-subtitle">{t.hero.subtitle}</p>

            <div className="hero-actions">
              <Link href="/about" className="btn btn-primary" id="hero-cta-about">
                {t.hero.cta_primary}
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link href="/privacy" className="btn btn-secondary" id="hero-cta-privacy">
                {t.hero.cta_secondary}
              </Link>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="/images/mascot/mascot-a.png"
              alt="Naendi mascot — a friendly character representing the app"
              className="hero-mascot"
              id="hero-mascot"
            />
          </div>
        </div>
      </section>

      {/* ── TRAILER ── */}
      <section className="section trailer-section" id="trailer" aria-labelledby="trailer-title">
        <div className="container">
          <div className="animate-on-scroll">
            <span className="section-label">{t.trailer.label}</span>
            <h2 className="section-title" id="trailer-title">
              {t.trailer.title}{" "}
              <span style={{ color: "var(--lime)" }}>{t.trailer.title_accent}</span>
            </h2>
            <p className="section-desc">{t.trailer.desc}</p>
          </div>

          <div className="trailer-frame animate-on-scroll">
            <iframe
              src="https://www.youtube-nocookie.com/embed/DC_aPBOfgrA"
              title={t.trailer.video_title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section
        className="section features-section"
        id="features"
        aria-labelledby="features-title"
      >
        <div className="section-deco" aria-hidden="true">
          <img src="/images/curvedline/deco3.png" alt="" className="section-deco-img" />
        </div>

        <div className="container">
          <div className="animate-on-scroll">
            <span className="section-label">{t.features.label}</span>
            <h2 className="section-title" id="features-title">
              {t.features.title}
              <br />
              <span style={{ color: "var(--lime)" }}>{t.features.title_accent}</span>
            </h2>
            <p className="section-desc">{t.features.desc}</p>
          </div>

          <div className="features-grid stagger-children">
            {t.features.cards.map((card) => (
              <article className="feature-card animate-on-scroll" key={card.title}>
                <div className="feature-icon" aria-hidden="true">
                  {card.icon}
                </div>
                <h3 className="feature-title">{card.title}</h3>
                <p className="feature-desc">{card.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA / DOWNLOAD ── */}
      <section className="cta-section" id="download" aria-labelledby="cta-title">
        <img
          src="/images/curvedline/deco4.png"
          alt=""
          className="cta-deco cta-deco-1"
          aria-hidden="true"
        />
        <img
          src="/images/curvedline/deco8.png"
          alt=""
          className="cta-deco cta-deco-2"
          aria-hidden="true"
        />

        <div className="cta-inner-wrap">
          <div className="animate-on-scroll">
            <span className="section-label" style={{ color: "var(--lime)" }}>
              {t.cta.label}
            </span>
            <h2 className="cta-title" id="cta-title">
              {t.cta.title}
              <br />
              <span className="cta-accent">{t.cta.title_accent}</span>
            </h2>
            <p className="cta-desc">{t.cta.desc}</p>

            <div>
              <a
                href="#"
                className="btn btn-primary btn-lg"
                id="app-store-btn"
                aria-label={t.cta.btn}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                {t.cta.btn}
              </a>
              <p className="cta-tagline">{t.cta.tagline}</p>
            </div>
          </div>

          <div className="cta-mascot-wrap animate-on-scroll">
            <img
              src="/images/mascot/mascot-b.png"
              alt="Naendi mascot"
              className="cta-mascot"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>
    </>
  );
}
