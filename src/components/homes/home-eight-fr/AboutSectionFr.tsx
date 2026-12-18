"use client";
import { CmsText } from "@/components/studio/SiteContent";

const AboutSectionFr = () => {
  return (
    <section id="about-us" className="pt-120 pb-120 bg-white">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-10">
            <div className="title-one text-center mb-40">
              <CmsText as="h2" field="components.homes.home-eight-fr.AboutSectionFr.h2.1" kind="seo">Qui Sommes-Nous</CmsText>
            </div>
            <div className="text-center text-lg-start">
              <CmsText as="p" field="components.homes.home-eight-fr.AboutSectionFr.p.1" kind="text" className="mb-3">
                Chez <strong>Cervantes Bienes Raíces</strong>, nous sommes une agence immobilière professionnelle spécialisée dans l&apos;immobilier de luxe à Mexico, ainsi que dans la vente de ranchs et de propriétés dans tout le Mexique. Nous travaillons avec des biens exclusifs et de grande valeur dans les quartiers les plus prestigieux de la ville, notamment Polanco, Lomas de Chapultepec, Condesa, Roma et Santa Fe.
              </CmsText>
              <CmsText as="p" field="components.homes.home-eight-fr.AboutSectionFr.p.2" kind="text" className="mb-3">
                Notre équipe d&apos;experts immobiliers fournit des conseils personnalisés aux acheteurs locaux et internationaux, y compris les expatriés et les investisseurs étrangers à la recherche de propriétés haut de gamme au Mexique pour leur style de vie, leur relocalisation, leurs revenus locatifs ou leur appréciation du capital à long terme.
              </CmsText>
              <CmsText as="p" field="components.homes.home-eight-fr.AboutSectionFr.p.3" kind="text" className="mb-3">
                Nous offrons une expertise solide en évaluation immobilière, analyse de marché, stratégie de négociation et conseil juridique, garantissant un processus de transaction sécurisé et transparent. Notre approche repose sur la discrétion, l&apos;éthique et une philosophie de service centrée sur le client, soutenue par des données de marché réelles et une connaissance approfondie du paysage immobilier haut de gamme de Mexico.
              </CmsText>
              <CmsText as="p" field="components.homes.home-eight-fr.AboutSectionFr.p.4" kind="text" className="mb-0">
                De la recherche initiale à l&apos;évaluation, la négociation, la vérification diligente, la documentation et la clôture, nous offrons un processus entièrement guidé qui procure confiance, tranquillité d&apos;esprit et résultats tangibles à chaque acquisition.
              </CmsText>
              <div className="mt-40">
                <CmsText as="h3" field="components.homes.home-eight-fr.AboutSectionFr.h3.1" kind="text" className="mb-20">Notre Philosophie</CmsText>
                <CmsText as="p" field="components.homes.home-eight-fr.AboutSectionFr.p.5" kind="text" className="mb-3">
                  Chez Cervantes Bienes Raíces nous croyons qu&apos;une propriété est plus qu&apos;un actif immobilier : c&apos;est une décision de style de vie, un investissement à long terme et une étape personnelle importante. Notre philosophie repose sur trois principes fondamentaux :
                </CmsText>
                <ul className="list-style-one">
                  <CmsText as="li" field="components.homes.home-eight-fr.AboutSectionFr.li.1" kind="text"><strong>Confiance</strong> — Nous créons des relations à long terme basées sur l&apos;intégrité, la confidentialité et la transparence totale.</CmsText>
                  <CmsText as="li" field="components.homes.home-eight-fr.AboutSectionFr.li.2" kind="text"><strong>Précision</strong> — Chaque recommandation est soutenue par une analyse de marché réelle, des informations sur le segment profesional et des données comparatives précises.</CmsText>
                  <CmsText as="li" field="components.homes.home-eight-fr.AboutSectionFr.li.3" kind="text"><strong>Excellence</strong> — Nous visons à obtenir la meilleure valeur pour nos clients, que ce soit en termes d&apos;emplacement, de prix, de potentiel d&apos;investissement ou de qualité de vie.</CmsText>
                </ul>
                <CmsText as="p" field="components.homes.home-eight-fr.AboutSectionFr.p.6" kind="text" className="mb-0">
                  Notre mission est de servir de partenaire stratégique pour nos clients, en les guidant avec rigueur professionnelle dans chaque décision immobilière.
                </CmsText>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSectionFr;
