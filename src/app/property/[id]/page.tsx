import type { Metadata } from "next";
import type { ReactNode } from "react";
import HeaderFive from "@/layouts/headers/HeaderFive";
import FooterThree from "@/layouts/footers/FooterThree";
import PropertySchema from "@/components/common/PropertySchema";

const BASE_URL = "https://www.cervantesbienesraices.com";
const EB_API_URL = "https://api.easybroker.com/v1/properties";

type Property = {
  public_id: string;
  title: string;
  description?: string;
  operations?: Array<{ type: string; amount?: number; currency?: string; formatted_amount?: string; type_label?: string }>;
  location?: {
    name?: string;
    street?: string;
    hide_exact_location?: boolean;
    show_exact_location?: boolean;
    exterior_number?: string;
    interior_number?: string;
    city?: string;
    state?: string;
    country?: string;
  } | string;
  bedrooms?: number;
  bathrooms?: number;
  parking_spaces?: number;
  building_size?: { size?: number; unit?: string };
  construction_size?: number;
  lot_size?: { size?: number; unit?: string };
  property_type?: string;
  property_images?: Array<{ url: string }>;
  updated_at?: string;
  show_prices?: boolean;
};

export async function fetchProperty(id: string): Promise<Property | null> {
  const apiKey = process.env.EB_API_KEY;
  if (!apiKey) throw new Error("EasyBroker no disponible");
  const response = await fetch(`${EB_API_URL}/${encodeURIComponent(id)}`, {
    headers: { accept: "application/json", "X-Authorization": apiKey },
    signal: AbortSignal.timeout(8000),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Error al consultar EasyBroker");
  const data = await response.json();
  const property = data.property ?? data;
  if (typeof property.lot_size === "number") {
    property.lot_size = { size: property.lot_size, unit: "m²" };
  }
  return property;
}

function buildLocationLabel(property: Property): string {
  if (!property?.location) return "Ubicación no disponible";
  if (typeof property.location === "string") return property.location;

  if (property.location.hide_exact_location || property.location.show_exact_location === false) {
    return property.location.name || "Ubicación no disponible";
  }

  const parts = [
    property.location?.name,
    property.location?.street,
    property.location?.exterior_number,
    property.location?.interior_number,
    property.location?.city,
    property.location?.state,
    property.location?.country,
  ].filter(Boolean);

  return parts.length ? parts.join(", ") : "Ubicación no disponible";
}

function buildPriceLabel(property: Property, op?: NonNullable<Property["operations"]>[number]): string {
  if (property.show_prices === false) return "Consultar precio";
  return op?.formatted_amount || (op?.amount ? `${op.amount} ${op.currency || "MXN"}` : "Precio no disponible");
}

function buildOperationLabel(operation?: NonNullable<Property["operations"]>[number]): string {
  const type = operation?.type_label || operation?.type || "";
  const normalized = type.toLowerCase();
  if (normalized === "sale" || normalized === "venta") return "En venta";
  if (normalized === "rent" || normalized === "renta") return "En renta";
  if (normalized === "rental") return "En renta";
  if (normalized === "temporary_rental") return "En renta temporal";
  return type || "Disponible";
}

function formatArea(size?: number, unit = "m2") {
  if (!size) return "N/D";
  return `${size.toLocaleString("es-MX")} ${unit}`;
}

function truncate(text?: string, max = 160): string | undefined {
  if (!text) return undefined;
  if (text.length <= max) return text;
  return `${text.slice(0, max).trimEnd()}…`;
}

export function propertyMetadata(property: Property | null): Metadata {

  if (!property) {
    return {
      title: "Propiedad no encontrada | Cervantes Bienes Raíces",
      robots: { index: false, follow: false },
    };
  }

  const canonical = `${BASE_URL}/property/${property.public_id}`;
  const description = truncate(property.description) || "Propiedad en venta o renta en México.";
  const ogImage = property.property_images?.[0]?.url || "/images/assets/ogg.png";

  return {
    title: `${property.title} | Cervantes Bienes Raíces`,
    description,
    alternates: {
      canonical,
      languages: {
        "es-MX": canonical,
        "en-US": `${BASE_URL}/en/property/${property.public_id}`,
        "fr-FR": `${BASE_URL}/fr/property/${property.public_id}`,
        "it-IT": `${BASE_URL}/it/property/${property.public_id}`,
        "de-DE": `${BASE_URL}/de/property/${property.public_id}`,
      },
    },
    openGraph: {
      title: `${property.title} | Cervantes Bienes Raíces`,
      description,
      url: canonical,
      images: [{ url: ogImage }],
      locale: "es_MX",
    },
    twitter: {
      card: "summary_large_image",
      title: `${property.title} | Cervantes Bienes Raíces`,
      description,
      images: [ogImage],
    },
  };
}

export default function PropertyDetailPage({ property, children }: { property: Property; children?: ReactNode }) {

  const locationLabel = buildLocationLabel(property);
  const operations = property.operations?.length ? property.operations : [undefined];
  const operationLabel = operations.map(buildOperationLabel).join(" / ");
  const areaSize = property.building_size?.size || property.construction_size;
  const areaUnit = property.building_size?.unit || "m2";
  const featureItems = [
    { icon: "fa-bed", label: "Recamaras", value: property.bedrooms ?? "N/D" },
    { icon: "fa-bath", label: "Banos", value: property.bathrooms ?? "N/D" },
    { icon: "fa-car", label: "Estacionamientos", value: property.parking_spaces ?? "N/D" },
    { icon: "fa-ruler-combined", label: "Construccion", value: formatArea(areaSize, areaUnit) },
    { icon: "fa-vector-square", label: "Terreno", value: formatArea(property.lot_size?.size, property.lot_size?.unit || "m2") },
    { icon: "fa-house", label: "Tipo", value: property.property_type || "N/D" },
  ];

  return (
    <div className="main-page-wrapper">
      <HeaderFive />
      <main className="property-detail-page pt-160 lg-pt-130 pb-120">
        <div className="container">
          <div className="property-detail-hero">
            <div>
              <span className="property-detail-status">{operationLabel}</span>
              <h1>{property.title}</h1>
              <p className="property-detail-location">
                <i className="fa-solid fa-location-dot"></i>
                {locationLabel}
              </p>
            </div>
            <div className="property-detail-price">
              {operations.map((operation, index) => (
                <div key={index}>
                  <span>{operations.length === 1 ? "Precio" : buildOperationLabel(operation)}</span>
                  <strong>{buildPriceLabel(property, operation)}</strong>
                </div>
              ))}
            </div>
          </div>

          {children}

          <div className="property-detail-content">
            <section className="property-detail-main">
              <div className="property-detail-panel">
                <h2>Descripcion</h2>
                <p>{property.description || "Sin descripcion disponible."}</p>
              </div>
            </section>

            <aside className="property-detail-sidebar">
              <div className="property-detail-panel">
                <h2>Caracteristicas</h2>
                <div className="property-detail-features">
                  {featureItems.map((item) => (
                    <div className="property-detail-feature" key={item.label}>
                      <i className={`fa-solid ${item.icon}`}></i>
                      <div>
                        <span>{item.label}</span>
                        <strong>{item.value}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <a
                className="property-detail-contact"
                href={`/contact?property=${encodeURIComponent(property.title)}&propertyId=${encodeURIComponent(
                  property.public_id
                )}&sourcePath=${encodeURIComponent(`/property/${property.public_id}`)}#contact-form`}
              >
                Contactar por esta propiedad
                <i className="fa-solid fa-envelope"></i>
              </a>
            </aside>
          </div>
        </div>
      </main>
      <FooterThree />
      <PropertySchema property={property} />
    </div>
  );
}
