import { CmsEditorialVideo } from "@/components/studio/SiteContent";
import HeaderFive from "@/layouts/headers/HeaderFive";
import HeroFr from "./HeroFr";
import AboutSectionFr from "./AboutSectionFr";
import ConsultoriaSectionFr from "./ConsultoriaSectionFr";
import BLockFeatureOneFr from "./BLockFeatureOneFr";
import PropertyListingOneFr from "./PropertyListingOneFr";
import FancyBannerOneFr from "./FancyBannerOneFr";
import BLockFeatureTwoFr from "./BLockFeatureTwoFr";
import MortgageCreditFr from "./MortgageCreditFr";
import BLockFeatureFourFr from "./BLockFeatureFourFr";
import FancyBannerTwoFr from "./FancyBannerTwoFr";
import FooterThreeFr from "@/layouts/footers/FooterThreeFr";
import FeedbackFr from "./FeedbackFr";

const HomeEightFr = () => {
  return (
    <div className="main-page-wrapper">
      <HeaderFive />
      <HeroFr />
      <CmsEditorialVideo field="components.homes.home-eight-fr.editorialVideo" />
      <AboutSectionFr />
      <ConsultoriaSectionFr />
      <BLockFeatureOneFr />
      <PropertyListingOneFr />
      <FancyBannerOneFr />
      <BLockFeatureTwoFr />
      <MortgageCreditFr />
      <BLockFeatureFourFr />
      <FeedbackFr />
      <FancyBannerTwoFr />
      <FooterThreeFr />
    </div>
  );
};

export default HomeEightFr;
