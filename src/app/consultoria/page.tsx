import { CmsText, withCms } from "@/components/studio/SiteContent";
import type { Metadata } from "next"

const BASE_URL = "https://www.cervantesbienesraices.com"

export const metadata: Metadata = {
  title: "Consultoría Inmobiliaria Estratégica | Cervantes Bienes Raíces",
  description:
    "Consultoría para inversionistas y desarrolladores: análisis de mercado, evaluación de terrenos y estructuración de proyectos inmobiliarios en México.",
  alternates: {
    canonical: `${BASE_URL}/consultoria`,
    languages: {
      "es-MX": `${BASE_URL}/consultoria`,
      "en-US": `${BASE_URL}/en`,
    },
  },
  openGraph: {
    title: "Consultoría Inmobiliaria Estratégica",
    description:
      "Estrategias inmobiliarias a la medida: estudios de viabilidad, evaluación de proyectos y optimización de portafolios.",
    url: `${BASE_URL}/consultoria`,
    images: [{ url: "/images/assets/ogg.png" }],
    locale: "es_MX",
  },
}

  function Consultoria() {
  return (
    <main className="container mx-auto py-16 px-4">
      <CmsText as="h1" field="app.consultoria.page.h1.1" kind="seo" className="text-4xl font-bold mb-8">Consultoría</CmsText>

      <CmsText as="p" field="app.consultoria.page.p.1" kind="text" className="mb-6">
        Además de nuestros servicios inmobiliarios, en <strong>LC Inmobiliaria</strong>
        ofrecemos <strong>consultoría estratégica</strong> para inversionistas y desarrolladores.
      </CmsText>

      <CmsText as="h2" field="app.consultoria.page.h2.1" kind="seo" className="text-2xl font-semibold mb-4">Áreas de consultoría</CmsText>
      <ul className="list-disc list-inside space-y-3">
        <CmsText as="li" field="app.consultoria.page.li.1" kind="text">
          📌 <strong>Análisis de mercado inmobiliario</strong> – 
          Estudios de viabilidad, tendencias y proyecciones de inversión.
        </CmsText>
        <CmsText as="li" field="app.consultoria.page.li.2" kind="text">
          🏗 <strong>Evaluación de terrenos y proyectos</strong> – 
          Identificación de riesgos y oportunidades para desarrollos inmobiliarios.
        </CmsText>
        <CmsText as="li" field="app.consultoria.page.li.3" kind="text">
          📑 <strong>Estructuración de proyectos</strong> – 
          Estrategias de compra, venta y desarrollo con enfoque de rentabilidad.
        </CmsText>
        <CmsText as="li" field="app.consultoria.page.li.4" kind="text">
          📊 <strong>Optimización de portafolios de inversión</strong> – 
          Asesoría en diversificación y maximización del valor de activos inmobiliarios.
        </CmsText>
      </ul>

      <CmsText as="p" field="app.consultoria.page.p.2" kind="text" className="mt-6">
        Nuestro compromiso es ofrecer a los inversionistas
        <strong> información precisa y estrategias claras</strong>
        que permitan tomar decisiones seguras y rentables en el mercado inmobiliario.
      </CmsText>
    </main>
  );
}

export default withCms(Consultoria);
