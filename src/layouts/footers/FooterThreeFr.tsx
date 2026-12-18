"use client"
import { CmsText } from "@/components/studio/SiteContent";
import Image from "next/image"
import Link from "next/link"

import footerLogo from "@/assets/images/logo/logo_06.svg"
import footerShape_1 from "@/assets/images/shape/shape_52.svg"

const FooterThreeFr = () => {
   return (
      <div className="footer-three">
         <div className="container container-large">
            <div className="bg-wrapper position-relative z-1">
               <div className="row">
                  <div className="col-xl-3 mb-40 lg-mb-60">
                     <div className="footer-intro pe-xxl-5 pe-xl-3">
                        <div className="logo mb-15">
                           <Link href="/fr">
                              <Image src={footerLogo} alt="Cervantes Immobilier" />
                           </Link>
                        </div>
                        <CmsText as="p" field="layouts.footers.FooterThreeFr.p.1" kind="text" className="mb-45 lg-mb-30">
                           Cervantes Immobilier est spécialisé dans la vente de ranchs au Mexique.<br />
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
                        <CmsText as="h5" field="layouts.footers.FooterThreeFr.h5.1" kind="text" className="footer-title">Newsletter</CmsText>
                        <CmsText as="p" field="layouts.footers.FooterThreeFr.p.2" kind="text" className="mb-20">Abonnez-vous pour recevoir les mises à jour importantes.</CmsText>
                        <div className="email-input-group d-flex">
                           <input type="email" placeholder="Entrez votre email" />
                           <CmsText as="button" field="layouts.footers.FooterThreeFr.button.1" kind="text" type="submit" className="btn-four fw-500 text-uppercase">Envoyer</CmsText>
                        </div>
                        <div className="fs-14 mt-10">Nous envoyons uniquement des emails pertinents et de qualité.</div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
         
         <div className="bottom-footer">
            <div className="container text-center">
               <CmsText as="p" field="layouts.footers.FooterThreeFr.p.3" kind="text" className="seo-footer">
                  immobilier de luxe Mexico · agence immobilière professionnelle Mexico · conseil immobilier professionnel CDMX · conseiller immobilier professionnel Mexico · propriétés à vendre Mexico · appartements haut de gamme à Mexico · biens exclusifs à Mexico · immobilier de luxe Polanco · appartements sélectionnés Polanco · maisons à vendre Polanco CDMX · immobilier résidentiel Condesa CDMX · appartements haut de gamme Condesa · immobilier de luxe Roma Norte · propriétés à Valle de Bravo · propriétés à Cuernavaca Morelos · terrains et maisons pour promoteurs à Valle de Bravo · meilleures maisons rapport qualité prix à Valle de Bravo · meilleures maisons rapport qualité prix à Cuernavaca · maisons pour promoteurs à Cuernavaca · maisons et terrains pour promoteurs à CDMX Mexique · évaluation immobilière professionnelle Mexico · investissement immobilier résidentiel CDMX
               </CmsText>
               <CmsText as="p" field="layouts.footers.FooterThreeFr.p.4" kind="text" className="m-0">Copyright ©2025 CERVANTES IMMOBILIER. Tous droits réservés.</CmsText>
            </div>
         </div>
      </div>
   )
}

export default FooterThreeFr
