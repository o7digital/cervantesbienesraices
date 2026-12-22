import PropertyCard from "@/components/common/PropertyCard";
import type { ValleSale } from "@/lib/homeProperties";
import styles from "./ValleDeBravoSales.module.css";

const PREVIEW_COUNT = 3;

function SaleCards({ sales }: { sales: ValleSale[] }) {
  return (
    <ul className="row row-cols-1 row-cols-md-2 row-cols-xl-3 gy-4 list-unstyled mb-0">
      {sales.map((property) => (
        <li key={property.public_id} className="col">
          <PropertyCard {...property} language="es" />
        </li>
      ))}
    </ul>
  );
}

export default function ValleDeBravoSales({ sales }: { sales?: ValleSale[] | null }) {
  const remaining = sales?.slice(PREVIEW_COUNT) ?? [];
  return (
    <section id="propiedades-destacadas" className={styles.section} aria-labelledby="valle-sales-title">
      <div className="container">
        <header className="title-one text-center mb-40">
          <h2 id="valle-sales-title">Propiedades Destacadas</h2>
          <p className="fs-22 mt-xs">
            {sales?.length ? `${sales.length} ${sales.length === 1 ? "propiedad" : "propiedades"} en venta en Valle de Bravo` : "Propiedades en venta en Valle de Bravo"}
          </p>
        </header>
        {sales?.length ? (
          <>
            <SaleCards sales={sales.slice(0, PREVIEW_COUNT)} />
            {remaining.length > 0 && (
              <details className={styles.more}>
                <summary>
                  <span className={styles.closedLabel}>Ver {remaining.length} {remaining.length === 1 ? "propiedad más" : "propiedades más"}</span>
                  <span className={styles.openLabel}>Ver menos propiedades</span>
                  <i className="bi bi-chevron-down" aria-hidden="true" />
                </summary>
                <SaleCards sales={remaining} />
              </details>
            )}
          </>
        ) : (
          <p className="text-center">
            {sales === undefined ? "Cargando propiedades…" : sales === null ? "Por el momento no se pudo cargar el catálogo." : "Por ahora no hay propiedades en venta en Valle de Bravo."}
          </p>
        )}
      </div>
    </section>
  );
}
