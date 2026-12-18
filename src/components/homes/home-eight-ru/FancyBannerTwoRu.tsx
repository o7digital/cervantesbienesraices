import { CmsText } from "@/components/studio/SiteContent";
import Image from "next/image";
import fancyShape from "@/assets/images/shape/shape_30.svg";
import Link from "next/link";

const FancyBannerTwoRu = () => {
  return (
    <div className="fancy-banner-five position-relative z-1 pt-90 lg-pt-70 pb-110 lg-pb-70 mt-170 xl-mt-120" id="contact">
      <div className="container">
        <div className="row">
          <div className="col-xl-8 m-auto text-center">
            <div className="title-one mb-40 lg-mb-20">
              <CmsText as="h2" field="components.homes.home-eight-ru.FancyBannerTwoRu.h2.1" kind="seo" className="font-garamond fs-xl text-white">
                Есть вопрос? <br /> Свяжитесь с нами.
              </CmsText>
            </div>
            <CmsText as={Link} field="components.homes.home-eight-ru.FancyBannerTwoRu.Link.1" kind="text" linkField="components.homes.home-eight-ru.FancyBannerTwoRu.href.1" href="/contact" className="btn-nine text-uppercase">
              <span>Написать</span>
            </CmsText>
          </div>
        </div>
      </div>
      <Image src={fancyShape} alt="" className="lazy-img shapes shape_01" />
    </div>
  );
};

export default FancyBannerTwoRu;
