import { fetchPropertyInventory } from "./easybrokerInventory";
import { catalogProperties } from "./catalogProperties";

export async function loadPublishedCatalog(search: URLSearchParams) {
  // Apply search URLs in the browser before showing their first result set.
  if (["tipo", "ubicacion", "rango"].some((key) => search.has(key))) return undefined;
  try {
    const { content } = await fetchPropertyInventory(50, ["published"]);
    return catalogProperties(content);
  } catch {
    // The client can retry when EasyBroker is temporarily unavailable.
    return undefined;
  }
}
