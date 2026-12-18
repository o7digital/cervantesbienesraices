import { withCms } from "@/components/studio/SiteContent";
import type { Metadata } from "next"
import Wrapper from "@/layouts/Wrapper"
import HeaderFive from "@/layouts/headers/HeaderFive"
import FooterThreeIt from "@/layouts/footers/FooterThreeIt"
import AvisoPrivacidadContentIt from "@/components/inner-pages/AvisoPrivacidadContentIt"

const BASE_URL = "https://www.cervantesbienesraices.com"

export const metadata: Metadata = {
  title: "Informativa sulla Privacy | Cervantes Immobiliare",
  description:
    "Scopri come proteggiamo i tuoi dati personali presso Cervantes Immobiliare. Informazioni sull'uso, i diritti e i mezzi di contatto.",
  alternates: {
    canonical: `${BASE_URL}/it/politica-privacy`,
    languages: {
      "it-IT": `${BASE_URL}/it/politica-privacy`,
      "es-MX": `${BASE_URL}/aviso-privacidad`,
      "en-US": `${BASE_URL}/en/privacy-policy`,
      "fr-FR": `${BASE_URL}/fr/politique-confidentialite`,
      "de-DE": `${BASE_URL}/de/datenschutz`,
    },
  },
  openGraph: {
    title: "Informativa sulla Privacy | Cervantes Immobiliare",
    description:
      "Trasparenza nella gestione dei dati personali e diritti di accesso.",
    url: `${BASE_URL}/it/politica-privacy`,
    images: [{ url: "/images/assets/ogg.png" }],
    locale: "it_IT",
  },
}

  function PoliticaPrivacy() {
  return (
    <Wrapper>
      <HeaderFive />
      <AvisoPrivacidadContentIt />
      <FooterThreeIt />
    </Wrapper>
  )
}

export default withCms(PoliticaPrivacy);
