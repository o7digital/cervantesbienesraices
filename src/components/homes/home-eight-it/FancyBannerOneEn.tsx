import { CmsMedia, CmsText } from "@/components/studio/SiteContent";
import Image from "next/image";

const FancyBannerOneEn = () => {
  return (
    <div className="fancy-banner-nine mt-110 lg-mt-80">
      <div className="container container-large">
        <div className="row align-items-center">
          <div className="col-lg-4">
            <div className="d-flex align-items-center md-mb-30 gap-4 flex-wrap">
              <div className="profile-wrapper">
                <CmsMedia as={Image} field="components.homes.home-eight-it.FancyBannerOneEn.Image.1" kind="image" altField="components.homes.home-eight-it.FancyBannerOneEn.alt.1"
                  src="/assets/images/icon/fotojavier.png"
                  alt="Javier Cervantes"
                  width={260}
                  height={293}
                  className="profile-photo"
                  priority
                />
              </div>
              <div className="ps-3 text" style={{ width: "auto", flex: "1 1 240px" }}>
                <CmsText as="h6" field="components.homes.home-eight-it.FancyBannerOneEn.h6.1" kind="text" className="fs-22">Javier Cervantes</CmsText>
                <span className="fs-20">Founder & CEO di CERVANTES REAL ESTATE</span>
              </div>
            </div>
          </div>
          <div className="col-xxl-7 col-lg-8">
            <blockquote>&quot;Seguiamo un processo rigoroso per offrire le migliori opportunità ai nostri investitori.&quot;</blockquote>
          </div>
        </div>

        <div className="fact-wrapper d-flex flex-wrap mt-60 md-mt-40">
          <div className="fact-box">
              <div className="text-meta text-sm-start d-inline-block">
                <div className="numb">300</div>
                <span>Lotti di terreno analizzati</span>
              </div>
            </div>
            <div className="fact-box">
              <div className="text-meta text-sm-start d-inline-block">
                <div className="numb">0.2%</div>
                <span>Superata la prima valutazione</span>
              </div>
            </div>
            <div className="fact-box">
              <div className="text-meta text-sm-start d-inline-block">
                <div className="numb">15%</div>
                <span>Approvati dal comitato</span>
              </div>
            </div>
            <div className="fact-box">
              <div className="text-meta text-sm-start d-inline-block">
                <div className="numb">5%</div>
                <span>Acquisiti</span>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default FancyBannerOneEn;
