"use client";

import { useState, type MouseEvent } from "react";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import styles from "./ImageGallery.module.css";

interface ImageGalleryProps {
  images: Array<{ url: string; title?: string }>;
  title?: string;
}

export default function ImageGallery({ images, title }: ImageGalleryProps) {
  const [failed, setFailed] = useState<string[]>([]);
  function excludePhoto(url: string) {
    setFailed(previous => previous.includes(url) ? previous : [...previous, url]);
  }

  const photos = images.filter(({ url }) => url && !failed.includes(url));

  if (!photos.length) {
    return <p className={styles.empty}>Sin imágenes disponibles.</p>;
  }

  async function openPhoto(event: MouseEvent<HTMLAnchorElement>, index: number) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const trigger = event.currentTarget;
    try {
      const { Fancybox } = await import("@fancyapps/ui");
      if (Fancybox.getInstance()) return;
      Fancybox.show(photos.map(({ url }) => ({ src: url, type: "image" })), {
        startIndex: index,
        triggerEl: trigger,
        Toolbar: { display: { left: ["infobar"], middle: [], right: ["thumbs", "close"] } },
      });
    } catch {
      window.location.assign(trigger.href);
    }
  }

  const preview = photos.slice(0, 4);
  const galleryLabel = photos.length === 1 ? "Ampliar foto" : `Ver las ${photos.length} fotos`;
  return (
    <section aria-label="Fotos de la propiedad">
      <div className={styles.grid} style={{ gridTemplateColumns: `repeat(${Math.max(1, preview.length - 1)}, minmax(0, 1fr))` }}>
        {preview.map((photo, index) => (
          <a
            key={photo.url}
            className={index === 0 ? styles.cover : styles.tile}
            href={photo.url}
            onClick={event => openPhoto(event, index)}
            aria-label={index === 0 ? galleryLabel : `Ampliar foto ${index + 1}`}
          >
            <img
              src={photo.url}
              alt={photo.title || `${title || "Propiedad"} · Foto ${index + 1}`}
              ref={img => {
                if (img?.complete && img.naturalWidth === 0) excludePhoto(photo.url);
              }}
              onError={() => excludePhoto(photo.url)}
            />
            {index === 0 && (
              <span className={styles.viewAll}>
                <i className="fa-solid fa-images" aria-hidden="true" /> {galleryLabel}
              </span>
            )}
          </a>
        ))}
      </div>
      {photos.length > preview.length && (
        <noscript>
          {photos.slice(preview.length).map((photo, index) => (
            <a key={photo.url} className="me-3" href={photo.url}>Foto {preview.length + index + 1}</a>
          ))}
        </noscript>
      )}
    </section>
  );
}
