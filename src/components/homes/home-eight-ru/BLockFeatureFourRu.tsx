"use client"
import { CmsText } from "@/components/studio/SiteContent";
import Image from "next/image"

import titleShape from "@/assets/images/shape/title_shape_06.svg";
import featureThumb from "@/assets/images/assets/screen_12.png";
import Link from "next/link";

const BLockFeatureFourRu = () => {
   return (
      <div className="block-feature-four mt-170 xl-mt-130 md-mt-40">
         <div className="container">
            <div className="row">
               <div className="col-lg-6 d-flex order-lg-last">
                  <div className="ps-xxl-5 ms-xl-4 pt-100 xl-pt-80 pb-45 w-100 h-100 wow fadeInRight">
                     <div className="title-one mb-60 lg-mb-40">
                        <div className="upper-title">ОЦЕНКА</div>
                        <h3>Оценка <span>недвижимости<Image src={titleShape} alt="" className="lazy-img" /></span> для вашего объекта.</h3>
                        <CmsText as="p" field="components.homes.home-eight-ru.BLockFeatureFourRu.p.1" kind="text" className="fs-24 color-dark">Получите точную оценку и выходите на рынок недвижимости уверенно.</CmsText>
                     </div>
                     <form onSubmit={(e) => e.preventDefault()} className="me-xl-4">
                        <input type="email" placeholder="Ваш email..." />
                        <CmsText as="button" field="components.homes.home-eight-ru.BLockFeatureFourRu.button.1" kind="text">Узнать</CmsText>
                     </form>
                     <div className="fs-16 mt-10 opacity-75">*Для получения точной информации <CmsText as={Link} field="components.homes.home-eight-ru.BLockFeatureFourRu.Link.1" kind="text" linkField="components.homes.home-eight-ru.BLockFeatureFourRu.href.1" href="/contact" className="fst-italic color-dark text-decoration-underline">свяжитесь с нами.</CmsText></div>
                  </div>
               </div>

               <div className="col-lg-6 d-flex">
                  <div className="img-gallery position-relative z-1 w-100 h-100 me-lg-5 wow fadeInLeft">
                     <div className="img-bg" style={{ backgroundImage: `url(/assets/images/media/img_11.jpg)` }}></div>
                     <div className="card-one">
                        <div className="text text-center z-1">
                           <CmsText as="h6" field="components.homes.home-eight-ru.BLockFeatureFourRu.h6.1" kind="text">Ваша оценка от:</CmsText>
                           <CmsText as="h3" field="components.homes.home-eight-ru.BLockFeatureFourRu.h3.1" kind="text">$2,900.00</CmsText>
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

export default BLockFeatureFourRu
