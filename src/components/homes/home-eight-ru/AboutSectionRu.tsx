"use client";
import { CmsText } from "@/components/studio/SiteContent";

const AboutSectionRu = () => {
  return (
    <section id="about-us" className="pt-120 pb-120 bg-white">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-10">
            <div className="title-one text-center mb-40">
              <CmsText as="h2" field="components.homes.home-eight-ru.AboutSectionRu.h2.1" kind="seo">О нас</CmsText>
            </div>
            <div className="text-center text-lg-start">
              <CmsText as="p" field="components.homes.home-eight-ru.AboutSectionRu.p.1" kind="text" className="mb-3">
                <strong>Cervantes Bienes Raíces</strong> — профессиональное агентство, специализирующееся на элитной недвижимости в Мехико, а также на продаже ранчо и объектов по всей Мексике. Мы работаем с эксклюзивными объектами в самых престижных районах города, включая Поланко, Ломас-де-Чапультепек, Кондесу, Рому и Санта-Фе.
              </CmsText>
              <CmsText as="p" field="components.homes.home-eight-ru.AboutSectionRu.p.2" kind="text" className="mb-3">
                Наша команда экспертов предлагает персональное сопровождение местным и иностранным покупателям, включая экспатов и инвесторов, которые ищут премиальную недвижимость в Мексике для проживания, переезда, получения арендного дохода или долгосрочного роста капитала.
              </CmsText>
              <CmsText as="p" field="components.homes.home-eight-ru.AboutSectionRu.p.3" kind="text" className="mb-3">
                Мы обладаем глубокой экспертизой в оценке недвижимости, анализе рынка, ведении переговоров и юридическом сопровождении, обеспечивая безопасность и прозрачность каждой сделки. Наш подход основан на конфиденциальности, этике и интересах клиента, а рекомендации — на реальных рыночных данных и знании премиального рынка Мехико.
              </CmsText>
              <CmsText as="p" field="components.homes.home-eight-ru.AboutSectionRu.p.4" kind="text" className="mb-0">
                От первичного поиска и оценки до переговоров, юридической проверки, оформления документов и закрытия сделки мы сопровождаем клиента на каждом этапе, обеспечивая уверенность, спокойствие и конкретный результат.
              </CmsText>
              <div className="mt-40">
                <CmsText as="h3" field="components.homes.home-eight-ru.AboutSectionRu.h3.1" kind="text" className="mb-20">Наша философия</CmsText>
                <CmsText as="p" field="components.homes.home-eight-ru.AboutSectionRu.p.5" kind="text" className="mb-3">
                  В Cervantes Bienes Raíces мы считаем, что недвижимость — это больше, чем актив: это выбор образа жизни, долгосрочная инвестиция и важный личный этап. Наша философия строится на трех принципах:
                </CmsText>
                <ul className="list-style-one">
                  <CmsText as="li" field="components.homes.home-eight-ru.AboutSectionRu.li.1" kind="text"><strong>Доверие</strong> — Мы строим долгосрочные отношения на честности, конфиденциальности и полной прозрачности.</CmsText>
                  <CmsText as="li" field="components.homes.home-eight-ru.AboutSectionRu.li.2" kind="text"><strong>Точность</strong> — Каждая рекомендация основана на анализе рынка, знании премиального сегмента и достоверных сравнительных данных.</CmsText>
                  <CmsText as="li" field="components.homes.home-eight-ru.AboutSectionRu.li.3" kind="text"><strong>Высокие стандарты</strong> — Мы добиваемся для клиентов наилучшего результата с точки зрения местоположения, цены, инвестиционного потенциала и качества жизни.</CmsText>
                </ul>
                <CmsText as="p" field="components.homes.home-eight-ru.AboutSectionRu.p.6" kind="text" className="mb-0">
                  Наша миссия — быть стратегическим партнером клиента и профессионально сопровождать каждое решение в сфере недвижимости.
                </CmsText>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSectionRu;
