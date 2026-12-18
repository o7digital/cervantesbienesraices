import { CmsText } from "@/components/studio/SiteContent";
import Link from "next/link";

const AvisoPrivacidadContentFr = () => {
   return (
      <div className="simple-privacy-section py-5">
         <div className="container">
            <div className="row justify-content-center">
               <div className="col-lg-10">
                  <div className="privacy-content bg-white p-5 rounded shadow-sm">
                     
                     <div className="text-center mb-5" style={{marginTop: '120px'}}>
                        <CmsText as="h2" field="components.inner-pages.AvisoPrivacidadContentFr.h2.1" kind="seo" className="text-primary mb-3">Politique de Confidentialité</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentFr.p.1" kind="text" className="text-muted">Dernière mise à jour : Janvier 2025</CmsText>
                     </div>

                     <hr className="my-4" />

                     {/* Marco Legal */}
                     <section className="mb-5">
                        <div className="alert alert-info">
                           <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentFr.h6.1" kind="text" className="mb-3">Cette politique respecte :</CmsText>
                           <ul className="mb-0">
                              <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.1" kind="text">🇲🇽 Loi fédérale sur la protection des données personnelles détenues par des particuliers (LFPDPPP – Mexique)</CmsText>
                              <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.2" kind="text">🇪🇺 Règlement Général sur la Protection des Données (RGPD – Europe)</CmsText>
                              <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.3" kind="text">🇺🇸 California Consumer Privacy Act (CCPA – Californie, USA)</CmsText>
                           </ul>
                        </div>
                     </section>

                     {/* Responsable */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentFr.h4.1" kind="text" className="text-primary mb-3">Responsable du traitement des données</CmsText>
                        <div className="card border-light">
                           <div className="card-body">
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentFr.p.2" kind="text"><strong>Dénomination :</strong> FRANCISCO JAVIER CERVANTES COSTE</CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentFr.p.3" kind="text"><strong>RFC :</strong> CECF62091279A</CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentFr.p.4" kind="text"><strong>Adresse :</strong> Avenida Plutarcos Elias Calle No. 661, Interior 204-205<br />
                              Colonia Nueva Santa Anita, Iztacalco, C.P. 08210, Ciudad de México, México</CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentFr.p.5" kind="text"><strong>Téléphone :</strong> +52 55 8796 0451</CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentFr.p.6" kind="text"><strong>Email :</strong> info@cervantesbienesraices.com</CmsText>
                           </div>
                        </div>
                     </section>

                     {/* Finalidades */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentFr.h4.2" kind="text" className="text-primary mb-3">Finalité du traitement des données personnelles</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentFr.p.7" kind="text">Les données personnelles que vous fournissez seront utilisées aux fins principales suivantes :</CmsText>
                        <ul>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.4" kind="text">Vous contacter concernant les services immobiliers proposés</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.5" kind="text">Élaborer, gérer ou conclure des contrats de location, de vente ou d&apos;intermédiation</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.6" kind="text">Fournir des conseils personnalisés en matière d&apos;investissement, d&apos;achat ou de location de biens immobiliers</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.7" kind="text">Respecter les obligations légales, fiscales ou contractuelles découlant des opérations</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.8" kind="text">Maintenir à jour la base de données des clients, fournisseurs et collaborateurs</CmsText>
                        </ul>
                        
                        <div className="alert alert-warning">
                           <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentFr.h6.2" kind="text">Finalités secondaires (facultatives) :</CmsText>
                           <ul className="mb-0">
                              <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.9" kind="text">Envoi de bulletins d&apos;information, promotions ou informations commerciales</CmsText>
                              <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.10" kind="text">Évaluer la satisfaction client et améliorer la qualité du service</CmsText>
                           </ul>
                           <small className="text-muted">Si vous ne souhaitez pas que vos données soient utilisées à ces fins secondaires, vous pouvez l&apos;indiquer en envoyant un e-mail à <strong>privacidad@cervantesbienesraices.com</strong></small>
                        </div>
                     </section>

                     {/* Datos recabados */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentFr.h4.3" kind="text" className="text-primary mb-3">Données personnelles collectées</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentFr.p.8" kind="text">CERVANTES BIENES RAÍCES peut collecter les données personnelles suivantes :</CmsText>
                        <div className="row">
                           <div className="col-md-6">
                              <ul className="list-group list-group-flush">
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.11" kind="text" className="list-group-item">Identification : nom, prénoms, date de naissance, nationalité</CmsText>
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.12" kind="text" className="list-group-item">Contact : téléphone, adresse e-mail, adresse postale</CmsText>
                              </ul>
                           </div>
                           <div className="col-md-6">
                              <ul className="list-group list-group-flush">
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.13" kind="text" className="list-group-item">Données financières : informations bancaires ou fiscales</CmsText>
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.14" kind="text" className="list-group-item">Données patrimoniales : informations sur les biens immobiliers, contrats, actes</CmsText>
                              </ul>
                           </div>
                        </div>
                     </section>

                     {/* Transferencias */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentFr.h4.4" kind="text" className="text-primary mb-3">Transfert et stockage des données</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentFr.p.9" kind="text">Vos données personnelles <strong>ne seront pas transférées à des tiers</strong> sans votre consentement explicite, sauf dans les cas suivants :</CmsText>
                        <ul>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.15" kind="text">Autorités compétentes en application de la législation mexicaine</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.16" kind="text">Notaires, courtiers publics ou institutions financières participant aux opérations</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.17" kind="text">Plateformes technologiques contractées pour la gestion des clients et la sécurité de l&apos;information</CmsText>
                        </ul>
                        <div className="alert alert-success">
                           <i className="fa-solid fa-shield-alt me-2"></i>
                           Tous les tiers avec lesquels les données sont partagées respectent les normes de confidentialité établies par la LFPDPPP et le RGPD.
                        </div>
                     </section>

                     {/* Derechos ARCO */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentFr.h4.5" kind="text" className="text-primary mb-3">Droits ARCO (Accès, Rectification, Annulation et Opposition)</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentFr.p.10" kind="text">Vous avez le droit de :</CmsText>
                        
                        <div className="row">
                           <div className="col-md-3 mb-3">
                              <div className="card text-center h-100">
                                 <div className="card-body">
                                    <i className="fa-solid fa-eye fa-2x text-primary mb-2"></i>
                                    <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentFr.h6.3" kind="text">Accéder</CmsText>
                                    <small>À vos données personnelles</small>
                                 </div>
                              </div>
                           </div>
                           <div className="col-md-3 mb-3">
                              <div className="card text-center h-100">
                                 <div className="card-body">
                                    <i className="fa-solid fa-edit fa-2x text-success mb-2"></i>
                                    <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentFr.h6.4" kind="text">Rectifier</CmsText>
                                    <small>Données inexactes</small>
                                 </div>
                              </div>
                           </div>
                           <div className="col-md-3 mb-3">
                              <div className="card text-center h-100">
                                 <div className="card-body">
                                    <i className="fa-solid fa-trash fa-2x text-danger mb-2"></i>
                                    <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentFr.h6.5" kind="text">Annuler</CmsText>
                                    <small>Vos données</small>
                                 </div>
                              </div>
                           </div>
                           <div className="col-md-3 mb-3">
                              <div className="card text-center h-100">
                                 <div className="card-body">
                                    <i className="fa-solid fa-ban fa-2x text-warning mb-2"></i>
                                    <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentFr.h6.6" kind="text">S&apos;opposer</CmsText>
                                    <small>Au traitement</small>
                                 </div>
                              </div>
                           </div>
                        </div>

                        <div className="card border-primary">
                           <div className="card-body">
                              <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentFr.h6.7" kind="text">Pour exercer ces droits :</CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentFr.p.11" kind="text">Envoyez une demande à : <strong>privacidad@cervantesbienesraices.com</strong></CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentFr.p.12" kind="text">Votre demande doit contenir :</CmsText>
                              <ul>
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.18" kind="text">Nom complet et moyen de contact</CmsText>
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.19" kind="text">Documents attestant votre identité</CmsText>
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.20" kind="text">Description claire des données sur lesquelles vous souhaitez exercer vos droits</CmsText>
                              </ul>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentFr.p.13" kind="text" className="mb-0"><strong>Délai de réponse :</strong> 20 jours ouvrables. Efficacité : 15 jours ouvrables supplémentaires.</CmsText>
                           </div>
                        </div>

                        <div className="text-center mt-3">
                           <CmsText as={Link} field="components.inner-pages.AvisoPrivacidadContentFr.Link.1" kind="text" linkField="components.inner-pages.AvisoPrivacidadContentFr.href.1" href="/solicitud-arco" className="btn btn-primary btn-lg">
                              <i className="fa-solid fa-file-alt me-2"></i>
                              Exercer mes Droits ARCO
                           </CmsText>
                        </div>
                     </section>

                     {/* Seguridad */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentFr.h4.6" kind="text" className="text-primary mb-3">Mesures de sécurité</CmsText>
                        <div className="alert alert-success">
                           <i className="fa-solid fa-shield-alt me-2"></i>
                           <strong>CERVANTES BIENES RAÍCES</strong> met en œuvre les mesures administratives, techniques et physiques nécessaires pour protéger vos données personnelles contre les dommages, pertes, altérations, destructions ou utilisations non autorisées.
                        </div>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentFr.p.14" kind="text">Les données sont stockées dans des systèmes protégés par :</CmsText>
                        <ul>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.21" kind="text">Authentification sécurisée</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.22" kind="text">Chiffrement des données</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.23" kind="text">Protocoles HTTPS certifiés</CmsText>
                        </ul>
                     </section>

                     {/* Conservación */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentFr.h4.7" kind="text" className="text-primary mb-3">Conservation des données</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentFr.p.15" kind="text">Les données personnelles seront conservées le temps nécessaire pour réaliser les finalités décrites ci-dessus et conformément aux délais prévus par la législation applicable.</CmsText>
                     </section>

                     {/* Cumplimiento Internacional */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentFr.h4.8" kind="text" className="text-primary mb-3">Conformité internationale (RGPD / CCPA)</CmsText>
                        <div className="row">
                           <div className="col-md-6">
                              <div className="card border-primary h-100">
                                 <div className="card-header bg-primary text-white">
                                    🇪🇺 Union Européenne (RGPD)
                                 </div>
                                 <div className="card-body">
                                    <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentFr.p.16" kind="text">Si vous résidez dans l&apos;UE, nous traiterons vos données conformément à l&apos;article 6 du RGPD :</CmsText>
                                    <ul className="small">
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.24" kind="text">Consentement explicite</CmsText>
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.25" kind="text">Exécution d&apos;un contrat</CmsText>
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.26" kind="text">Respect d&apos;une obligation légale</CmsText>
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.27" kind="text">Intérêt légitime</CmsText>
                                    </ul>
                                 </div>
                              </div>
                           </div>
                           <div className="col-md-6">
                              <div className="card border-success h-100">
                                 <div className="card-header bg-success text-white">
                                    🇺🇸 Californie (CCPA)
                                 </div>
                                 <div className="card-body">
                                    <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentFr.p.17" kind="text">Les utilisateurs en Californie peuvent exercer leurs droits CCPA :</CmsText>
                                    <ul className="small">
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.28" kind="text">Droit de savoir</CmsText>
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.29" kind="text">Droit de supprimer</CmsText>
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentFr.li.30" kind="text">Droit de limiter l&apos;utilisation</CmsText>
                                    </ul>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </section>

                     {/* Cambios */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentFr.h4.9" kind="text" className="text-primary mb-3">Modifications de la Politique de Confidentialité</CmsText>
                        <div className="alert alert-warning">
                           <i className="fa-solid fa-exclamation-triangle me-2"></i>
                           Cette Politique peut être modifiée ou mise à jour à tout moment. Toute modification sera publiée sur :
                           <br /><strong>www.cervantesbienesraices.com/aviso-privacidad</strong>
                        </div>
                     </section>

                     {/* Contacto final */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentFr.h4.10" kind="text" className="text-primary mb-3">Contact confidentialité</CmsText>
                        <div className="card bg-light">
                           <div className="card-body">
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentFr.p.18" kind="text"><strong>Pour toute question ou demande liée à cette Politique :</strong></CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentFr.p.19" kind="text">
                                 <i className="fa-solid fa-user me-2 text-primary"></i>
                                 <strong>Responsable :</strong> Francisco Javier Cervantes Coste
                              </CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentFr.p.20" kind="text">
                                 <i className="fa-solid fa-envelope me-2 text-primary"></i>
                                 <strong>Email :</strong> privacidad@cervantesbienesraices.com
                              </CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentFr.p.21" kind="text">
                                 <i className="fa-solid fa-phone me-2 text-primary"></i>
                                 <strong>Téléphone :</strong> +52 55 8796 0451
                              </CmsText>
                           </div>
                        </div>
                     </section>

                     <hr />
                     
                     <div className="text-center text-muted">
                        <small>
                           <strong>CERVANTES BIENES RAÍCES</strong> - Politique de Confidentialité mise à jour en Octobre 2025
                           <br />Conforme à LFPDPPP (Mexique), RGPD (Europe) et CCPA (Californie, USA)
                        </small>
                     </div>

                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};

export default AvisoPrivacidadContentFr;
