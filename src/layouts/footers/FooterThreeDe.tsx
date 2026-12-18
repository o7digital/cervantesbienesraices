"use client"
import { CmsText } from "@/components/studio/SiteContent";
import Image from "next/image"
import Link from "next/link"

import footerLogo from "@/assets/images/logo/logo_06.svg"
import footerShape_1 from "@/assets/images/shape/shape_52.svg"

const FooterThreeDe = () => {
   return (
      <div className="footer-three">
         <div className="container container-large">
            <div className="bg-wrapper position-relative z-1">
               <div className="row">
                  <div className="col-xl-3 mb-40 lg-mb-60">
                     <div className="footer-intro pe-xxl-5 pe-xl-3">
                        <div className="logo mb-15">
                           <Link href="/de">
                              <Image src={footerLogo} alt="Cervantes Real Estate" />
                           </Link>
                        </div>
                        <CmsText as="p" field="layouts.footers.FooterThreeDe.p.1" kind="text" className="mb-45 lg-mb-30">
                           Cervantes Real Estate ist auf den Verkauf von Ranches in Mexiko spezialisiert.<br />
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
                        <CmsText as="h5" field="layouts.footers.FooterThreeDe.h5.1" kind="text" className="footer-title">Newsletter</CmsText>
                        <CmsText as="p" field="layouts.footers.FooterThreeDe.p.2" kind="text" className="mb-20">Abonnieren Sie, um wichtige Updates zu erhalten.</CmsText>
                        <div className="email-input-group d-flex">
                           <input type="email" placeholder="E-Mail eingeben" />
                           <CmsText as="button" field="layouts.footers.FooterThreeDe.button.1" kind="text" type="submit" className="btn-four fw-500 text-uppercase">Senden</CmsText>
                        </div>
                        <div className="fs-14 mt-10">Wir versenden nur relevante und wertvolle Informationen.</div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
         
         <div className="bottom-footer">
            <div className="container text-center">
               <CmsText as="p" field="layouts.footers.FooterThreeDe.p.3" kind="text" className="seo-footer">
                  Luxusimmobilien Mexiko-Stadt · professionelle Immobilienagentur Mexiko-Stadt · professionelle Immobilienberatung CDMX · professionelle Immobilienberater Mexiko-Stadt · Immobilien kaufen CDMX · Luxuswohnungen kaufen Mexiko-Stadt · exklusive Immobilien in Mexiko-Stadt · Luxusimmobilien Polanco · ausgewählte Wohnungen Polanco · Häuser kaufen Polanco CDMX · Immobilien Condesa CDMX · Luxuswohnungen Condesa · Luxusimmobilien Roma Norte · Immobilien in Valle de Bravo · Immobilien in Cuernavaca Morelos · Grundstücke und Häuser für Bauträger in Valle de Bravo · beste Häuser Preis-Leistung in Valle de Bravo · beste Häuser Preis-Leistung in Cuernavaca · Häuser für Bauträger in Cuernavaca · Häuser und Grundstücke für Bauträger in CDMX Mexiko · professionelle Immobilienbewertung CDMX · Immobilieninvestment Mexiko-Stadt
               </CmsText>
               <CmsText as="p" field="layouts.footers.FooterThreeDe.p.4" kind="text" className="m-0">Copyright ©2025 CERVANTES REAL ESTATE. Alle Rechte vorbehalten.</CmsText>
            </div>
         </div>
      </div>
   )
}

export default FooterThreeDe
