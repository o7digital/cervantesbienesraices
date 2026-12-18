import { CmsText } from "@/components/studio/SiteContent";
import Link from "next/link";

const AvisoPrivacidadContent = () => {
   return (
      <div className="simple-privacy-section py-5">
         <div className="container">
            <div className="row justify-content-center">
               <div className="col-lg-10">
                  <div className="privacy-content bg-white p-5 rounded shadow-sm">
                     
                     <div className="text-center mb-5" style={{marginTop: '120px'}}>
                        <CmsText as="h2" field="components.inner-pages.AvisoPrivacidadContent.h2.1" kind="seo" className="text-primary mb-3">Aviso de Privacidad</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContent.p.1" kind="text" className="text-muted">Última actualización: Enero 2025</CmsText>
                     </div>

                     <hr className="my-4" />

                     {/* Marco Legal */}
                     <section className="mb-5">
                        <div className="alert alert-info">
                           <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContent.h6.1" kind="text" className="mb-3">Este aviso cumple con:</CmsText>
                           <ul className="mb-0">
                              <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.1" kind="text">🇲🇽 Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP – México)</CmsText>
                              <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.2" kind="text">🇪🇺 Règlement Général sur la Protection des Données (RGPD – Europe)</CmsText>
                              <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.3" kind="text">🇺🇸 California Consumer Privacy Act (CCPA – Californie, USA)</CmsText>
                           </ul>
                        </div>
                     </section>

                     {/* Responsable */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContent.h4.1" kind="text" className="text-primary mb-3">Responsable del tratamiento de datos</CmsText>
                        <div className="card border-light">
                           <div className="card-body">
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContent.p.2" kind="text"><strong>Denominación:</strong> FRANCISCO JAVIER CERVANTES COSTE</CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContent.p.3" kind="text"><strong>RFC:</strong> CECF62091279A</CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContent.p.4" kind="text"><strong>Dirección:</strong> Avenida Plutarcos Elias Calle No. 661, Interior 204-205<br />
                              Colonia Nueva Santa Anita, Iztacalco, C.P. 08210, Ciudad de México, México</CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContent.p.5" kind="text"><strong>Teléfono:</strong> +52 55 8796 0451</CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContent.p.6" kind="text"><strong>Email:</strong> info@cervantesbienesraices.com</CmsText>
                           </div>
                        </div>
                     </section>

                     {/* Finalidades */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContent.h4.2" kind="text" className="text-primary mb-3">Finalidad del tratamiento de los datos personales</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContent.p.7" kind="text">Los datos personales que usted proporcione serán utilizados para las siguientes finalidades primarias:</CmsText>
                        <ul>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.4" kind="text">Contactarlo en relación con los servicios inmobiliarios ofrecidos</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.5" kind="text">Elaborar, gestionar o celebrar contratos de arrendamiento, compraventa o intermediación</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.6" kind="text">Brindar asesoría personalizada en materia de inversión, compraventa o renta de inmuebles</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.7" kind="text">Cumplir con obligaciones legales, fiscales o contractuales derivadas de las operaciones</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.8" kind="text">Mantener actualizada la base de datos de clientes, proveedores y colaboradores</CmsText>
                        </ul>
                        
                        <div className="alert alert-warning">
                           <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContent.h6.2" kind="text">Finalidades secundarias (opcionales):</CmsText>
                           <ul className="mb-0">
                              <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.9" kind="text">Envío de boletines, promociones o información comercial</CmsText>
                              <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.10" kind="text">Evaluar la satisfacción del cliente y mejorar la calidad del servicio</CmsText>
                           </ul>
                           <small className="text-muted">Si no desea que sus datos sean utilizados para estas finalidades secundarias, puede manifestarlo enviando un correo a <strong>privacidad@cervantesbienesraices.com</strong></small>
                        </div>
                     </section>

                     {/* Datos recabados */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContent.h4.3" kind="text" className="text-primary mb-3">Datos personales recabados</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContent.p.8" kind="text">CERVANTES BIENES RAÍCES podrá recopilar los siguientes datos personales:</CmsText>
                        <div className="row">
                           <div className="col-md-6">
                              <ul className="list-group list-group-flush">
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.11" kind="text" className="list-group-item">Identificación: nombre, apellidos, fecha de nacimiento, nacionalidad</CmsText>
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.12" kind="text" className="list-group-item">Contacto: teléfono, correo electrónico, dirección</CmsText>
                              </ul>
                           </div>
                           <div className="col-md-6">
                              <ul className="list-group list-group-flush">
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.13" kind="text" className="list-group-item">Datos financieros: información bancaria o fiscal</CmsText>
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.14" kind="text" className="list-group-item">Datos patrimoniales: información sobre inmuebles, contratos, escrituras</CmsText>
                              </ul>
                           </div>
                        </div>
                     </section>

                     {/* Transferencias */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContent.h4.4" kind="text" className="text-primary mb-3">Transferencia y almacenamiento de datos</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContent.p.9" kind="text">Sus datos personales <strong>no serán transferidos a terceros</strong> sin su consentimiento expreso, salvo en los siguientes casos:</CmsText>
                        <ul>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.15" kind="text">Autoridades competentes en cumplimiento de la legislación mexicana</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.16" kind="text">Notarios, corredores públicos o instituciones financieras que participen en las operaciones</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.17" kind="text">Plataformas tecnológicas contratadas para la gestión de clientes y seguridad de información</CmsText>
                        </ul>
                        <div className="alert alert-success">
                           <i className="fa-solid fa-shield-alt me-2"></i>
                           Todos los terceros con los que se comparten datos cumplen con las normas de confidencialidad establecidas por la LFPDPPP y el RGPD.
                        </div>
                     </section>

                     {/* Derechos ARCO */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContent.h4.5" kind="text" className="text-primary mb-3">Derechos ARCO (Acceso, Rectificación, Cancelación y Oposición)</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContent.p.10" kind="text">Usted tiene derecho a:</CmsText>
                        
                        <div className="row">
                           <div className="col-md-3 mb-3">
                              <div className="card text-center h-100">
                                 <div className="card-body">
                                    <i className="fa-solid fa-eye fa-2x text-primary mb-2"></i>
                                    <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContent.h6.3" kind="text">Acceder</CmsText>
                                    <small>A sus datos personales</small>
                                 </div>
                              </div>
                           </div>
                           <div className="col-md-3 mb-3">
                              <div className="card text-center h-100">
                                 <div className="card-body">
                                    <i className="fa-solid fa-edit fa-2x text-success mb-2"></i>
                                    <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContent.h6.4" kind="text">Rectificar</CmsText>
                                    <small>Datos inexactos</small>
                                 </div>
                              </div>
                           </div>
                           <div className="col-md-3 mb-3">
                              <div className="card text-center h-100">
                                 <div className="card-body">
                                    <i className="fa-solid fa-trash fa-2x text-danger mb-2"></i>
                                    <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContent.h6.5" kind="text">Cancelar</CmsText>
                                    <small>Sus datos</small>
                                 </div>
                              </div>
                           </div>
                           <div className="col-md-3 mb-3">
                              <div className="card text-center h-100">
                                 <div className="card-body">
                                    <i className="fa-solid fa-ban fa-2x text-warning mb-2"></i>
                                    <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContent.h6.6" kind="text">Oponerse</CmsText>
                                    <small>Al tratamiento</small>
                                 </div>
                              </div>
                           </div>
                        </div>

                        <div className="card border-primary">
                           <div className="card-body">
                              <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContent.h6.7" kind="text">Para ejercer estos derechos:</CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContent.p.11" kind="text">Envíe una solicitud a: <strong>privacidad@cervantesbienesraices.com</strong></CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContent.p.12" kind="text">Su solicitud debe contener:</CmsText>
                              <ul>
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.18" kind="text">Nombre completo y medio de contacto</CmsText>
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.19" kind="text">Documentos que acrediten su identidad</CmsText>
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.20" kind="text">Descripción clara de los datos sobre los que desea ejercer derechos</CmsText>
                              </ul>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContent.p.13" kind="text" className="mb-0"><strong>Plazo de respuesta:</strong> 20 días hábiles. Efectividad: 15 días hábiles adicionales.</CmsText>
                           </div>
                        </div>

                        <div className="text-center mt-3">
                           <CmsText as={Link} field="components.inner-pages.AvisoPrivacidadContent.Link.1" kind="text" linkField="components.inner-pages.AvisoPrivacidadContent.href.1" href="/solicitud-arco" className="btn btn-primary btn-lg">
                              <i className="fa-solid fa-file-alt me-2"></i>
                              Ejercer mis Derechos ARCO
                           </CmsText>
                        </div>
                     </section>

                     {/* Seguridad */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContent.h4.6" kind="text" className="text-primary mb-3">Medidas de seguridad</CmsText>
                        <div className="alert alert-success">
                           <i className="fa-solid fa-shield-alt me-2"></i>
                           <strong>CERVANTES BIENES RAÍCES</strong> implementa medidas administrativas, técnicas y físicas necesarias para proteger sus datos personales contra daño, pérdida, alteración, destrucción o uso no autorizado.
                        </div>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContent.p.14" kind="text">Los datos se almacenan en sistemas protegidos mediante:</CmsText>
                        <ul>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.21" kind="text">Autenticación segura</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.22" kind="text">Encriptación de datos</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.23" kind="text">Protocolos HTTPS certificados</CmsText>
                        </ul>
                     </section>

                     {/* Conservación */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContent.h4.7" kind="text" className="text-primary mb-3">Conservación de los datos</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContent.p.15" kind="text">Los datos personales se conservarán por el tiempo que sea necesario para cumplir con las finalidades antes descritas y conforme a los plazos previstos por la legislación aplicable.</CmsText>
                     </section>

                     {/* Cumplimiento Internacional */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContent.h4.8" kind="text" className="text-primary mb-3">Cumplimiento internacional (RGPD / CCPA)</CmsText>
                        <div className="row">
                           <div className="col-md-6">
                              <div className="card border-primary h-100">
                                 <div className="card-header bg-primary text-white">
                                    🇪🇺 Unión Europea (RGPD)
                                 </div>
                                 <div className="card-body">
                                    <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContent.p.16" kind="text">Si usted reside en la UE, trataremos sus datos conforme al artículo 6 del RGPD:</CmsText>
                                    <ul className="small">
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.24" kind="text">Consentimiento explícito</CmsText>
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.25" kind="text">Ejecución de contrato</CmsText>
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.26" kind="text">Cumplimiento legal</CmsText>
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.27" kind="text">Interés legítimo</CmsText>
                                    </ul>
                                 </div>
                              </div>
                           </div>
                           <div className="col-md-6">
                              <div className="card border-success h-100">
                                 <div className="card-header bg-success text-white">
                                    🇺🇸 California (CCPA)
                                 </div>
                                 <div className="card-body">
                                    <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContent.p.17" kind="text">Los usuarios en California pueden ejercer derechos CCPA:</CmsText>
                                    <ul className="small">
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.28" kind="text">Derecho a conocer</CmsText>
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.29" kind="text">Derecho a eliminar</CmsText>
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContent.li.30" kind="text">Derecho a limitar uso</CmsText>
                                    </ul>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </section>

                     {/* Cambios */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContent.h4.9" kind="text" className="text-primary mb-3">Cambios en el Aviso de Privacidad</CmsText>
                        <div className="alert alert-warning">
                           <i className="fa-solid fa-exclamation-triangle me-2"></i>
                           Este Aviso puede ser modificado o actualizado en cualquier momento. Cualquier cambio será publicado en:
                           <br /><strong>www.cervantesbienesraices.com/aviso-privacidad</strong>
                        </div>
                     </section>

                     {/* Contacto final */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContent.h4.10" kind="text" className="text-primary mb-3">Contacto de privacidad</CmsText>
                        <div className="card bg-light">
                           <div className="card-body">
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContent.p.18" kind="text"><strong>Para cualquier duda o solicitud relacionada con este Aviso:</strong></CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContent.p.19" kind="text">
                                 <i className="fa-solid fa-user me-2 text-primary"></i>
                                 <strong>Responsable:</strong> Francisco Javier Cervantes Coste
                              </CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContent.p.20" kind="text">
                                 <i className="fa-solid fa-envelope me-2 text-primary"></i>
                                 <strong>Email:</strong> privacidad@cervantesbienesraices.com
                              </CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContent.p.21" kind="text">
                                 <i className="fa-solid fa-phone me-2 text-primary"></i>
                                 <strong>Teléfono:</strong> +52 55 8796 0451
                              </CmsText>
                           </div>
                        </div>
                     </section>

                     <hr />
                     
                     <div className="text-center text-muted">
                        <small>
                           <strong>CERVANTES BIENES RAÍCES</strong> - Aviso de Privacidad actualizado en Octubre 2025
                           <br />Cumple con LFPDPPP (México), RGPD (Europa) y CCPA (California, USA)
                        </small>
                     </div>

                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};

export default AvisoPrivacidadContent;
