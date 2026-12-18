import { CmsText, withCms } from "@/components/studio/SiteContent";
import type { Metadata } from "next"

const BASE_URL = "https://www.cervantesbienesraices.com"

export const metadata: Metadata = {
  title: "Quiénes Somos | Cervantes Bienes Raíces",
  description:
    "Conoce al equipo de Cervantes Bienes Raíces. Más de 20 años de experiencia en asesoría inmobiliaria en México con enfoque en transparencia y confianza.",
  alternates: {
    canonical: `${BASE_URL}/quienes-somos`,
    languages: {
      "es-MX": `${BASE_URL}/quienes-somos`,
      "en-US": `${BASE_URL}/en`,
    },
  },
  openGraph: {
    title: "Quiénes Somos | Cervantes Bienes Raíces",
    description:
      "Somos especialistas en bienes raíces con más de 20 años de experiencia en México. Transparencia, confianza y resultados.",
    url: `${BASE_URL}/quienes-somos`,
    images: [{ url: "/images/assets/ogg.png" }],
    locale: "es_MX",
  },
}

  function QuienesSomos() {
  return (
    <main className="container mx-auto py-16 px-4">
      <CmsText as="h1" field="app.quienes-somos.page.h1.1" kind="seo" className="text-4xl font-bold mb-8">Quiénes Somos</CmsText>

      <CmsText as="p" field="app.quienes-somos.page.p.1" kind="text" className="mb-4">
        En <strong>LC Inmobiliaria</strong> ofrecemos un servicio basado en la confianza,
        la experiencia y la transparencia. Nuestra fundadora,
        <strong> Ma. de Lourdes Cázares Arce</strong>, cuenta con más de
        <strong> 20 años de trayectoria en el sector inmobiliario</strong>,
        colaborando con diversas agencias reconocidas y consolidándose como asesora independiente.
      </CmsText>

      <CmsText as="p" field="app.quienes-somos.page.p.2" kind="text" className="mb-4">
        A lo largo de los años hemos formado <strong>alianzas estratégicas con colegas de confianza</strong>,
        lo que nos ha permitido concretar operaciones seguras y exitosas.
        Nuestro compromiso es brindar un servicio responsable, formal y transparente,
        que garantice la tranquilidad de nuestros clientes en cada operación.
      </CmsText>

      <CmsText as="h2" field="app.quienes-somos.page.h2.1" kind="seo" className="text-2xl font-semibold mt-8 mb-4">Nuestra pasión</CmsText>
      <CmsText as="p" field="app.quienes-somos.page.p.3" kind="text" className="mb-4">
        Ayudar a las personas a alcanzar sus sueños: encontrar el <strong>hogar perfecto</strong>
        o la <strong>propiedad ideal para sus negocios</strong>.
      </CmsText>

      <CmsText as="h2" field="app.quienes-somos.page.h2.2" kind="seo" className="text-2xl font-semibold mt-8 mb-4">Valores que nos definen</CmsText>
      <ul className="list-disc list-inside space-y-2">
        <CmsText as="li" field="app.quienes-somos.page.li.1" kind="text">🤝 Confianza y cercanía en cada trato</CmsText>
        <CmsText as="li" field="app.quienes-somos.page.li.2" kind="text">📑 Trámites claros y transparentes</CmsText>
        <CmsText as="li" field="app.quienes-somos.page.li.3" kind="text">🏡 Experiencia comprobada de más de 20 años</CmsText>
        <CmsText as="li" field="app.quienes-somos.page.li.4" kind="text">✅ Resultados exitosos para nuestros clientes</CmsText>
      </ul>
    </main>
  );
}

export default withCms(QuienesSomos);
