type Operation = { type?: string; formatted_amount?: string };

export interface Property {
  public_id: string;
  title: string;
  location: string | { name?: string; city?: string; state?: string };
  title_image_full?: string;
  title_image_thumb?: string;
  property_type?: string;
  show_prices?: boolean;
  operations?: Operation[];
  bedrooms?: number;
  bathrooms?: number;
  parking_spaces?: number;
  construction_size?: number;
  created_at?: string;
  updated_at?: string;
}

const propertyQuality = (property: Property) => {
  const hasImage = Boolean(property.title_image_full || property.title_image_thumb);
  const hasPrice = Boolean(property.operations?.[0]?.formatted_amount);
  const hasLocation = Boolean(property.location);
  const details = [property.bedrooms, property.bathrooms, property.construction_size]
    .filter((value) => value !== undefined && value !== null).length;
  return Number(hasImage) * 4 + Number(hasPrice) * 2 + Number(hasLocation) * 2 + details;
};

const propertyDate = (property: Property) =>
  new Date(property.updated_at || property.created_at || 0).getTime();

function recentProperties(properties: Property[]) {
  return properties
    .filter((property) => property.public_id && property.title && propertyQuality(property) >= 7)
    .sort((a, b) => propertyDate(b) - propertyDate(a) || propertyQuality(b) - propertyQuality(a))
    .slice(0, 6)
    .map(({ public_id, title, location, title_image_full, title_image_thumb, operations,
      show_prices, bedrooms, bathrooms, parking_spaces, construction_size }) => ({
      public_id, title, location, title_image_full, title_image_thumb, bedrooms, bathrooms,
      parking_spaces, construction_size,
      operations: operations?.map(({ type, formatted_amount }) => ({
        type, formatted_amount: show_prices === false ? undefined : formatted_amount,
      })),
    }));
}

function valleDeBravoSales(properties: Property[]) {
  const seen = new Set<string>();
  return [...properties].sort((a, b) => propertyDate(b) - propertyDate(a)).flatMap((property) => {
    const { public_id, location } = property;
    const parts = typeof location === "string" ? location.split(",") : [];
    // The summary address ends in municipality, state. The detail format names the city explicitly.
    const city = typeof location === "string" ? parts.at(-2) ?? parts[0] : location?.city;
    if (city?.trim().toLowerCase() !== "valle de bravo" || !public_id || seen.has(public_id)) return [];
    const sale = property.operations?.find((operation) => operation.type === "sale");
    if (!sale) return [];
    seen.add(public_id);
    return [{
      id: public_id,
      title: property.title || property.property_type || "Propiedad en venta",
      location: typeof location === "string" ? location : [location.name, city, location.state].filter(Boolean).join(", "),
      image: property.title_image_full || property.title_image_thumb,
      price: property.show_prices === false ? undefined : sale.formatted_amount,
    }];
  });
}

export type ValleSale = ReturnType<typeof valleDeBravoSales>[number];

export function selectHomeProperties(properties: Property[]) {
  return { recent: recentProperties(properties), valleSales: valleDeBravoSales(properties) };
}

export type HomeProperties = ReturnType<typeof selectHomeProperties>;
