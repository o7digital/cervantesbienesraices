import { CmsEditorialVideo } from "@/components/studio/SiteContent";
import HeaderFive from "@/layouts/headers/HeaderFive";
import HeroRu from "./HeroRu";
import AboutSectionRu from "./AboutSectionRu";
import ServicesSectionRu from "./ConsultoriaSectionRu";
import BLockFeatureOneRu from "./BLockFeatureOneRu";
import PropertyListingOneRu from "./PropertyListingOneRu";
import FancyBannerOneRu from "./FancyBannerOneRu";
import BLockFeatureTwoRu from "./BLockFeatureTwoRu";
import MortgageCreditRu from "./MortgageCreditRu";
import BLockFeatureFourRu from "./BLockFeatureFourRu";
import FancyBannerTwoRu from "./FancyBannerTwoRu";
import FooterThreeRu from "@/layouts/footers/FooterThreeRu";
import FeedbackRu from "./FeedbackRu";

const HomeEightRu = () => {
  return (
    <div className="main-page-wrapper">
      <HeaderFive />
      <HeroRu />
      <CmsEditorialVideo field="components.homes.home-eight-ru.editorialVideo" />
      <AboutSectionRu />
      <ServicesSectionRu />
      <BLockFeatureOneRu />
      <PropertyListingOneRu />
      <FancyBannerOneRu />
      <BLockFeatureTwoRu />
      <MortgageCreditRu />
      <BLockFeatureFourRu />
      <FeedbackRu />
      <FancyBannerTwoRu />
      <FooterThreeRu />
    </div>
  );
};

export default HomeEightRu;
