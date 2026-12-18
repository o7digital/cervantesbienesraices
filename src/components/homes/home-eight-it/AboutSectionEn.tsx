"use client";
import { CmsText } from "@/components/studio/SiteContent";

const AboutSectionEn = () => {
  return (
    <section id="about-us" className="pt-120 pb-120 bg-white">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-10">
            <div className="title-one text-center mb-40">
              <CmsText as="h2" field="components.homes.home-eight-it.AboutSectionEn.h2.1" kind="seo">Chi siamo</CmsText>
            </div>
            <div className="text-center text-lg-start">
              <CmsText as="p" field="components.homes.home-eight-it.AboutSectionEn.p.1" kind="text" className="mb-3">
                In <strong>Cervantes Bienes Raíces</strong> siamo un’agenzia immobiliare professionale specializzata in proprietà di lusso a Città del Messico. Lavoriamo con immobili esclusivi e di alto valore nelle zone più richieste: Polanco, Lomas de Chapultepec, Condesa, Roma e Santa Fe.
              </CmsText>
              <CmsText as="p" field="components.homes.home-eight-it.AboutSectionEn.p.2" kind="text" className="mb-3">
                Il nostro team di esperti offre consulenza personalizzata a clienti locali e internazionali, compresi espatriati e investitori esteri, che cercano case profesional in Messico per viverci, trasferirsi, generare reddito da locazione o far crescere il capitale a lungo termine.
              </CmsText>
              <CmsText as="p" field="components.homes.home-eight-it.AboutSectionEn.p.3" kind="text" className="mb-3">
                Mettiamo a disposizione competenze solide in valutazione immobiliare, analisi di mercato, strategia di negoziazione e consulenza legale, garantendo processi sicuri e trasparenti. Il nostro approccio si basa su discrezione, etica e una filosofia di servizio centrata sul cliente, supportata da dati reali del mercato immobiliare di CDMX.
              </CmsText>
              <CmsText as="p" field="components.homes.home-eight-it.AboutSectionEn.p.4" kind="text" className="mb-0">
                Dalla ricerca iniziale alla valutazione, negoziazione, due diligence, documentazione e closing, offriamo un percorso completamente guidato che dà sicurezza, tranquillità e risultati concreti in ogni acquisizione.
              </CmsText>
              <div className="mt-40">
                <CmsText as="h3" field="components.homes.home-eight-it.AboutSectionEn.h3.1" kind="text" className="mb-20">La nostra filosofia</CmsText>
                <CmsText as="p" field="components.homes.home-eight-it.AboutSectionEn.p.5" kind="text" className="mb-3">
                  Per noi una proprietà è più di un bene immobiliare: è una scelta di vita, un investimento a lungo termine e un traguardo personale. La nostra filosofia si fonda su tre principi:
                </CmsText>
                <ul className="list-style-one">
                  <CmsText as="li" field="components.homes.home-eight-it.AboutSectionEn.li.1" kind="text"><strong>Fiducia</strong> — Creiamo relazioni durature basate su integrità, riservatezza e totale trasparenza.</CmsText>
                  <CmsText as="li" field="components.homes.home-eight-it.AboutSectionEn.li.2" kind="text"><strong>Precisione</strong> — Ogni raccomandazione è supportata da analisi di mercato reali, insight del segmento residenziale e dati comparativi accurati.</CmsText>
                  <CmsText as="li" field="components.homes.home-eight-it.AboutSectionEn.li.3" kind="text"><strong>Eccellenza</strong> — Puntiamo al miglior valore per i clienti: posizione, prezzo, potenziale di investimento e qualità di vita.</CmsText>
                </ul>
                <CmsText as="p" field="components.homes.home-eight-it.AboutSectionEn.p.6" kind="text" className="mb-0">
                  La nostra missione è essere partner strategici, guidando ogni decisione immobiliare con rigore professionale.
                </CmsText>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSectionEn;
