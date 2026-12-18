import { CmsEditorialVideo } from "@/components/studio/SiteContent";
import HeaderFive from "@/layouts/headers/HeaderFive";
import HeroIt from "./HeroIt";
import AboutSectionEn from "./AboutSectionEn";
import ServicesSectionEn from "./ConsultoriaSectionEn";
import BLockFeatureOneEn from "./BLockFeatureOneEn";
import PropertyListingOneEn from "./PropertyListingOneEn";
import FancyBannerOneEn from "./FancyBannerOneEn";
import BLockFeatureTwoEn from "./BLockFeatureTwoEn";
import MortgageCreditEn from "./MortgageCreditEn";
import BLockFeatureFourEn from "./BLockFeatureFourEn";
import FancyBannerTwoEn from "./FancyBannerTwoEn";
import FooterThreeIt from "@/layouts/footers/FooterThreeIt";
import FeedbackEn from "./FeedbackEn";

const HomeEightIt = () => {
  return (
    <div className="main-page-wrapper">
      <HeaderFive />
      <HeroIt />
      <CmsEditorialVideo field="components.homes.home-eight-it.editorialVideo" />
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
      <FooterThreeIt />
    </div>
  );
};

export default HomeEightIt;
