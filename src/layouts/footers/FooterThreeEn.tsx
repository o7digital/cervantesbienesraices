"use client"
import { CmsText } from "@/components/studio/SiteContent";
import Image from "next/image"
import Link from "next/link"

import footerLogo from "@/assets/images/logo/logo_06.svg"
import footerShape_1 from "@/assets/images/shape/shape_52.svg"

const FooterThreeEn = () => {
   return (
      <div className="footer-three">
         <div className="container container-large">
            <div className="bg-wrapper position-relative z-1">
               <div className="row">
                  <div className="col-xl-3 mb-40 lg-mb-60">
                     <div className="footer-intro pe-xxl-5 pe-xl-3">
                        <div className="logo mb-15">
                           <Link href="/en">
                              <Image src={footerLogo} alt="Cervantes Real Estate" />
                           </Link>
                        </div>
                        <CmsText as="p" field="layouts.footers.FooterThreeEn.p.1" kind="text" className="mb-45 lg-mb-30">
                           Cervantes Real Estate specializes in ranch sales throughout Mexico.<br />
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
                        <CmsText as="h5" field="layouts.footers.FooterThreeEn.h5.1" kind="text" className="footer-title">Newsletter</CmsText>
                        <CmsText as="p" field="layouts.footers.FooterThreeEn.p.2" kind="text" className="mb-20">Subscribe to receive important updates.</CmsText>
                        <div className="email-input-group d-flex">
                           <input type="email" placeholder="Enter your email" />
                           <CmsText as="button" field="layouts.footers.FooterThreeEn.button.1" kind="text" type="submit" className="btn-four fw-500 text-uppercase">Send</CmsText>
                        </div>
                        <div className="fs-14 mt-10">We only send relevant and valuable emails.</div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
         
         <div className="bottom-footer">
            <div className="container text-center">
               <CmsText as="p" field="layouts.footers.FooterThreeEn.p.3" kind="text" className="seo-footer">
                  luxury real estate Mexico City · professional real estate agency Mexico City · professional real estate advisory CDMX · professional property advisor Mexico City · selected homes for sale Mexico City · luxury apartments for sale Mexico City · exclusive properties in Mexico City · luxury real estate Polanco · selected apartments in Polanco · homes for sale Polanco CDMX · luxury properties in Condesa CDMX · selected apartments Condesa Mexico City · luxury real estate Roma Norte · properties in Valle de Bravo · properties in Cuernavaca Morelos · land and homes for developers in Valle de Bravo · best value homes in Valle de Bravo · best value homes in Cuernavaca · homes for developers in Cuernavaca · homes and land for developers in CDMX Mexico · professional property valuation Mexico City · real estate investment CDMX
               </CmsText>
               <CmsText as="p" field="layouts.footers.FooterThreeEn.p.4" kind="text" className="m-0">Copyright ©2025 CERVANTES REAL ESTATE. All rights reserved.</CmsText>
            </div>
         </div>
      </div>
   )
}

export default FooterThreeEn
