"use client";
import { CmsText, CmsBackground } from "@/components/studio/SiteContent";
import { useState } from "react";
import { useRouter } from "next/navigation";
import DropdownHomeEightFr from "@/components/search-dropdown/home-dropdown/DropdownHomeEightFr";
import Slider from "react-slick";

const sliderSettings = {
  dots: false,
  arrows: false,
  centerPadding: "0px",
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  fade: true,
  autoplaySpeed: 7000,
};

const HeroEn = () => {
  const router = useRouter();

  const [type, setType] = useState("all");
  const [min, setMin] = useState<string>("");
  const [max, setMax] = useState<string>("");
  const [location, setLocation] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (type && type !== "all") params.set("type", type);
    if (min) params.set("min", min);
    if (max) params.set("max", max);
    if (location) params.set("location", location);
    const qs = params.toString();
    router.push(`/fr${qs ? `?${qs}` : ""}`);
  };

  const onReset = () => {
    setType("all");
    setMin("");
    setMax("");
    setLocation("");
    router.push("/fr");
  };

  return (
    <div className="hero-banner-eight z-1 pt-250 xl-pt-200 pb-250 xl-pb-150 lg-pb-100 position-relative">
      <Slider {...(sliderSettings as any)} className="hero-slider-one m0">
        <div className="item m0">
          <CmsBackground field="components.homes.home-eight-fr.HeroFr.background.1" src="/assets/images/media/patio-posada.webp" className="hero-img" />
        </div>
        <div className="item m0">
          <CmsBackground field="components.homes.home-eight-fr.HeroFr.background.2" src="/assets/images/media/lago-invierno.webp" className="hero-img" />
        </div>
        <div className="item m0">
          <CmsBackground field="components.homes.home-eight-fr.HeroFr.background.3" src="/assets/images/media/mesa-de-diciembre.webp" className="hero-img" />
        </div>
      </Slider>
      <div className="container position-relative">
        <div className="row">
          <div className="col-xl-9 col-lg-10 col-md-10 m-auto">
            <CmsText as="h1" field="components.homes.home-eight-fr.HeroFr.h1.1" kind="seo" className="hero-heading text-white text-center wow fadeInUp">
              Maisons à Vendre et Appartements à Louer au Mexique
            </CmsText>
            <CmsText as="p" field="components.homes.home-eight-fr.HeroFr.p.1" kind="text" className="fs-24 text-white text-center pt-35 wow fadeInUp" data-wow-delay="0.1s">
              Cervantes Immobilier est spécialisé dans la vente de ranchs au Mexique et propose un conseil immobilier professionnel fort de plus de 20 ans d’expérience.
            </CmsText>
          </div>
        </div>

        <div className="search-wrapper-overlay">
          <div className="search-wrapper-one layout-one position-relative">
            <div className="bg-wrapper">
              <DropdownHomeEightFr />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroEn;
