"use client";
import { CmsText, CmsBackground } from "@/components/studio/SiteContent";
import { useState } from "react";
import { useRouter } from "next/navigation";
import DropdownHomeEightIt from "@/components/search-dropdown/home-dropdown/DropdownHomeEightIt";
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
    router.push(`/it${qs ? `?${qs}` : ""}`);
  };

  const onReset = () => {
    setType("all");
    setMin("");
    setMax("");
    setLocation("");
    router.push("/it");
  };

  return (
    <div className="hero-banner-eight z-1 pt-250 xl-pt-200 pb-250 xl-pb-150 lg-pb-100 position-relative">
      <Slider {...(sliderSettings as any)} className="hero-slider-one m0">
        <div className="item m0">
          <CmsBackground field="components.homes.home-eight-it.HeroIt.background.1" src="/assets/images/media/patio-posada.webp" className="hero-img" />
        </div>
        <div className="item m0">
          <CmsBackground field="components.homes.home-eight-it.HeroIt.background.2" src="/assets/images/media/lago-invierno.webp" className="hero-img" />
        </div>
        <div className="item m0">
          <CmsBackground field="components.homes.home-eight-it.HeroIt.background.3" src="/assets/images/media/mesa-de-diciembre.webp" className="hero-img" />
        </div>
      </Slider>
      <div className="container position-relative">
        <div className="row">
          <div className="col-xl-9 col-lg-10 col-md-10 m-auto">
            <CmsText as="h1" field="components.homes.home-eight-it.HeroIt.h1.1" kind="seo" className="hero-heading text-white text-center wow fadeInUp">
              Case in Vendita e Appartamenti in Affitto in Messico
            </CmsText>
            <CmsText as="p" field="components.homes.home-eight-it.HeroIt.p.1" kind="text" className="fs-24 text-white text-center pt-35 wow fadeInUp" data-wow-delay="0.1s">
              Cervantes Immobiliare è specializzata nella vendita di ranch in Messico e offre consulenza immobiliare professionale con oltre 20 anni di esperienza.
            </CmsText>
          </div>
        </div>

        <div className="search-wrapper-overlay">
          <div className="search-wrapper-one layout-one position-relative">
            <div className="bg-wrapper">
              <DropdownHomeEightIt />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroEn;
