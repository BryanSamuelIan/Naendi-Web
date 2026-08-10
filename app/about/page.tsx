/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { getLocale } from "@/lib/locale";
import AboutEn from "./content-en";
import AboutId from "./content-id";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return locale === "id"
    ? {
        title: "Tentang Kami — Naendi",
        description:
          "Pelajari tentang Naendi, aplikasi all-in-one untuk menemukan tempat di Surabaya.",
      }
    : {
        title: "About Us — Naendi",
        description:
          "Learn about Naendi, the all-in-one place discovery app for Surabaya.",
      };
}

export default async function AboutPage() {
  const locale = await getLocale();
  const isId = locale === "id";

  return (
    <>
      <header className="page-header" aria-labelledby="about-page-title">
        <img
          src="/images/curvedline/deco1.png"
          alt=""
          className="page-header-deco page-header-deco-1"
          aria-hidden="true"
        />
        <img
          src="/images/curvedline/deco2.png"
          alt=""
          className="page-header-deco page-header-deco-2"
          aria-hidden="true"
        />

        <div className="page-header-inner">
          <div className="page-header-label">{isId ? "Tentang Kami" : "About Us"}</div>
          {isId ? (
            <>
              <h1 id="about-page-title">
                Temukan Tempat yang Tepat,
                <br />
                <span className="accent">Buat Keputusan yang Lebih Baik</span>
              </h1>
              <p>
                Aplikasi all-in-one untuk menemukan dan memilih tempat terbaik di Surabaya.
              </p>
            </>
          ) : (
            <>
              <h1 id="about-page-title">
                Discover Better Places,
                <br />
                <span className="accent">Make Better Decisions</span>
              </h1>
              <p>
                The all-in-one app to discover and choose the right places in Surabaya.
              </p>
            </>
          )}
        </div>
      </header>

      <section className="about-section" aria-label="About Naendi">
        <div className="container">
          <div className="about-grid">
            <aside className="about-sticky" aria-hidden="true">
              <img
                src="/images/mascot/mascot-b.png"
                alt="Naendi mascot"
                className="about-mascot"
              />

              <div className="about-app-badge">
                <img
                  src="/images/logo/logo-square-light.png"
                  alt="Naendi"
                  style={{ height: 40, margin: "0 auto 10px" }}
                  className="logo-light"
                />
                <img
                  src="/images/logo/logo-square-dark.png"
                  alt="Naendi"
                  style={{ height: 40, margin: "0 auto 10px" }}
                  className="logo-dark"
                />
                <div className="app-name">Naendi</div>
                <div className="app-sub">
                  {isId ? "Aplikasi Penemuan Tempat" : "Place Discovery App"}
                </div>
              </div>
            </aside>

            <div className="about-content">{isId ? <AboutId /> : <AboutEn />}</div>
          </div>
        </div>
      </section>
    </>
  );
}
