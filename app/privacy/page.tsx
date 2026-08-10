/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { getLocale } from "@/lib/locale";
import PrivacyEn from "./content-en";
import PrivacyId from "./content-id";

const toc = {
  en: [
    "1. Information We Collect",
    "2. How We Use Information",
    "3. Location Reporting",
    "4. iCloud & Local Storage",
    "5. Apple Maps",
    "6. Info We Don't Collect",
    "7. Data Sharing",
    "8. Data Security",
    "9. Data Retention",
    "10. Children's Privacy",
    "11. Your Privacy Choices",
    "12. Policy Changes",
    "13. Contact Us",
  ],
  id: [
    "1. Informasi yang Kami Kumpulkan",
    "2. Penggunaan Informasi",
    "3. Pelaporan Tempat",
    "4. iCloud & Penyimpanan Lokal",
    "5. Apple Maps",
    "6. Informasi yang Tidak Kami Kumpulkan",
    "7. Pembagian Data",
    "8. Keamanan Data",
    "9. Penyimpanan Data",
    "10. Privasi Anak",
    "11. Pilihan Privasi",
    "12. Perubahan Kebijakan",
    "13. Hubungi Kami",
  ],
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return locale === "id"
    ? {
        title: "Kebijakan Privasi — Naendi",
        description:
          "Baca kebijakan privasi Naendi untuk memahami cara kami mengumpulkan dan melindungi informasi Anda.",
      }
    : {
        title: "Privacy Policy — Naendi",
        description:
          "Read Naendi's privacy policy to understand how we collect, use, and protect your information.",
      };
}

export default async function PrivacyPage() {
  const locale = await getLocale();
  const isId = locale === "id";

  return (
    <>
      <header className="page-header" aria-labelledby="privacy-page-title">
        <img
          src="/images/curvedline/deco1.png"
          alt=""
          className="page-header-deco page-header-deco-1"
          aria-hidden="true"
        />
        <img
          src="/images/curvedline/deco10.png"
          alt=""
          className="page-header-deco page-header-deco-2"
          aria-hidden="true"
        />

        <div className="page-header-inner">
          <div className="page-header-label">
            {isId ? "Kebijakan Privasi" : "Privacy Policy"}
          </div>
          {isId ? (
            <>
              <h1 id="privacy-page-title">
                Kebijakan Privasi
                <br />
                <span className="accent">Naendi</span>
              </h1>
              <p>Cara kami mengumpulkan, menggunakan, dan melindungi informasi Anda.</p>
            </>
          ) : (
            <>
              <h1 id="privacy-page-title">
                Naendi
                <br />
                <span className="accent">Privacy Policy</span>
              </h1>
              <p>How we collect, use, and protect your information.</p>
            </>
          )}
        </div>
      </header>

      <section className="privacy-section-wrap" aria-label="Privacy Policy Content">
        <div className="container">
          <div className="privacy-layout">
            <aside className="privacy-toc" aria-label="Table of contents">
              <h4>{isId ? "Daftar Isi" : "Contents"}</h4>
              <ul>
                {toc[locale].map((label, i) => (
                  <li key={i}>
                    <a href={`#section-${i + 1}`}>{label}</a>
                  </li>
                ))}
              </ul>
            </aside>

            <div className="privacy-content">{isId ? <PrivacyId /> : <PrivacyEn />}</div>
          </div>
        </div>
      </section>
    </>
  );
}
