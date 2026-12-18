"use client";
import { CmsText } from "@/components/studio/SiteContent";

const AboutSection = () => {
  return (
    <section id="quienes-somos" className="pt-120 pb-120 bg-white">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-10">
            <div className="title-one text-center mb-40">
              <CmsText as="h2" field="components.homes.home-eight.AboutSection.h2.1" kind="seo">Quiénes Somos</CmsText>
            </div>
            <div className="text-center text-lg-start">
              <CmsText as="p" field="components.homes.home-eight.AboutSection.p.1" kind="text" className="mb-3">
                En <strong>Cervantes Bienes Raíces</strong> somos una agencia inmobiliaria profesional especializada en bienes raíces de lujo en Ciudad de México, así como en la venta de ranchos y propiedades en México. Trabajamos con propiedades exclusivas y de alto valor en las zonas más prestigiosas de la ciudad, incluyendo Polanco, Lomas de Chapultepec, Condesa, Roma y Santa Fe.
              </CmsText>
              <CmsText as="p" field="components.homes.home-eight.AboutSection.p.2" kind="text" className="mb-3">
                Nuestro equipo de expertos inmobiliarios ofrece asesoría personalizada para compradores nacionales, expatriados y extranjeros interesados en adquirir propiedades seleccionadas en México, ya sea para vivir, invertir o diversificar patrimonio.
              </CmsText>
              <CmsText as="p" field="components.homes.home-eight.AboutSection.p.3" kind="text" className="mb-3">
                Contamos con amplia experiencia en valuación inmobiliaria, análisis de mercado, negociación estratégica y acompañamiento legal, garantizando procesos de compra-venta transparentes, eficientes y seguros. Nuestro enfoque se basa en la discreción, la ética profesional y una filosofía de servicio centrada 100% en el cliente, donde cada recomendación se sustenta en datos reales del mercado inmobiliario de CDMX.
              </CmsText>
              <CmsText as="p" field="components.homes.home-eight.AboutSection.p.4" kind="text" className="mb-0">
                En cada operación ofrecemos acompañamiento integral: desde la búsqueda de la propiedad ideal hasta la negociación, revisión de documentos, trámites legales y entrega final. Nuestro compromiso es brindar confianza, tranquilidad y resultados reales en cada transacción.
              </CmsText>
              <div className="mt-40">
                <CmsText as="h3" field="components.homes.home-eight.AboutSection.h3.1" kind="text" className="mb-20">Nuestra Filosofía</CmsText>
                <CmsText as="p" field="components.homes.home-eight.AboutSection.p.5" kind="text" className="mb-3">
                  En Cervantes Bienes Raíces creemos que cada propiedad representa mucho más que un activo inmobiliario: es un espacio de vida, un patrimonio personal y un proyecto a largo plazo. Por ello, nuestra filosofía se basa en tres pilares fundamentales:
                </CmsText>
                <ul className="list-style-one">
                  <CmsText as="li" field="components.homes.home-eight.AboutSection.li.1" kind="text"><strong>Confianza</strong> — Construimos relaciones duraderas basadas en transparencia, ética y confidencialidad.</CmsText>
                  <CmsText as="li" field="components.homes.home-eight.AboutSection.li.2" kind="text"><strong>Precisión</strong> — Cada recomendación está respaldada por análisis reales del mercado inmobiliario y datos comparativos actualizados.</CmsText>
                  <CmsText as="li" field="components.homes.home-eight.AboutSection.li.3" kind="text"><strong>Excelencia</strong> — Buscamos siempre la mejor oportunidad para nuestros clientes, ya sea en ubicación, valor, retorno o calidad de vida.</CmsText>
                </ul>
                <CmsText as="p" field="components.homes.home-eight.AboutSection.p.6" kind="text" className="mb-0">
                  Nuestra misión es actuar como socios estratégicos de nuestros clientes, guiándolos con rigor profesional en cada decisión inmobiliaria.
                </CmsText>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
