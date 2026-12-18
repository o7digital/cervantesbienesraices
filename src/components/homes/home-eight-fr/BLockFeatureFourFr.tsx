"use client"
import { CmsText } from "@/components/studio/SiteContent";
import Image from "next/image"

import titleShape from "@/assets/images/shape/title_shape_06.svg";
import featureThumb from "@/assets/images/assets/screen_12.png";
import Link from "next/link";

const BLockFeatureFourFr = () => {
   return (
      <div className="block-feature-four mt-170 xl-mt-130 md-mt-40">
         <div className="container">
            <div className="row">
               <div className="col-lg-6 d-flex order-lg-last">
                  <div className="ps-xxl-5 ms-xl-4 pt-100 xl-pt-80 pb-45 w-100 h-100 wow fadeInRight">
                     <div className="title-one mb-60 lg-mb-40">
                        <div className="upper-title">ÉVALUATIONS</div>
                        <h3>Évaluations <span>réalisées<Image src={titleShape} alt="" className="lazy-img" /></span> pour votre propriété.</h3>
                        <CmsText as="p" field="components.homes.home-eight-fr.BLockFeatureFourFr.p.1" kind="text" className="fs-24 color-dark">Obtenez une évaluation précise et accédez au marché immobilier en toute confiance.</CmsText>
                     </div>
                     <form onSubmit={(e) => e.preventDefault()} className="me-xl-4">
                        <input type="email" placeholder="Votre adresse e-mail..." />
                        <CmsText as="button" field="components.homes.home-eight-fr.BLockFeatureFourFr.button.1" kind="text">Découvrir</CmsText>
                     </form>
                     <div className="fs-16 mt-10 opacity-75">*Pour des informations précises, veuillez <CmsText as={Link} field="components.homes.home-eight-fr.BLockFeatureFourFr.Link.1" kind="text" linkField="components.homes.home-eight-fr.BLockFeatureFourFr.href.1" href="/fr/contact" className="fst-italic color-dark text-decoration-underline">nous contacter.</CmsText></div>
                  </div>
               </div>

               <div className="col-lg-6 d-flex">
                  <div className="img-gallery position-relative z-1 w-100 h-100 me-lg-5 wow fadeInLeft">
                     <div className="img-bg" style={{ backgroundImage: `url(/assets/images/media/img_11.jpg)` }}></div>
                     <div className="card-one">
                        <div className="text text-center z-1">
                           <CmsText as="h6" field="components.homes.home-eight-fr.BLockFeatureFourFr.h6.1" kind="text">Votre évaluation à partir de :</CmsText>
                           <CmsText as="h3" field="components.homes.home-eight-fr.BLockFeatureFourFr.h3.1" kind="text">$2,900.00</CmsText>
                        </div>
                        <Image src={featureThumb} alt="" className="lazy-img w-100" />
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   )
}

export default BLockFeatureFourFr
