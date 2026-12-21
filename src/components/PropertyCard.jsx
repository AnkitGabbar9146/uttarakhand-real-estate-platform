import { MapPin, BedDouble, Bath, Maximize, ArrowRight } from "lucide-react";
import PropertyImage from "./PropertyImage";

function PropertyCard({ property, onViewDetails }) {
  const cardImage = property.thumbnail || property.image;
  return (
    <article className="property-card">
      <div className="property-image">
        <PropertyImage
          key={cardImage}
          src={cardImage}
          alt={property.title}
          loading="lazy"
        />
      </div>
      <div className="property-content">
        <div className="property-type">
          {property.category} · {property.transactionType}
        </div>
        <h3 className="property-price">{property.displayPrice}</h3>
        <h4 className="property-title">{property.title}</h4>
        <div className="property-location">
          <MapPin size={16} aria-hidden="true" />
          <span>{property.location}</span>
        </div>
        <div className="property-features">
          {property.bedrooms != null && (
            <span>
              <BedDouble size={17} aria-hidden="true" />
              {property.bedrooms} Beds
            </span>
          )}
          {property.bathrooms != null && (
            <span>
              <Bath size={17} aria-hidden="true" />
              {property.bathrooms} Baths
            </span>
          )}
          <span>
            <Maximize size={17} aria-hidden="true" />
            {property.area.toLocaleString("en-IN")} {property.areaUnit}
          </span>
        </div>
        <button
          type="button"
          className="property-details-btn"
          onClick={() => onViewDetails(property)}
        >
          View details
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export default PropertyCard;