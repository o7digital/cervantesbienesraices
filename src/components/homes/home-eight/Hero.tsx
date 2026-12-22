"use client";
import { CmsText, CmsBackground } from "@/components/studio/SiteContent";
import { useState } from "react";
import { useRouter } from "next/navigation";
import DropdownHomeEightEs from "@/components/search-dropdown/home-dropdown/DropdownHomeEightEs";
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

const Hero = () => {
  const router = useRouter();

  const [tipo, setTipo] = useState("todos");
  const [min, setMin] = useState<string>("");
  const [max, setMax] = useState<string>("");
  const [ubicacion, setUbicacion] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (tipo && tipo !== "todos") params.set("tipo", tipo);
    if (min) params.set("min", min);
    if (max) params.set("max", max);
    if (ubicacion) params.set("ubicacion", ubicacion);
    const qs = params.toString();
    router.push(`/home-eight${qs ? `?${qs}` : ""}`);
  };

  const onReset = () => {
    setTipo("todos");
    setMin("");
    setMax("");
    setUbicacion("");
    router.push("/home-eight");
  };

  return (
    <div className="hero-banner-eight z-1 pt-250 xl-pt-200 pb-250 xl-pb-150 lg-pb-100 position-relative">
      {/* Slider d'arrière-plan (style Home Three) */}
      <Slider {...(sliderSettings as any)} className="hero-slider-one m0">
        <div className="item m0"><CmsBackground field="components.homes.home-eight.Hero.background.1" src="/assets/images/media/patio-posada.webp" className="hero-img" /></div>
        <div className="item m0"><CmsBackground field="components.homes.home-eight.Hero.background.2" src="/assets/images/media/lago-invierno.webp" className="hero-img" /></div>
        <div className="item m0"><CmsBackground field="components.homes.home-eight.Hero.background.3" src="/assets/images/media/mesa-de-diciembre.webp" className="hero-img" /></div>
      </Slider>
      <div className="container position-relative">
        <div className="row">
          <div className="col-xl-9 col-lg-10 col-md-10 m-auto">
            <CmsText as="h1" field="components.homes.home-eight.Hero.h1.1" kind="seo" className="hero-heading text-white text-center wow fadeInUp">
              Casas en Venta y Departamentos en Renta en México
            </CmsText>
            <CmsText as="p" field="components.homes.home-eight.Hero.p.1" kind="text"
              className="fs-24 text-white text-center pt-35 wow fadeInUp"
              data-wow-delay="0.1s"
            >
              Cervantes Bienes Raíces – Asesoría inmobiliaria profesional con más de 20 años de experiencia en CDMX, Polanco, Condesa y toda el área metropolitana.
            </CmsText>
          </div>
        </div>

        {/* Barra de búsqueda estilo Home Three (ES) */}
        <div className="search-wrapper-overlay">
          <div className="search-wrapper-one layout-one position-relative">
            <div className="bg-wrapper">
              <DropdownHomeEightEs />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
