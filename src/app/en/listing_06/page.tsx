import { withCms } from "@/components/studio/SiteContent";
import ListingSixEn from "@/components/inner-listing/listing-06-en";
import Wrapper from "@/layouts/Wrapper";

export const metadata = {
  title: "Properties - Cervantes Real Estate",
};

const index = () => {
  return (
    <Wrapper>
      <ListingSixEn />
    </Wrapper>
  );
};

export default withCms(index);
