import { CmsText } from "@/components/studio/SiteContent";
import Link from "next/link";

const AvisoPrivacidadContentIt = () => {
   return (
      <div className="simple-privacy-section py-5">
         <div className="container">
            <div className="row justify-content-center">
               <div className="col-lg-10">
                  <div className="privacy-content bg-white p-5 rounded shadow-sm">
                     
                     <div className="text-center mb-5" style={{marginTop: '120px'}}>
                        <CmsText as="h2" field="components.inner-pages.AvisoPrivacidadContentIt.h2.1" kind="seo" className="text-primary mb-3">Informativa sulla Privacy</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentIt.p.1" kind="text" className="text-muted">Ultimo aggiornamento: Gennaio 2025</CmsText>
                     </div>

                     <hr className="my-4" />

                     {/* Marco Legal */}
                     <section className="mb-5">
                        <div className="alert alert-info">
                           <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentIt.h6.1" kind="text" className="mb-3">Questa informativa è conforme a:</CmsText>
                           <ul className="mb-0">
                              <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.1" kind="text">🇲🇽 Legge Federale sulla Protezione dei Dati Personali in Possesso di Privati (LFPDPPP – Messico)</CmsText>
                              <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.2" kind="text">🇪🇺 Regolamento Generale sulla Protezione dei Dati (GDPR – Europa)</CmsText>
                              <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.3" kind="text">🇺🇸 California Consumer Privacy Act (CCPA – California, USA)</CmsText>
                           </ul>
                        </div>
                     </section>

                     {/* Responsable */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentIt.h4.1" kind="text" className="text-primary mb-3">Responsabile del trattamento dei dati</CmsText>
                        <div className="card border-light">
                           <div className="card-body">
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentIt.p.2" kind="text"><strong>Denominazione:</strong> FRANCISCO JAVIER CERVANTES COSTE</CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentIt.p.3" kind="text"><strong>RFC:</strong> CECF62091279A</CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentIt.p.4" kind="text"><strong>Indirizzo:</strong> Avenida Plutarcos Elias Calle No. 661, Interior 204-205<br />
                              Colonia Nueva Santa Anita, Iztacalco, C.P. 08210, Ciudad de México, México</CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentIt.p.5" kind="text"><strong>Telefono:</strong> +52 55 8796 0451</CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentIt.p.6" kind="text"><strong>Email:</strong> info@cervantesbienesraices.com</CmsText>
                           </div>
                        </div>
                     </section>

                     {/* Finalidades */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentIt.h4.2" kind="text" className="text-primary mb-3">Finalità del trattamento dei dati personali</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentIt.p.7" kind="text">I dati personali da Lei forniti saranno utilizzati per le seguenti finalità primarie:</CmsText>
                        <ul>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.4" kind="text">Contattarla in relazione ai servizi immobiliari offerti</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.5" kind="text">Elaborare, gestire o stipulare contratti di locazione, compravendita o intermediazione</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.6" kind="text">Fornire consulenza personalizzata in materia di investimento, compravendita o affitto di immobili</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.7" kind="text">Adempiere agli obblighi legali, fiscali o contrattuali derivanti dalle operazioni</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.8" kind="text">Mantenere aggiornata la base dati di clienti, fornitori e collaboratori</CmsText>
                        </ul>
                        
                        <div className="alert alert-warning">
                           <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentIt.h6.2" kind="text">Finalità secondarie (facoltative):</CmsText>
                           <ul className="mb-0">
                              <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.9" kind="text">Invio di newsletter, promozioni o informazioni commerciali</CmsText>
                              <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.10" kind="text">Valutare la soddisfazione del cliente e migliorare la qualità del servizio</CmsText>
                           </ul>
                           <small className="text-muted">Se non desidera che i Suoi dati siano utilizzati per queste finalità secondarie, può comunicarcelo inviando un&apos;email a <strong>privacidad@cervantesbienesraices.com</strong></small>
                        </div>
                     </section>

                     {/* Datos recabados */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentIt.h4.3" kind="text" className="text-primary mb-3">Dati personali raccolti</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentIt.p.8" kind="text">CERVANTES BIENES RAÍCES può raccogliere i seguenti dati personali:</CmsText>
                        <div className="row">
                           <div className="col-md-6">
                              <ul className="list-group list-group-flush">
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.11" kind="text" className="list-group-item">Identificazione: nome, cognomi, data di nascita, nazionalità</CmsText>
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.12" kind="text" className="list-group-item">Contatto: telefono, email, indirizzo</CmsText>
                              </ul>
                           </div>
                           <div className="col-md-6">
                              <ul className="list-group list-group-flush">
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.13" kind="text" className="list-group-item">Dati finanziari: informazioni bancarie o fiscali</CmsText>
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.14" kind="text" className="list-group-item">Dati patrimoniali: informazioni su immobili, contratti, atti</CmsText>
                              </ul>
                           </div>
                        </div>
                     </section>

                     {/* Transferencias */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentIt.h4.4" kind="text" className="text-primary mb-3">Trasferimento e archiviazione dei dati</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentIt.p.9" kind="text">I Suoi dati personali <strong>non saranno trasferiti a terzi</strong> senza il Suo consenso esplicito, salvo nei seguenti casi:</CmsText>
                        <ul>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.15" kind="text">Autorità competenti in adempimento della legislazione messicana</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.16" kind="text">Notai, mediatori pubblici o istituzioni finanziarie che partecipano alle operazioni</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.17" kind="text">Piattaforme tecnologiche contrattate per la gestione dei clienti e la sicurezza delle informazioni</CmsText>
                        </ul>
                        <div className="alert alert-success">
                           <i className="fa-solid fa-shield-alt me-2"></i>
                           Tutti i terzi con cui vengono condivisi i dati rispettano le norme di riservatezza stabilite dalla LFPDPPP e dal GDPR.
                        </div>
                     </section>

                     {/* Derechos ARCO */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentIt.h4.5" kind="text" className="text-primary mb-3">Diritti ARCO (Accesso, Rettifica, Cancellazione e Opposizione)</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentIt.p.10" kind="text">Lei ha il diritto di:</CmsText>
                        
                        <div className="row">
                           <div className="col-md-3 mb-3">
                              <div className="card text-center h-100">
                                 <div className="card-body">
                                    <i className="fa-solid fa-eye fa-2x text-primary mb-2"></i>
                                    <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentIt.h6.3" kind="text">Accedere</CmsText>
                                    <small>Ai Suoi dati personali</small>
                                 </div>
                              </div>
                           </div>
                           <div className="col-md-3 mb-3">
                              <div className="card text-center h-100">
                                 <div className="card-body">
                                    <i className="fa-solid fa-edit fa-2x text-success mb-2"></i>
                                    <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentIt.h6.4" kind="text">Rettificare</CmsText>
                                    <small>Dati inesatti</small>
                                 </div>
                              </div>
                           </div>
                           <div className="col-md-3 mb-3">
                              <div className="card text-center h-100">
                                 <div className="card-body">
                                    <i className="fa-solid fa-trash fa-2x text-danger mb-2"></i>
                                    <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentIt.h6.5" kind="text">Cancellare</CmsText>
                                    <small>I Suoi dati</small>
                                 </div>
                              </div>
                           </div>
                           <div className="col-md-3 mb-3">
                              <div className="card text-center h-100">
                                 <div className="card-body">
                                    <i className="fa-solid fa-ban fa-2x text-warning mb-2"></i>
                                    <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentIt.h6.6" kind="text">Opporsi</CmsText>
                                    <small>Al trattamento</small>
                                 </div>
                              </div>
                           </div>
                        </div>

                        <div className="card border-primary">
                           <div className="card-body">
                              <CmsText as="h6" field="components.inner-pages.AvisoPrivacidadContentIt.h6.7" kind="text">Per esercitare questi diritti:</CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentIt.p.11" kind="text">Invii una richiesta a: <strong>privacidad@cervantesbienesraices.com</strong></CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentIt.p.12" kind="text">La Sua richiesta deve contenere:</CmsText>
                              <ul>
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.18" kind="text">Nome completo e mezzo di contatto</CmsText>
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.19" kind="text">Documenti che attestino la Sua identità</CmsText>
                                 <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.20" kind="text">Descrizione chiara dei dati sui quali desidera esercitare i diritti</CmsText>
                              </ul>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentIt.p.13" kind="text" className="mb-0"><strong>Termine di risposta:</strong> 20 giorni lavorativi. Efficacia: 15 giorni lavorativi aggiuntivi.</CmsText>
                           </div>
                        </div>

                        <div className="text-center mt-3">
                           <CmsText as={Link} field="components.inner-pages.AvisoPrivacidadContentIt.Link.1" kind="text" linkField="components.inner-pages.AvisoPrivacidadContentIt.href.1" href="/solicitud-arco" className="btn btn-primary btn-lg">
                              <i className="fa-solid fa-file-alt me-2"></i>
                              Esercitare i miei Diritti ARCO
                           </CmsText>
                        </div>
                     </section>

                     {/* Seguridad */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentIt.h4.6" kind="text" className="text-primary mb-3">Misure di sicurezza</CmsText>
                        <div className="alert alert-success">
                           <i className="fa-solid fa-shield-alt me-2"></i>
                           <strong>CERVANTES BIENES RAÍCES</strong> implementa le misure amministrative, tecniche e fisiche necessarie per proteggere i Suoi dati personali da danni, perdite, alterazioni, distruzioni o usi non autorizzati.
                        </div>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentIt.p.14" kind="text">I dati sono archiviati in sistemi protetti mediante:</CmsText>
                        <ul>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.21" kind="text">Autenticazione sicura</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.22" kind="text">Crittografia dei dati</CmsText>
                           <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.23" kind="text">Protocolli HTTPS certificati</CmsText>
                        </ul>
                     </section>

                     {/* Conservación */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentIt.h4.7" kind="text" className="text-primary mb-3">Conservazione dei dati</CmsText>
                        <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentIt.p.15" kind="text">I dati personali saranno conservati per il tempo necessario a soddisfare le finalità sopra descritte e in conformità ai termini previsti dalla legislazione applicabile.</CmsText>
                     </section>

                     {/* Cumplimiento Internacional */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentIt.h4.8" kind="text" className="text-primary mb-3">Conformità internazionale (GDPR / CCPA)</CmsText>
                        <div className="row">
                           <div className="col-md-6">
                              <div className="card border-primary h-100">
                                 <div className="card-header bg-primary text-white">
                                    🇪🇺 Unione Europea (GDPR)
                                 </div>
                                 <div className="card-body">
                                    <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentIt.p.16" kind="text">Se Lei risiede nell&apos;UE, tratteremo i Suoi dati conformemente all&apos;articolo 6 del GDPR:</CmsText>
                                    <ul className="small">
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.24" kind="text">Consenso esplicito</CmsText>
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.25" kind="text">Esecuzione di un contratto</CmsText>
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.26" kind="text">Adempimento di un obbligo legale</CmsText>
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.27" kind="text">Interesse legittimo</CmsText>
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
                                    <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentIt.p.17" kind="text">Gli utenti in California possono esercitare i diritti CCPA:</CmsText>
                                    <ul className="small">
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.28" kind="text">Diritto di sapere</CmsText>
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.29" kind="text">Diritto di eliminare</CmsText>
                                       <CmsText as="li" field="components.inner-pages.AvisoPrivacidadContentIt.li.30" kind="text">Diritto di limitare l&apos;uso</CmsText>
                                    </ul>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </section>

                     {/* Cambios */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentIt.h4.9" kind="text" className="text-primary mb-3">Modifiche all&apos;Informativa sulla Privacy</CmsText>
                        <div className="alert alert-warning">
                           <i className="fa-solid fa-exclamation-triangle me-2"></i>
                           Questa Informativa può essere modificata o aggiornata in qualsiasi momento. Qualsiasi modifica sarà pubblicata su:
                           <br /><strong>www.cervantesbienesraices.com/aviso-privacidad</strong>
                        </div>
                     </section>

                     {/* Contacto final */}
                     <section className="mb-5">
                        <CmsText as="h4" field="components.inner-pages.AvisoPrivacidadContentIt.h4.10" kind="text" className="text-primary mb-3">Contatto privacy</CmsText>
                        <div className="card bg-light">
                           <div className="card-body">
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentIt.p.18" kind="text"><strong>Per qualsiasi domanda o richiesta relativa a questa Informativa:</strong></CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentIt.p.19" kind="text">
                                 <i className="fa-solid fa-user me-2 text-primary"></i>
                                 <strong>Responsabile:</strong> Francisco Javier Cervantes Coste
                              </CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentIt.p.20" kind="text">
                                 <i className="fa-solid fa-envelope me-2 text-primary"></i>
                                 <strong>Email:</strong> privacidad@cervantesbienesraices.com
                              </CmsText>
                              <CmsText as="p" field="components.inner-pages.AvisoPrivacidadContentIt.p.21" kind="text">
                                 <i className="fa-solid fa-phone me-2 text-primary"></i>
                                 <strong>Telefono:</strong> +52 55 8796 0451
                              </CmsText>
                           </div>
                        </div>
                     </section>

                     <hr />
                     
                     <div className="text-center text-muted">
                        <small>
                           <strong>CERVANTES BIENES RAÍCES</strong> - Informativa sulla Privacy aggiornata in Ottobre 2025
                           <br />Conforme a LFPDPPP (Messico), GDPR (Europa) e CCPA (California, USA)
                        </small>
                     </div>

                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};

export default AvisoPrivacidadContentIt;
