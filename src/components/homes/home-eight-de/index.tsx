import { CmsEditorialVideo } from "@/components/studio/SiteContent";
import HeaderFive from "@/layouts/headers/HeaderFive";
import HeroDe from "./HeroDe";
import AboutSectionDe from "./AboutSectionDe";
import ServicesSectionDe from "./ConsultoriaSectionDe";
import BLockFeatureOneDe from "./BLockFeatureOneDe";
import PropertyListingOneDe from "./PropertyListingOneDe";
import FancyBannerOneDe from "./FancyBannerOneDe";
import BLockFeatureTwoDe from "./BLockFeatureTwoDe";
import MortgageCreditDe from "./MortgageCreditDe";
import BLockFeatureFourDe from "./BLockFeatureFourDe";
import FancyBannerTwoDe from "./FancyBannerTwoDe";
import FooterThreeDe from "@/layouts/footers/FooterThreeDe";
import FeedbackDe from "./FeedbackDe";

const HomeEightDe = () => {
  return (
    <div className="main-page-wrapper">
      <HeaderFive />
      <HeroDe />
      <CmsEditorialVideo field="components.homes.home-eight-de.editorialVideo" />
      <AboutSectionDe />
      <ServicesSectionDe />
      <BLockFeatureOneDe />
      <PropertyListingOneDe />
      <FancyBannerOneDe />
      <BLockFeatureTwoDe />
      <MortgageCreditDe />
      <BLockFeatureFourDe />
      <FeedbackDe />
      <FancyBannerTwoDe />
      <FooterThreeDe />
    </div>
  );
};

export default HomeEightDe;
