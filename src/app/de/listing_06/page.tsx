import { withCms } from "@/components/studio/SiteContent";
import ListingSixDe from "@/components/inner-listing/listing-06-de";
import Wrapper from "@/layouts/Wrapper";

export const metadata = {
  title: "Immobilien | Cervantes Real Estate",
};

const index = () => {
  return (
    <Wrapper>
      <ListingSixDe />
    </Wrapper>
  );
};

export default withCms(index);
