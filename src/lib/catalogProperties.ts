import type { Property } from "./homeProperties";

type CatalogOperation = { type?: string; amount?: number; formatted_amount?: string };
type Listing = Omit<Property, "operations"> & { operations?: CatalogOperation[] };

export function catalogProperties(listings: Listing[]) {
  return listings.map((listing) => ({
    public_id: listing.public_id,
    title: listing.title,
    location: listing.location,
    property_type: listing.property_type,
    title_image_full: listing.title_image_full,
    title_image_thumb: listing.title_image_thumb,
    bedrooms: listing.bedrooms,
    bathrooms: listing.bathrooms,
    parking_spaces: listing.parking_spaces,
    construction_size: listing.construction_size,
    updated_at: listing.updated_at || listing.created_at || "",
    operations: listing.operations?.map(({ type, amount, formatted_amount }) => ({
      type,
      amount: listing.show_prices === false ? undefined : amount,
      formatted_amount: listing.show_prices === false ? undefined : formatted_amount,
    })),
  })).sort((a, b) => (Date.parse(b.updated_at) || 0) - (Date.parse(a.updated_at) || 0));
}

export type CatalogProperties = ReturnType<typeof catalogProperties>;
