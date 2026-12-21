import { useParams, useLocation, Link } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  Building2,
  SearchX,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PropertyImage from "../components/PropertyImage";
import properties from "../data/properties";
function PropertyDetails() {
  const { id } = useParams();
  const location = useLocation();
  const returnTo = location.state?.returnTo || "/properties";
  const property = properties.find((item) => String(item.id) === id);
  if (!property) {
    return (
      <>
        <Navbar />
        <main className="section">
          <div className="container">
            <div className="empty-properties">
              <SearchX size={48} aria-hidden="true" />
              <h1>Property not found</h1>
              <p>
                The property you are looking for is unavailable
                or does not exist.
              </p>
              <Link to="/properties" className="primary-btn">
                Explore properties
              </Link>
            </div>
          </div>
        </main>

        <Footer />
      </>
    );
  }
  return (
    <>
      <Navbar />
      <main className="section property-details-page">
        <div className="container">
          <Link to={returnTo} className="back-link">
            <ArrowLeft size={18} aria-hidden="true" />
            Back to properties
          </Link>
          <div className="details-heading">
            <span className="details-category">
              {property.category} · {property.transactionType}
            </span>
            <h1>{property.title}</h1>
            <p className="details-location">
              <MapPin size={18} aria-hidden="true" />
              {property.location}
            </p>
          </div>
          <div className="details-grid">
            <div className="details-main">
              <div className="details-image">
                <PropertyImage
                  key={property.image}
                  src={property.image}
                  alt={property.title}
                  loading="eager"
                />
              </div>
              <div className="details-description">
                <h2>About this property</h2>
                <p>{property.description}</p>
              </div>
              <div className="details-overview">
                <h2>Property overview</h2>
                <div className="overview-grid">
                  <div className="overview-item">
                    <Maximize size={24} aria-hidden="true" />
                    <div>
                      <span>Property area</span>
                      <strong>
                        {property.area.toLocaleString("en-IN")}{" "}
                        {property.areaUnit}
                      </strong>
                    </div>
                  </div>
                  <div className="overview-item">
                    <Building2 size={24} aria-hidden="true" />
                    <div>
                      <span>Property type</span>
                      <strong>{property.category}</strong>
                    </div>
                  </div>
                  {property.bedrooms != null && (
                    <div className="overview-item">
                      <BedDouble size={24} aria-hidden="true" />
                      <div>
                        <span>Bedrooms</span>
                        <strong>{property.bedrooms}</strong>
                      </div>
                    </div>
                  )}
                  {property.bathrooms != null && (
                    <div className="overview-item">
                      <Bath size={24} aria-hidden="true" />
                      <div>
                        <span>Bathrooms</span>
                        <strong>{property.bathrooms}</strong>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <aside className="details-sidebar">
              <div className="price-card">
                <span className="price-label">Property price</span>
                <h2>{property.displayPrice}</h2>
                <div className="price-information">
                  <p>
                    <span>Transaction</span>
                    <strong>{property.transactionType}</strong>
                  </p>
                  <p>
                    <span>Category</span>
                    <strong>{property.category}</strong>
                  </p>
                  <p>
                    <span>Location</span>
                    <strong>{property.location}</strong>
                  </p>
                </div>
                <div className="enquiry-note">
                  <h3>Interested in this property?</h3>
                  <p>
                    Agent contact and enquiry services are not
                    available yet.
                  </p>
                </div>
                <Link
                  to="/properties"
                  className="primary-btn details-btn"
                >
                  Explore more properties
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default PropertyDetails;