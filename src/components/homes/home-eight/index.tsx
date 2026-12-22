import { CmsEditorialVideo } from "@/components/studio/SiteContent";
import HeaderFive from "@/layouts/headers/HeaderFive";
import Hero from "./Hero";
import AboutSection from "./AboutSection";
import ConsultoriaSection from "./ConsultoriaSection";
import BLockFeatureOne from "./BLockFeatureOne";
import PropertyListingOne from "./PropertyListingOne";
import FancyBannerOne from "./FancyBannerOne";
import BLockFeatureTwo from "./BLockFeatureTwo"; // ← Servicios original del template
import MortgageCredit from "./MortgageCredit";
import BLockFeatureFour from "../home-one/BLockFeatureFour";
import FancyBannerTwo from "../home-two/FancyBannerTwo";
import FooterThree from "@/layouts/footers/FooterThree";
import Feedback from "./Feedback";
import OrganizationSchema from "@/components/common/OrganizationSchema";

import { useEffect, useState } from "react";
import { selectHomeProperties, type HomeProperties } from "@/lib/homeProperties";
import ValleDeBravoSales from "./ValleDeBravoSales";

const HomeEight = ({ initialListings }: { initialListings?: HomeProperties }) => {
  const [listings, setListings] = useState<HomeProperties | null | undefined>(initialListings);
  useEffect(() => {
    if (initialListings) return;
    const controller = new AbortController();
    async function loadListings() {
      try {
        const response = await fetch("/api/properties?status=published", { signal: controller.signal });
        if (!response.ok) throw new Error("Catálogo no disponible");
        const data = await response.json();
        setListings(selectHomeProperties(data.content));
      } catch {
        if (!controller.signal.aborted) setListings(null);
      }
    }
    void loadListings();
    return () => controller.abort();
  }, [initialListings]);

  return (
    <div className="main-page-wrapper">
      {/* SEO: Schema.org Organization */}
      <OrganizationSchema />
      
      <HeaderFive />
      <Hero />
      <CmsEditorialVideo field="components.homes.home-eight.editorialVideo" />

      <ValleDeBravoSales sales={listings ? listings.valleSales : listings} />

      {/* 🔥 Bloques añadidos */}
      <AboutSection />
      <ConsultoriaSection />

      <BLockFeatureOne />
      <PropertyListingOne properties={listings?.recent ?? []} />
      <FancyBannerOne />
      <BLockFeatureTwo />   {/* 👈 Mantiene el bloque de Servicios original */}
      <MortgageCredit />
      <BLockFeatureFour />
      <Feedback />
      <FancyBannerTwo />
      <FooterThree />
    </div>
  );
};

export default HomeEight;
