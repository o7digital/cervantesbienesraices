"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import type { PropertyLanguage } from "@/utils/propertyLocalization";
import styles from "./PropertyCard.module.css";

interface PropertyCardProps {
  public_id: string;
  title: string;
  language?: PropertyLanguage;
  location: any;
  title_image_full?: string;
  title_image_thumb?: string;
  operations?: Array<{
    formatted_amount?: string;
    type?: string;
  }>;
  bedrooms?: number;
  bathrooms?: number;
  parking_spaces?: number;
  construction_size?: number;
  property_images?: Array<{ url: string; title?: string }>;
}

const CARD_TEXT: Record<
  PropertyLanguage,
  {
    locationNotAvailable: string;
    priceOnRequest: string;
    forSale: string;
    forRent: string;
    loadingPhotos: string;
    viewPhotos: string;
    contact: string;
    imageLabel: string;
  }
> = {
  es: {
    locationNotAvailable: "Ubicacion no disponible",
    priceOnRequest: "Consultar precio",
    forSale: "EN VENTA",
    forRent: "EN RENTA",
    loadingPhotos: "Cargando...",
    viewPhotos: "Ver fotos",
    contact: "Contactar",
    imageLabel: "Imagen",
  },
  en: {
    locationNotAvailable: "Location not available",
    priceOnRequest: "Price on request",
    forSale: "FOR SALE",
    forRent: "FOR RENT",
    loadingPhotos: "Loading...",
    viewPhotos: "View photos",
    contact: "Contact",
    imageLabel: "Image",
  },
  fr: {
    locationNotAvailable: "Localisation non disponible",
    priceOnRequest: "Prix sur demande",
    forSale: "A VENDRE",
    forRent: "A LOUER",
    loadingPhotos: "Chargement...",
    viewPhotos: "Voir photos",
    contact: "Contacter",
    imageLabel: "Image",
  },
  it: {
    locationNotAvailable: "Posizione non disponibile",
    priceOnRequest: "Prezzo su richiesta",
    forSale: "IN VENDITA",
    forRent: "IN AFFITTO",
    loadingPhotos: "Caricamento...",
    viewPhotos: "Vedi foto",
    contact: "Contatta",
    imageLabel: "Immagine",
  },
  de: {
    locationNotAvailable: "Standort nicht verfuegbar",
    priceOnRequest: "Preis auf Anfrage",
    forSale: "ZU VERKAUFEN",
    forRent: "ZU VERMIETEN",
    loadingPhotos: "Laedt...",
    viewPhotos: "Fotos ansehen",
    contact: "Kontakt",
    imageLabel: "Bild",
  },
  ru: {
    locationNotAvailable: "Локация недоступна",
    priceOnRequest: "Цена по запросу",
    forSale: "ПРОДАЖА",
    forRent: "АРЕНДА",
    loadingPhotos: "Загрузка...",
    viewPhotos: "Смотреть фото",
    contact: "Связаться",
    imageLabel: "Изображение",
  },
};

const formatLocation = (location: any, language: PropertyLanguage) => {
  const text = CARD_TEXT[language] ?? CARD_TEXT.es;
  if (!location) return text.locationNotAvailable;
  
  if (typeof location === "string") {
    return location;
  }

  const parts = [
    location?.name,
    location?.city,
    location?.state,
  ].filter(Boolean);

  return parts.length ? parts.join(", ") : text.locationNotAvailable;
};

export default function PropertyCard({
  public_id,
  title,
  language = "es",
  location,
  title_image_full,
  title_image_thumb,
  operations,
  bedrooms,
  bathrooms,
  parking_spaces,
  construction_size,
  property_images,
}: PropertyCardProps) {
  const pathname = usePathname();
  const [imageError, setImageError] = useState(false);
  const gallery = useRef<Array<{ url: string }> | undefined>(undefined);
  const pending = useRef<AbortController | null>(null);
  const [loadingImages, setLoadingImages] = useState(false);
  const text = CARD_TEXT[language] ?? CARD_TEXT.es;

  const imageUrl = title_image_full || title_image_thumb;
  const priceLabel = operations?.[0]?.formatted_amount || text.priceOnRequest;
  const operationType = operations?.[0]?.type || "";
  const normalizedOperationType = operationType.toLowerCase();
  const isForSale = normalizedOperationType === "sale" || normalizedOperationType === "venta";
  const contactBasePath = pathname?.startsWith("/de") ? "/de/contact" : "/contact";
  const contactQuery = new URLSearchParams({
    property: title,
    propertyId: public_id,
    sourcePath: pathname || "/listing_06",
  }).toString();
  const contactHref = `${contactBasePath}?${contactQuery}#contact-form`;
  const detailHref = `/property/${public_id}`;

  useEffect(() => {
    gallery.current = undefined;
    return () => pending.current?.abort();
  }, [public_id]);

  const handleViewPhotos = async () => {
    if (pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    setLoadingImages(true);
    try {
      let photos = property_images ?? gallery.current;
      if (!photos) {
        const response = await fetch(`/api/property/${encodeURIComponent(public_id)}`, { signal: controller.signal });
        if (response.ok) {
          const data = await response.json();
          const items = (data.property ?? data).property_images;
          if (Array.isArray(items)) {
            photos = items.filter((item) => typeof item?.url === "string" && item.url);
            gallery.current = photos;
          }
        }
      }
      const sources = photos?.length ? photos : imageUrl ? [{ url: imageUrl }] : [];
      if (!sources.length) {
        window.location.assign(detailHref);
        return;
      }
      const { Fancybox } = await import("@fancyapps/ui");
      if (controller.signal.aborted) return;
      Fancybox.show(sources.map((photo, index) => {
        const caption = document.createElement("span");
        caption.textContent = `${title} - ${text.imageLabel} ${index + 1}`;
        return { src: photo.url, type: "image", caption };
      }), {
        Carousel: { infinite: true },
        Toolbar: { display: { left: ["infobar"], middle: [], right: ["slideshow", "thumbs", "close"] } },
      });
    } catch {
      if (!controller.signal.aborted) window.location.assign(detailHref);
    } finally {
      pending.current = null;
      if (!controller.signal.aborted) setLoadingImages(false);
    }
  };

  return (
    <>
      <div className={styles.propertyCard}>
        <div className={styles.imageContainer}>
          {imageUrl && !imageError ? (
            <Link href={detailHref} aria-label={`Ver detalles de ${title}`}>
              <Image
                src={imageUrl}
                alt={title}
                className={styles.propertyImage}
                loading="lazy"
                decoding="async"
                onError={({ currentTarget }) => {
                  if (title_image_thumb && currentTarget.getAttribute("src") !== title_image_thumb) {
                    currentTarget.src = title_image_thumb;
                  } else {
                    setImageError(true);
                  }
                }}
                width={600}
                height={400}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                quality={85}
                priority={false}
              />
            </Link>
          ) : (
            <Link className={styles.imagePlaceholder} href={detailHref} aria-label={title}>
              <i className="fa-solid fa-house fa-3x"></i>
            </Link>
          )}
          <div className={styles.tag}>
            {isForSale ? text.forSale : text.forRent}
          </div>
        </div>

        <div className={styles.propertyInfo}>
          <h3 className={styles.propertyTitle}><Link href={detailHref}>{title}</Link></h3>
          <p className={styles.propertyLocation}>
            <i className="fa-solid fa-location-dot"></i>
            {formatLocation(location, language)}
          </p>

          <div className={styles.propertyFeatures}>
            {bedrooms !== undefined && bedrooms !== null && (
              <div className={styles.feature}>
                <i className="fa-solid fa-bed"></i>
                <span>{bedrooms}</span>
              </div>
            )}
            {bathrooms !== undefined && bathrooms !== null && (
              <div className={styles.feature}>
                <i className="fa-solid fa-bath"></i>
                <span>{bathrooms}</span>
              </div>
            )}
            {parking_spaces !== undefined && parking_spaces !== null && (
              <div className={styles.feature}>
                <i className="fa-solid fa-car"></i>
                <span>{parking_spaces}</span>
              </div>
            )}
            {construction_size !== undefined && construction_size !== null && (
              <div className={styles.feature}>
                <i className="fa-solid fa-ruler-combined"></i>
                <span>{construction_size} m²</span>
              </div>
            )}
          </div>

          <div className={styles.propertyFooter}>
            <div className={styles.price}>{priceLabel}</div>
            <div className={styles.actionButtons}>
              <Link href={contactHref} className={styles.contactButton}>
                {text.contact}
                <i className="fa-solid fa-envelope"></i>
              </Link>
              <button
                onClick={handleViewPhotos}
                className={styles.viewButton}
                disabled={loadingImages}
              >
                {loadingImages ? text.loadingPhotos : text.viewPhotos}
                <i className="fa-solid fa-images"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

    </>
  );
}
