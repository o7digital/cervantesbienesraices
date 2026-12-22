import { useEffect, useState } from "react";
import { catalogProperties, type CatalogProperties } from "@/lib/catalogProperties";

export function usePublishedCatalog(initialProperties?: CatalogProperties) {
  const [properties, setProperties] = useState<CatalogProperties | null | undefined>(initialProperties);

  useEffect(() => {
    if (initialProperties !== undefined) return;
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("/api/properties?status=published", { signal: controller.signal });
        if (!response.ok) throw new Error("Catálogo no disponible");
        const data = await response.json();
        if (!Array.isArray(data.content)) throw new Error("Catálogo no disponible");
        setProperties(catalogProperties(data.content));
      } catch {
        if (!controller.signal.aborted) setProperties(null);
      }
    }
    void load();
    return () => controller.abort();
  }, [initialProperties]);

  return { properties: properties ?? [], loading: properties === undefined, failed: properties === null };
}
