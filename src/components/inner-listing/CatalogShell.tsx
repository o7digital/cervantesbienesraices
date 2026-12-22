import type { ComponentType, ReactNode } from "react";
import { withCms } from "@/components/studio/SiteContent";
import HeaderFive from "@/layouts/headers/HeaderFive";
import Wrapper from "@/layouts/Wrapper";

function CatalogShell({ footer: Footer, children }: { footer: ComponentType; children?: ReactNode }) {
  return (
    <Wrapper>
      <div className="main-page-wrapper">
        <HeaderFive style="dark" />
        {children}
        <Footer />
      </div>
    </Wrapper>
  );
}

export default withCms(CatalogShell);
