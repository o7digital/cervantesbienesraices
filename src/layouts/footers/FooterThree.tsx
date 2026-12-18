"use client"
import { CmsText } from "@/components/studio/SiteContent";
import Image from "next/image"
import Link from "next/link"

import footerLogo from "@/assets/images/logo/logo_06.svg"
import footerShape_1 from "@/assets/images/shape/shape_52.svg"

const FooterThree = () => {
   return (
      <div className="footer-three">
         <div className="container container-large">
            <div className="bg-wrapper position-relative z-1">
               <div className="row">
                  <div className="col-xl-3 mb-40 lg-mb-60">
                     <div className="footer-intro pe-xxl-5 pe-xl-3">
                        <div className="logo mb-15">
                           <Link href="/">
                              <Image src={footerLogo} alt="Cervantes Bienes Raíces" />
                           </Link>
                        </div>
                        <CmsText as="p" field="layouts.footers.FooterThree.p.1" kind="text" className="mb-45 lg-mb-30">
                           Cervantes Bienes Raíces se dedica a la venta de ranchos en México.<br />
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
                        <CmsText as="h5" field="layouts.footers.FooterThree.h5.1" kind="text" className="footer-title">Boletín</CmsText>
                        <CmsText as="p" field="layouts.footers.FooterThree.p.2" kind="text" className="mb-20">Suscríbete y recibe noticias importantes regularmente</CmsText>
                        <div className="email-input-group d-flex">
                           <input type="email" placeholder="Ingresa tu correo electrónico" />
                           <CmsText as="button" field="layouts.footers.FooterThree.button.1" kind="text" type="submit" className="btn-four fw-500 text-uppercase">Enviar</CmsText>
                        </div>
                        <div className="fs-14 mt-10">Solo enviamos correos interesantes y relevantes.</div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
         
         <div className="bottom-footer">
            <div className="container text-center">
               <CmsText as="p" field="layouts.footers.FooterThree.p.3" kind="text" className="seo-footer">
                  bienes raíces de lujo CDMX · inmobiliaria premium Ciudad de México · asesoría inmobiliaria profesional CDMX · venta de propiedades seleccionadas CDMX · compra de propiedades seleccionadas CDMX · casas en Ciudad de México · departamentos en venta CDMX · propiedades exclusivas CDMX · bienes raíces Polanco · inmobiliaria Polanco · departamentos en Polanco · propiedades de lujo Polanco · bienes raíces Condesa · departamentos Condesa CDMX · propiedades en venta Condesa CDMX · bienes raíces Roma Norte · departamentos Roma Norte CDMX · propiedades en Valle de Bravo · propiedades en Cuernavaca Morelos · terrenos y casas para desarrolladores en Valle de Bravo · mejores casas precio calidad en Valle de Bravo · mejores casas precio calidad en Cuernavaca · casas para desarrolladores en Cuernavaca · casas y terrenos para desarrolladores en CDMX México · valuación de propiedades seleccionadas CDMX · inversión inmobiliaria CDMX · consultor inmobiliario profesional Ciudad de México
               </CmsText>
               <CmsText as="p" field="layouts.footers.FooterThree.p.4" kind="text" className="m-0">Copyright ©2025 CERVANTES BIENES RAÍCES. Todos los derechos reservados.</CmsText>
            </div>
         </div>
      </div>
   )
}

export default FooterThree
