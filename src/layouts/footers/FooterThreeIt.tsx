"use client"
import { CmsText } from "@/components/studio/SiteContent";
import Image from "next/image"
import Link from "next/link"

import footerLogo from "@/assets/images/logo/logo_06.svg"
import footerShape_1 from "@/assets/images/shape/shape_52.svg"

const FooterThreeIt = () => {
   return (
      <div className="footer-three">
         <div className="container container-large">
            <div className="bg-wrapper position-relative z-1">
               <div className="row">
                  <div className="col-xl-3 mb-40 lg-mb-60">
                     <div className="footer-intro pe-xxl-5 pe-xl-3">
                        <div className="logo mb-15">
                           <Link href="/it">
                              <Image src={footerLogo} alt="Cervantes Immobiliare" />
                           </Link>
                        </div>
                        <CmsText as="p" field="layouts.footers.FooterThreeIt.p.1" kind="text" className="mb-45 lg-mb-30">
                           Cervantes Immobiliare è specializzata nella vendita di ranch in Messico.<br />
                           Cerrada de Bezares 133, Col. Lomas de Bezares, <br />
                           CP 11910, Miguel Hidalgo, CDMX.
                        </CmsText>
                        <ul className="style-none d-flex align-items-center social-icon">
                           <li><Link href="#"><i className="fa-brands fa-facebook-f"></i></Link></li>
                           <li><Link href="#"><i className="fa-brands fa-instagram"></i></Link></li>
                           <li><Link href="#"><i className="fa-brands fa-linkedin-in"></i></Link></li>
                        </ul>
                        <Image src={footerShape_1} alt="" className="lazy-img ms-auto d-none d-xl-block" />
                     </div>
                  </div>

                  <div className="col-xl-3 col-lg-4 col-md-6 mb-30">
                     <div className="footer-nav">
                        <CmsText as="h5" field="layouts.footers.FooterThreeIt.h5.1" kind="text" className="footer-title">Newsletter</CmsText>
                        <CmsText as="p" field="layouts.footers.FooterThreeIt.p.2" kind="text" className="mb-20">Iscriviti per ricevere aggiornamenti importanti.</CmsText>
                        <div className="email-input-group d-flex">
                           <input type="email" placeholder="Inserisci la tua email" />
                           <CmsText as="button" field="layouts.footers.FooterThreeIt.button.1" kind="text" type="submit" className="btn-four fw-500 text-uppercase">Invia</CmsText>
                        </div>
                        <div className="fs-14 mt-10">Inviamo solo email rilevanti e di valore.</div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
         
         <div className="bottom-footer">
            <div className="container text-center">
               <CmsText as="p" field="layouts.footers.FooterThreeIt.p.3" kind="text" className="seo-footer">
                  immobili di lusso Città del Messico · agenzia immobiliare professionale Città del Messico · consulenza immobiliare professionale CDMX · consulente immobiliare professionale Città del Messico · proprietà in vendita CDMX · appartamenti di lusso Città del Messico · immobili esclusivi a Città del Messico · immobili di lusso Polanco · appartamenti selezionati Polanco · case in vendita Polanco CDMX · immobili selezionati Condesa CDMX · appartamenti di lusso Condesa · immobili di lusso Roma Norte · proprietà a Valle de Bravo · proprietà a Cuernavaca Morelos · terreni e case per sviluppatori a Valle de Bravo · migliori case qualità prezzo a Valle de Bravo · migliori case qualità prezzo a Cuernavaca · case per sviluppatori a Cuernavaca · case e terreni per sviluppatori a CDMX Messico · valutazione immobiliare professionale CDMX · investimento immobiliare Città del Messico
               </CmsText>
               <CmsText as="p" field="layouts.footers.FooterThreeIt.p.4" kind="text" className="m-0">Copyright ©2025 CERVANTES IMMOBILIARE. Tutti i diritti riservati.</CmsText>
            </div>
         </div>
      </div>
   )
}

export default FooterThreeIt
