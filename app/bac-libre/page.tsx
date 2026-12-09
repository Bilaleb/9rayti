import type { Metadata } from "next";
import BacLibreClient from "./BacLibreClient";

export const metadata: Metadata = {
  title: "Bac Libre 2027 — باك حر : programme, matières et leçons gratuites | 9rayti",
  description:
    "Guide complet du Bac Libre scientifique (PC, SVT, Sciences Maths) : examen régional 2ème Bac + Histoire-Géographie 1ère Bac, examen national, leçons et aperçu gratuit.",
  keywords: [
    "Bac Libre",
    "باك حر",
    "Bac Libre 2027",
    "باك حر علمي",
    "Examen Régional",
    "Examen National",
    "PC",
    "SVT",
    "Sciences Maths",
    "9rayti",
  ],
  alternates: { canonical: "/bac-libre" },
  openGraph: {
    title: "Bac Libre — باك حر : programme et leçons gratuites",
    description:
      "Programme du Bac Libre scientifique : régional (Français, Islamique, Arabe 2ème Bac + Histoire-Géographie 1ère Bac) et national.",
    type: "website",
    locale: "fr_MA",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Bac Libre — باك حر",
  description:
    "Programme et leçons gratuites pour le Bac Libre scientifique au Maroc.",
  inLanguage: ["fr", "ar"],
  about: ["Bac Libre", "باك حر", "Examen Régional", "Examen National"],
};

export default function BacLibrePage() {
  return (
    <>
      <BacLibreClient />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
