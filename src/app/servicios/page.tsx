import { withCms } from "@/components/studio/SiteContent";
import ServicesContent from "@/components/services/ServicesContent";
import { servicesEs } from "@/data/services";
import HeaderFive from "@/layouts/headers/HeaderFive";
import FooterThree from "@/layouts/footers/FooterThree";
import Wrapper from "@/layouts/Wrapper";

export const metadata = {
  title: "Servicios inmobiliarios profesionales | Cervantes Bienes Raíces",
};

  function Servicios() {
  return (
    <Wrapper>
      <div className="main-page-wrapper inner-page-shell">
        <HeaderFive style="dark" />
        <ServicesContent
          id="servicios"
          title="Servicios"
          subtitle="Asesoría inmobiliaria profesional para comprar, vender e invertir en las zonas más exclusivas de la CDMX."
          services={servicesEs}
        />
        <FooterThree />
      </div>
    </Wrapper>
  );
}

export default withCms(Servicios);
