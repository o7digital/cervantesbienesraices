import { CmsText } from "@/components/studio/SiteContent";
import Link from "next/link";

const AvisoPrivacidadContentEn = () => {
   return (
      <div className="simple-privacy-section py-5">
         <div className="container">
            <div className="row justify-content-center">
               <div className="col-lg-10">
                  <div className="privacy-content bg-white p-5 rounded shadow-sm">
                     
                     <div className="text-center mb-5" style={{marginTop: '120px'}}>
                        <CmsText as="h2" field="components.inner-pages.AvisoPrivacidadContentEn.h2.1" kind="seo" className="text-primary mb-3">Privacy Policy</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentEn.p.1" kind="text" className="text-muted">Last updated: January 2025</CmsText>
                     </div>

                     <hr className="my-4" />

                     {/* Legal Framework */}
                     <section className="mb-5">
                        <div className="alert alert-info">
                           <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentEn.h6.1" kind="text" className="mb-3">This policy complies with:</CmsText>
                           <ul className="mb-0">
                              <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.1" kind="text">🇲🇽 Federal Law on Protection of Personal Data Held by Private Parties (LFPDPPP – Mexico)</CmsText>
                              <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.2" kind="text">🇪🇺 General Data Protection Regulation (GDPR – Europe)</CmsText>
                              <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.3" kind="text">🇺🇸 California Consumer Privacy Act (CCPA – California, USA)</CmsText>
                           </ul>
                        </div>
                     </section>

                     {/* Data Controller */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentEn.h4.1" kind="text" className="text-primary mb-3">Data Controller</CmsText>
                        <div className="card border-light">
                           <div className="card-body">
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentEn.p.2" kind="text"><strong>Name:</strong> FRANCISCO JAVIER CERVANTES COSTE</CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentEn.p.3" kind="text"><strong>RFC:</strong> CECF62091279A</CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentEn.p.4" kind="text"><strong>Address:</strong> Avenida Plutarcos Elias Calle No. 661, Interior 204-205<br />
                              Colonia Nueva Santa Anita, Iztacalco, C.P. 08210, Ciudad de México, México</CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentEn.p.5" kind="text"><strong>Phone:</strong> +52 55 8796 0451</CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentEn.p.6" kind="text"><strong>Email:</strong> info@cervantesbienesraices.com</CmsText>
                           </div>
                        </div>
                     </section>

                     {/* Purpose */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentEn.h4.2" kind="text" className="text-primary mb-3">Purpose of Personal Data Processing</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentEn.p.7" kind="text">The personal data you provide will be used for the following primary purposes:</CmsText>
                        <ul>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.4" kind="text">Contact you regarding the real estate services offered</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.5" kind="text">Prepare, manage, or execute lease, purchase, or intermediation contracts</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.6" kind="text">Provide personalized advice on investment, purchase, or rental of properties</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.7" kind="text">Fulfill legal, tax, or contractual obligations arising from operations</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.8" kind="text">Maintain an updated database of clients, suppliers, and collaborators</CmsText>
                        </ul>
                        
                        <div className="alert alert-warning">
                           <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentEn.h6.2" kind="text">Secondary purposes (optional):</CmsText>
                           <ul className="mb-0">
                              <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.9" kind="text">Sending newsletters, promotions, or commercial information</CmsText>
                              <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.10" kind="text">Evaluate customer satisfaction and improve service quality</CmsText>
                           </ul>
                           <small className="text-muted">If you do not wish your data to be used for these secondary purposes, you may express this by sending an email to <strong>privacidad@cervantesbienesraices.com</strong></small>
                        </div>
                     </section>

                     {/* Data Collected */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentEn.h4.3" kind="text" className="text-primary mb-3">Personal Data Collected</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentEn.p.8" kind="text">CERVANTES BIENES RAÍCES may collect the following personal data:</CmsText>
                        <div className="row">
                           <div className="col-md-6">
                              <ul className="list-group list-group-flush">
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.11" kind="text" className="list-group-item">Identification: name, surname, date of birth, nationality</CmsText>
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.12" kind="text" className="list-group-item">Contact: phone, email, address</CmsText>
                              </ul>
                           </div>
                           <div className="col-md-6">
                              <ul className="list-group list-group-flush">
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.13" kind="text" className="list-group-item">Financial data: banking or tax information</CmsText>
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.14" kind="text" className="list-group-item">Patrimonial data: information about properties, contracts, deeds</CmsText>
                              </ul>
                           </div>
                        </div>
                     </section>

                     {/* Transfers */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentEn.h4.4" kind="text" className="text-primary mb-3">Transfer and Storage of Data</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentEn.p.9" kind="text">Your personal data <strong>will not be transferred to third parties</strong> without your express consent, except in the following cases:</CmsText>
                        <ul>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.15" kind="text">Competent authorities in compliance with Mexican legislation</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.16" kind="text">Notaries, public brokers, or financial institutions participating in operations</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.17" kind="text">Technology platforms contracted for customer management and information security</CmsText>
                        </ul>
                        <div className="alert alert-success">
                           <i className="fa-solid fa-shield-alt me-2"></i>
                           All third parties with whom data is shared comply with confidentiality standards established by LFPDPPP and GDPR.
                        </div>
                     </section>

                     {/* ARCO Rights */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentEn.h4.5" kind="text" className="text-primary mb-3">ARCO Rights (Access, Rectification, Cancellation, and Opposition)</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentEn.p.10" kind="text">You have the right to:</CmsText>
                        
                        <div className="row">
                           <div className="col-md-3 mb-3">
                              <div className="card text-center h-100">
                                 <div className="card-body">
                                    <i className="fa-solid fa-eye fa-2x text-primary mb-2"></i>
                                    <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentEn.h6.3" kind="text">Access</CmsText>
                                    <small>Your personal data</small>
                                 </div>
                              </div>
                           </div>
                           <div className="col-md-3 mb-3">
                              <div className="card text-center h-100">
                                 <div className="card-body">
                                    <i className="fa-solid fa-edit fa-2x text-success mb-2"></i>
                                    <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentEn.h6.4" kind="text">Rectify</CmsText>
                                    <small>Inaccurate data</small>
                                 </div>
                              </div>
                           </div>
                           <div className="col-md-3 mb-3">
                              <div className="card text-center h-100">
                                 <div className="card-body">
                                    <i className="fa-solid fa-trash fa-2x text-danger mb-2"></i>
                                    <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentEn.h6.5" kind="text">Cancel</CmsText>
                                    <small>Your data</small>
                                 </div>
                              </div>
                           </div>
                           <div className="col-md-3 mb-3">
                              <div className="card text-center h-100">
                                 <div className="card-body">
                                    <i className="fa-solid fa-ban fa-2x text-warning mb-2"></i>
                                    <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentEn.h6.6" kind="text">Object</CmsText>
                                    <small>To processing</small>
                                 </div>
                              </div>
                           </div>
                        </div>

                        <div className="card border-primary">
                           <div className="card-body">
                              <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentEn.h6.7" kind="text">To exercise these rights:</CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentEn.p.11" kind="text">Send a request to: <strong>privacidad@cervantesbienesraices.com</strong></CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentEn.p.12" kind="text">Your request must contain:</CmsText>
                              <ul>
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.18" kind="text">Full name and contact information</CmsText>
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.19" kind="text">Documents proving your identity</CmsText>
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.20" kind="text">Clear description of the data on which you wish to exercise rights</CmsText>
                              </ul>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentEn.p.13" kind="text" className="mb-0"><strong>Response time:</strong> 20 business days. Effectiveness: 15 additional business days.</CmsText>
                           </div>
                        </div>

                        <div className="text-center mt-3">
                           <CmsText as={Link} field="components.inner-pages.AvisoPrivacidadContentEn.Link.1" kind="text" linkField="components.inner-pages.AvisoPrivacidadContentEn.href.1" href="/solicitud-arco" className="btn btn-primary btn-lg">
                              <i className="fa-solid fa-file-alt me-2"></i>
                              Exercise My ARCO Rights
                           </CmsText>
                        </div>
                     </section>

                     {/* Security */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentEn.h4.6" kind="text" className="text-primary mb-3">Security Measures</CmsText>
                        <div className="alert alert-success">
                           <i className="fa-solid fa-shield-alt me-2"></i>
                           <strong>CERVANTES BIENES RAÍCES</strong> implements necessary administrative, technical, and physical measures to protect your personal data against damage, loss, alteration, destruction, or unauthorized use.
                        </div>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentEn.p.14" kind="text">Data is stored in systems protected by:</CmsText>
                        <ul>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.21" kind="text">Secure authentication</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.22" kind="text">Data encryption</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.23" kind="text">Certified HTTPS protocols</CmsText>
                        </ul>
                     </section>

                     {/* Data Retention */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentEn.h4.7" kind="text" className="text-primary mb-3">Data Retention</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentEn.p.15" kind="text">Personal data will be retained for the time necessary to fulfill the purposes described above and in accordance with the periods provided by applicable legislation.</CmsText>
                     </section>

                     {/* International Compliance */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentEn.h4.8" kind="text" className="text-primary mb-3">International Compliance (GDPR / CCPA)</CmsText>
                        <div className="row">
                           <div className="col-md-6">
                              <div className="card border-primary h-100">
                                 <div className="card-header bg-primary text-white">
                                    🇪🇺 European Union (GDPR)
                                 </div>
                                 <div className="card-body">
                                    <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentEn.p.16" kind="text">If you reside in the EU, we will process your data in accordance with Article 6 of GDPR:</CmsText>
                                    <ul className="small">
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.24" kind="text">Explicit consent</CmsText>
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.25" kind="text">Contract execution</CmsText>
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.26" kind="text">Legal compliance</CmsText>
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.27" kind="text">Legitimate interest</CmsText>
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
                                    <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentEn.p.17" kind="text">Users in California can exercise CCPA rights:</CmsText>
                                    <ul className="small">
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.28" kind="text">Right to know</CmsText>
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.29" kind="text">Right to delete</CmsText>
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentEn.li.30" kind="text">Right to limit use</CmsText>
                                    </ul>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </section>

                     {/* Changes */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentEn.h4.9" kind="text" className="text-primary mb-3">Changes to the Privacy Policy</CmsText>
                        <div className="alert alert-warning">
                           <i className="fa-solid fa-exclamation-triangle me-2"></i>
                           This Policy may be modified or updated at any time. Any changes will be published at:
                           <br /><strong>www.cervantesbienesraices.com/aviso-privacidad</strong>
                        </div>
                     </section>

                     {/* Privacy Contact */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentEn.h4.10" kind="text" className="text-primary mb-3">Privacy Contact</CmsText>
                        <div className="card bg-light">
                           <div className="card-body">
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentEn.p.18" kind="text"><strong>For any questions or requests related to this Policy:</strong></CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentEn.p.19" kind="text">
                                 <i className="fa-solid fa-user me-2 text-primary"></i>
                                 <strong>Controller:</strong> Francisco Javier Cervantes Coste
                              </CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentEn.p.20" kind="text">
                                 <i className="fa-solid fa-envelope me-2 text-primary"></i>
                                 <strong>Email:</strong> privacidad@cervantesbienesraices.com
                              </CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentEn.p.21" kind="text">
                                 <i className="fa-solid fa-phone me-2 text-primary"></i>
                                 <strong>Phone:</strong> +52 55 8796 0451
                              </CmsText>
                           </div>
                        </div>
                     </section>

                     <hr />
                     
                     <div className="text-center text-muted">
                        <small>
                           <strong>CERVANTES BIENES RAÍCES</strong> - Privacy Policy updated in October 2025
                           <br />Complies with LFPDPPP (Mexico), GDPR (Europe), and CCPA (California, USA)
                        </small>
                     </div>

                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};

export default AvisoPrivacidadContentEn;
