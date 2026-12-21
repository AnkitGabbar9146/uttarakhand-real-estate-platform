import { useNavigate } from "react-router-dom";
import PropertyCard from "./PropertyCard";
import properties from "../data/properties";

const featuredProperties = properties.filter(
  (property) => property.featured
);
function FeaturedProperties() {
  const navigate = useNavigate();

  function handleViewDetails(property) {
    navigate(`/properties/${property.id}`);
  }
  return (
    <section className="section featured-properties" id="featured-properties">
      <div className="container">
        <div className="section-heading">
          <h2>Featured properties</h2>
          <p>Explore some of our featured properties across Uttarakhand.</p>
        </div>
        <div className="featured-grid">
          {featuredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>
        <div className="view-all-properties">
          <button
            type="button"
            className="primary-btn"
            onClick={() => navigate("/properties")}
          >
            View all properties
          </button>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProperties;