import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, SearchX } from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PropertyCard from "../components/PropertyCard";
import properties from "../data/properties";
function Properties() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const transactionType = searchParams.get("transactionType") || "Any";
  const location = searchParams.get("location") || "";
  const propertyType = searchParams.get("propertyType") || "";
  const searchLocation = location.trim().toLowerCase();
  const filteredProperties = properties.filter((property) => {
    const matchesTransaction =
      transactionType === "Any" ||
      property.transactionType === transactionType;

    const matchesLocation = property.location
      .toLowerCase()
      .includes(searchLocation);

    const matchesCategory =
      propertyType === "" || property.category === propertyType;

    return matchesTransaction && matchesLocation && matchesCategory;
  });
  function handleFilterChange(name, value) {
    const params = new URLSearchParams(searchParams);

    if (value === "" || value === "Any") {
      params.delete(name);
    } else {
      params.set(name, value);
    }

    setSearchParams(params, { replace: true });
  }
  function clearFilters() {
    setSearchParams({});
  }
  function handleViewDetails(property) {
    const query = searchParams.toString();

    navigate(`/properties/${property.id}`, {
      state: {
        returnTo: query ? `/properties?${query}` : "/properties",
      },
    });
  }
  return (
    <>
      <Navbar />
      <main className="properties-page">
        <section className="properties-header">
          <div className="container">
            <button
              type="button"
              className="back-link"
              onClick={() => navigate("/")}
            >
              <ArrowLeft size={18} aria-hidden="true" />
              Back to home
            </button>
            <h1>Explore properties</h1>
            <p>
              Find your preferred home, cottage or land across Uttarakhand.
            </p>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="property-filters">
              <div className="filter-field">
                <label htmlFor="transaction-filter">Transaction type</label>
                <select
                  id="transaction-filter"
                  value={transactionType}
                  onChange={(event) =>
                    handleFilterChange("transactionType", event.target.value)
                  }
                >
                  <option value="Any">Any</option>
                  <option value="Buy">Buy</option>
                  <option value="Rent">Rent</option>
                  <option value="Lease">Lease</option>
                </select>
              </div>
              <div className="filter-field">
                <label htmlFor="location-filter">Location</label>
                <input
                  id="location-filter"
                  type="text"
                  placeholder="Enter location"
                  value={location}
                  onChange={(event) =>
                    handleFilterChange("location", event.target.value)
                  }
                />
              </div>
              <div className="filter-field">
                <label htmlFor="category-filter">Property type</label>
                <select
                  id="category-filter"
                  value={propertyType}
                  onChange={(event) =>
                    handleFilterChange("propertyType", event.target.value)
                  }
                >
                  <option value="">All properties</option>
                  <option value="Plots & Land">Plots & Land</option>
                  <option value="Residential">Residential</option>
                  <option value="Cottages & Villas">Cottages & Villas</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>
              <button
                type="button"
                className="clear-filter-btn"
                onClick={clearFilters}
              >
                Clear filters
              </button>
            </div>
            <div className="properties-toolbar">
              <h2>Available properties</h2>
              <p aria-live="polite">
                {filteredProperties.length}{" "}
                {filteredProperties.length === 1 ? "property" : "properties"} found
              </p>
            </div>
            {filteredProperties.length > 0 ? (
              <div className="properties-grid">
                {filteredProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-properties">
                <SearchX size={48} aria-hidden="true" />
                <h2>No properties found</h2>
                <p>
                  Try changing your location or property filters
                  to find more results.
                </p>
                <button
                  type="button"
                  className="primary-btn"
                  onClick={clearFilters}
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Properties;