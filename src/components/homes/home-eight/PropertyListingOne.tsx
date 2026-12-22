"use client";

import Link from "next/link";
import PropertyCard from "@/components/common/PropertyCard";

import type { HomeProperties } from "@/lib/homeProperties";

const PropertyListingOne = ({ properties }: { properties: HomeProperties["recent"] }) => {
  if (!properties.length) return null;

  return (
    <section className="property-listing-one mt-170 xl-mt-120" aria-labelledby="recent-properties-title">
      <div className="container container-large">
        <div className="title-one text-center mb-25 lg-mb-10 wow fadeInUp">
          <h3 id="recent-properties-title">Propiedades recientes</h3>
          <p className="fs-22 mt-xs">Descubre nuestras propiedades más nuevas y de mayor calidad.</p>
        </div>

        <div className="row gx-xxl-5">
          {properties.map((property) => (
            <div key={property.public_id} className="col-lg-4 col-md-6 mt-40 wow fadeInUp">
              <PropertyCard {...property} language="es" />
            </div>
          ))}
        </div>

        <div className="text-center mt-70 md-mt-50">
          <Link href="/listing_06" className="btn-eight">
            <span>Ver todas las propiedades</span> <i className="bi bi-arrow-up-right" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PropertyListingOne;
