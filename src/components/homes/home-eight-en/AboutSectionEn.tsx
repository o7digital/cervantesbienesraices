"use client";
import { CmsText } from "@/components/studio/SiteContent";

const AboutSectionEn = () => {
  return (
    <section id="about-us" className="pt-120 pb-120 bg-white">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-10">
            <div className="title-one text-center mb-40">
              <CmsText as="h2" field="components.homes.home-eight-en.AboutSectionEn.h2.1" kind="seo">Who We Are</CmsText>
            </div>
            <div className="text-center text-lg-start">
              <CmsText as="p" field="components.homes.home-eight-en.AboutSectionEn.p.1" kind="text" className="mb-3">
                At <strong>Cervantes Bienes Raíces</strong>, we are a professional real-estate agency specializing in luxury real estate in Mexico City, as well as the sale of ranches and properties throughout Mexico. We work with exclusive and high-value listings across the city&apos;s most prestigious areas, including Polanco, Lomas de Chapultepec, Condesa, Roma and Santa Fe.
              </CmsText>
              <CmsText as="p" field="components.homes.home-eight-en.AboutSectionEn.p.2" kind="text" className="mb-3">
                Our team of property experts provides personalized guidance for both local and international buyers, including expats and foreign investors seeking profesional homes in Mexico either for lifestyle, relocation, rental income or long-term capital appreciation.
              </CmsText>
              <CmsText as="p" field="components.homes.home-eight-en.AboutSectionEn.p.3" kind="text" className="mb-3">
                We offer strong expertise in property valuation, market analytics, negotiation strategy and legal advisory, ensuring a secure and transparent transaction process. Our approach is based on discretion, ethics and a client-first service philosophy supported by real market data and deep knowledge of Mexico City&apos;s Mexico City real-estate landscape.
              </CmsText>
              <CmsText as="p" field="components.homes.home-eight-en.AboutSectionEn.p.4" kind="text" className="mb-0">
                From the initial search to evaluation, negotiation, due-diligence, documentation and closing, we deliver a fully guided process that provides confidence, peace of mind and tangible results in every acquisition.
              </CmsText>
              <div className="mt-40">
                <CmsText as="h3" field="components.homes.home-eight-en.AboutSectionEn.h3.1" kind="text" className="mb-20">Our Philosophy</CmsText>
                <CmsText as="p" field="components.homes.home-eight-en.AboutSectionEn.p.5" kind="text" className="mb-3">
                  At Cervantes Bienes Raíces we believe that a property is more than a real-estate asset: it is a lifestyle decision, a long-term investment and a personal milestone. Our philosophy is built on three core principles:
                </CmsText>
                <ul className="list-style-one">
                  <CmsText as="li" field="components.homes.home-eight-en.AboutSectionEn.li.1" kind="text"><strong>Trust</strong> — We create long-term relationships based on integrity, confidentiality and full transparency.</CmsText>
                  <CmsText as="li" field="components.homes.home-eight-en.AboutSectionEn.li.2" kind="text"><strong>Precision</strong> — Every recommendation is backed by real market analysis, residential market insights and accurate comparative data.</CmsText>
                  <CmsText as="li" field="components.homes.home-eight-en.AboutSectionEn.li.3" kind="text"><strong>Excellence</strong> — We aim to secure the best value for our clients, whether in location, price, investment potential or quality of life.</CmsText>
                </ul>
                <CmsText as="p" field="components.homes.home-eight-en.AboutSectionEn.p.6" kind="text" className="mb-0">
                  Our mission is to serve as a strategic partner for our clients, guiding them with professional rigor in every real-estate decision.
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
