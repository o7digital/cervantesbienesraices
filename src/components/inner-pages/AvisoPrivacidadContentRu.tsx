import { CmsText } from "@/components/studio/SiteContent";
import Link from "next/link";

const AvisoPrivacidadContentRu = () => {
  return (
    <div className="simple-privacy-section py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="privacy-content bg-white p-5 rounded shadow-sm">
              <div className="text-center mb-5" style={{ marginTop: "120px" }}>
                <CmsText as="h2" field="components.inner-pages.AvisoPrivacidadContentRu.h2.1" kind="seo" className="text-primary mb-3">Политика конфиденциальности</CmsText>
                <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentRu.p.1" kind="text" className="text-muted">Последнее обновление: январь 2025 года</CmsText>
              </div>

              <hr className="my-4" />

              <section className="mb-5">
                <div className="alert alert-info">
                  <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentRu.h6.1" kind="text" className="mb-3">Настоящая политика соответствует требованиям:</CmsText>
                  <ul className="mb-0">
                    <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentRu.li.1" kind="text">Федерального закона Мексики о защите персональных данных, находящихся во владении частных лиц (LFPDPPP)</CmsText>
                    <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentRu.li.2" kind="text">Общего регламента Европейского союза по защите данных (GDPR)</CmsText>
                    <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentRu.li.3" kind="text">Закона штата Калифорния о защите конфиденциальности потребителей (CCPA)</CmsText>
                  </ul>
                </div>
              </section>

              <section className="mb-5">
                <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentRu.h4.1" kind="text" className="text-primary mb-3">Оператор персональных данных</CmsText>
                <div className="card border-light">
                  <div className="card-body">
                    <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentRu.p.2" kind="text"><strong>Имя:</strong> FRANCISCO JAVIER CERVANTES COSTE</CmsText>
                    <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentRu.p.3" kind="text"><strong>RFC:</strong> CECF62091279A</CmsText>
                    <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentRu.p.4" kind="text">
                      <strong>Адрес:</strong> Avenida Plutarcos Elias Calle No. 661, Interior 204-205<br />
                      Colonia Nueva Santa Anita, Iztacalco, C.P. 08210, Ciudad de México, México
                    </CmsText>
                    <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentRu.p.5" kind="text"><strong>Телефон:</strong> +52 55 8796 0451</CmsText>
                    <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentRu.p.6" kind="text"><strong>Электронная почта:</strong> info@cervantesbienesraices.com</CmsText>
                  </div>
                </div>
              </section>

              <section className="mb-5">
                <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentRu.h4.2" kind="text" className="text-primary mb-3">Цели обработки персональных данных</CmsText>
                <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentRu.p.7" kind="text">Предоставленные вами персональные данные используются для следующих основных целей:</CmsText>
                <ul>
                  <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentRu.li.4" kind="text">Связь с вами по вопросам предлагаемых услуг в сфере недвижимости</CmsText>
                  <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentRu.li.5" kind="text">Подготовка, ведение и исполнение договоров аренды, купли-продажи или посредничества</CmsText>
                  <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentRu.li.6" kind="text">Персональные консультации по инвестициям, покупке или аренде недвижимости</CmsText>
                  <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentRu.li.7" kind="text">Выполнение юридических, налоговых и договорных обязательств, связанных со сделками</CmsText>
                  <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentRu.li.8" kind="text">Ведение актуальной базы данных клиентов, поставщиков и партнеров</CmsText>
                </ul>
                <div className="alert alert-warning">
                  <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentRu.h6.2" kind="text">Дополнительные цели (по желанию):</CmsText>
                  <ul className="mb-0">
                    <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentRu.li.9" kind="text">Отправка новостей, предложений и коммерческой информации</CmsText>
                    <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentRu.li.10" kind="text">Оценка удовлетворенности клиентов и улучшение качества услуг</CmsText>
                  </ul>
                  <small className="text-muted">
                    Если вы не хотите, чтобы ваши данные использовались для этих целей, напишите на адрес{" "}
                    <strong>privacidad@cervantesbienesraices.com</strong>.
                  </small>
                </div>
              </section>

              <section className="mb-5">
                <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentRu.h4.3" kind="text" className="text-primary mb-3">Какие персональные данные мы собираем</CmsText>
                <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentRu.p.8" kind="text">CERVANTES BIENES RAÍCES может собирать следующие данные:</CmsText>
                <div className="row">
                  <div className="col-md-6">
                    <ul className="list-group list-group-flush">
                      <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentRu.li.11" kind="text" className="list-group-item">Идентификационные данные: имя, фамилия, дата рождения, гражданство</CmsText>
                      <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentRu.li.12" kind="text" className="list-group-item">Контактные данные: телефон, электронная почта, адрес</CmsText>
                    </ul>
                  </div>
                  <div className="col-md-6">
                    <ul className="list-group list-group-flush">
                      <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentRu.li.13" kind="text" className="list-group-item">Финансовые данные: банковская или налоговая информация</CmsText>
                      <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentRu.li.14" kind="text" className="list-group-item">Имущественные данные: сведения об объектах, договорах и документах о собственности</CmsText>
                    </ul>
                  </div>
                </div>
              </section>

              <section className="mb-5">
                <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentRu.h4.4" kind="text" className="text-primary mb-3">Передача и хранение данных</CmsText>
                <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentRu.p.9" kind="text">
                  Ваши персональные данные <strong>не передаются третьим лицам</strong> без вашего прямого согласия,
                  кроме следующих случаев:
                </CmsText>
                <ul>
                  <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentRu.li.15" kind="text">Передача компетентным органам в соответствии с законодательством Мексики</CmsText>
                  <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentRu.li.16" kind="text">Передача нотариусам, государственным брокерам или финансовым организациям, участвующим в сделке</CmsText>
                  <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentRu.li.17" kind="text">Передача поставщикам технологических платформ для управления клиентами и защиты информации</CmsText>
                </ul>
                <div className="alert alert-success">
                  <i className="fa-solid fa-shield-alt me-2"></i>
                  Все третьи лица, которым передаются данные, обязаны соблюдать стандарты конфиденциальности LFPDPPP и GDPR.
                </div>
              </section>

              <section className="mb-5">
                <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentRu.h4.5" kind="text" className="text-primary mb-3">Права ARCO: доступ, исправление, удаление и возражение</CmsText>
                <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentRu.p.10" kind="text">Вы вправе получить доступ к своим данным, исправить неточные данные, потребовать их удаления или возразить против обработки.</CmsText>
                <div className="card border-primary">
                  <div className="card-body">
                    <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentRu.h6.3" kind="text">Чтобы воспользоваться этими правами:</CmsText>
                    <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentRu.p.11" kind="text">Отправьте запрос на адрес: <strong>privacidad@cervantesbienesraices.com</strong></CmsText>
                    <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentRu.p.12" kind="text">В запросе необходимо указать:</CmsText>
                    <ul>
                      <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentRu.li.18" kind="text">Полное имя и контактные данные</CmsText>
                      <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentRu.li.19" kind="text">Документы, удостоверяющие личность</CmsText>
                      <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentRu.li.20" kind="text">Четкое описание данных и права, которым вы хотите воспользоваться</CmsText>
                    </ul>
                    <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentRu.p.13" kind="text" className="mb-0"><strong>Срок ответа:</strong> 20 рабочих дней. Срок исполнения: еще 15 рабочих дней.</CmsText>
                  </div>
                </div>
                <div className="text-center mt-3">
                  <CmsText as={Link} field="components.inner-pages.AvisoPrivacidadContentRu.Link.1" kind="text" linkField="components.inner-pages.AvisoPrivacidadContentRu.href.1" href="/solicitud-arco" className="btn btn-primary btn-lg">
                    <i className="fa-solid fa-file-alt me-2"></i>
                    Подать запрос ARCO
                  </CmsText>
                </div>
              </section>

              <section className="mb-5">
                <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentRu.h4.6" kind="text" className="text-primary mb-3">Меры безопасности</CmsText>
                <div className="alert alert-success">
                  <i className="fa-solid fa-shield-alt me-2"></i>
                  <strong>CERVANTES BIENES RAÍCES</strong> применяет необходимые административные, технические и физические меры для защиты данных от повреждения, утраты, изменения, уничтожения и несанкционированного использования.
                </div>
                <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentRu.p.14" kind="text">Данные хранятся в системах, защищенных безопасной аутентификацией, шифрованием и сертифицированными протоколами HTTPS.</CmsText>
              </section>

              <section className="mb-5">
                <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentRu.h4.7" kind="text" className="text-primary mb-3">Срок хранения</CmsText>
                <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentRu.p.15" kind="text">Персональные данные хранятся в течение срока, необходимого для достижения описанных целей, и в соответствии со сроками, установленными применимым законодательством.</CmsText>
              </section>

              <section className="mb-5">
                <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentRu.h4.8" kind="text" className="text-primary mb-3">Международные требования GDPR и CCPA</CmsText>
                <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentRu.p.16" kind="text">Для резидентов Европейского союза обработка осуществляется на основаниях, предусмотренных статьей 6 GDPR. Пользователи из Калифорнии могут воспользоваться правами на получение информации, удаление данных и ограничение их использования в соответствии с CCPA.</CmsText>
              </section>

              <section className="mb-5">
                <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentRu.h4.9" kind="text" className="text-primary mb-3">Изменения политики</CmsText>
                <div className="alert alert-warning">
                  <i className="fa-solid fa-exclamation-triangle me-2"></i>
                  Настоящая политика может быть изменена или обновлена. Все изменения публикуются по адресу:
                  <br /><strong>www.cervantesbienesraices.com/ru/politika-konfidencialnosti</strong>
                </div>
              </section>

              <section className="mb-5">
                <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentRu.h4.10" kind="text" className="text-primary mb-3">Контакты по вопросам конфиденциальности</CmsText>
                <div className="card bg-light">
                  <div className="card-body">
                    <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentRu.p.17" kind="text"><strong>По любым вопросам и запросам, связанным с настоящей политикой:</strong></CmsText>
                    <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentRu.p.18" kind="text"><strong>Ответственное лицо:</strong> Francisco Javier Cervantes Coste</CmsText>
                    <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentRu.p.19" kind="text"><strong>Электронная почта:</strong> privacidad@cervantesbienesraices.com</CmsText>
                    <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentRu.p.20" kind="text"><strong>Телефон:</strong> +52 55 8796 0451</CmsText>
                  </div>
                </div>
              </section>

              <hr />
              <div className="text-center text-muted">
                <small>
                  <strong>CERVANTES BIENES RAÍCES</strong> — политика конфиденциальности обновлена в октябре 2025 года
                  <br />Соответствует LFPDPPP (Мексика), GDPR (Европа) и CCPA (Калифорния, США)
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvisoPrivacidadContentRu;
