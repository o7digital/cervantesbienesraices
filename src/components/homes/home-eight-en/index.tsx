import { CmsEditorialVideo } from "@/components/studio/SiteContent";
import HeaderFive from "@/layouts/headers/HeaderFive";
import HeroEn from "./HeroEn";
import AboutSectionEn from "./AboutSectionEn";
import ServicesSectionEn from "./ConsultoriaSectionEn";
import BLockFeatureOneEn from "./BLockFeatureOneEn";
import PropertyListingOneEn from "./PropertyListingOneEn";
import FancyBannerOneEn from "./FancyBannerOneEn";
import BLockFeatureTwoEn from "./BLockFeatureTwoEn";
import MortgageCreditEn from "./MortgageCreditEn";
import BLockFeatureFourEn from "./BLockFeatureFourEn";
import FancyBannerTwoEn from "./FancyBannerTwoEn";
import FooterThreeEn from "@/layouts/footers/FooterThreeEn";
import FeedbackEn from "./FeedbackEn";

const HomeEightEn = () => {
  return (
    <div className="main-page-wrapper">
      <HeaderFive />
      <HeroEn />
      <CmsEditorialVideo field="components.homes.home-eight-en.editorialVideo" />
      <AboutSectionEn />
      <ServicesSectionEn />
      <BLockFeatureOneEn />
      <PropertyListingOneEn />
      <FancyBannerOneEn />
      <BLockFeatureTwoEn />
      <MortgageCreditEn />
      <BLockFeatureFourEn />
      <FeedbackEn />
      <FancyBannerTwoEn />
      <FooterThreeEn />
    </div>
  );
};

export default HomeEightEn;
