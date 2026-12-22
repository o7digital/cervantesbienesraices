import type { ValleSale } from "@/lib/homeProperties";
import styles from "./ValleDeBravoSales.module.css";

const PREVIEW_COUNT = 3;

function SaleCards({ sales }: { sales: ValleSale[] }) {
  return (
    <ul className={styles.grid}>
      {sales.map(({ id, title, location, image, price }) => (
        <li key={id}>
          <a className={styles.card} href={`/property/${encodeURIComponent(id)}`}>
            {image && <img className={styles.photo} src={image} alt="" loading="lazy" width="600" height="400" />}
            <div className={styles.info}>
              <p className={styles.location}>{location}</p>
              <h3>{title}</h3>
              <div className={styles.price}>
                <strong>{price || "Consultar precio"}</strong>
                <i className="bi bi-arrow-up-right" aria-hidden="true" />
              </div>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function ValleDeBravoSales({ sales }: { sales?: ValleSale[] | null }) {
  const remaining = sales?.slice(PREVIEW_COUNT) ?? [];
  return (
    <section id="propiedades-destacadas" className={styles.section} aria-labelledby="valle-sales-title">
      <div className="container container-large">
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
