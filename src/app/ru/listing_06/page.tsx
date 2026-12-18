import { withCms } from "@/components/studio/SiteContent";
import ListingSixRu from "@/components/inner-listing/listing-06-ru";
import Wrapper from "@/layouts/Wrapper";

export const metadata = {
  title: "Properties - Cervantes Недвижимость",
};

const index = () => {
  return (
    <Wrapper>
      <ListingSixRu />
    </Wrapper>
  );
};

export default withCms(index);
