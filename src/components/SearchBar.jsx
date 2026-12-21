import { useState } from "react";
import { MapPin, Search } from "lucide-react";

const transactionOptions = ["Buy", "Rent", "Lease", "Any"];

function SearchBar({ onSearch }) {
  const [transactionType, setTransactionType] = useState("Buy");
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("");

  function handleSearch(event) {
    event.preventDefault();

    const filters = {
      transactionType,
      location: location.trim(),
      propertyType,
    };

    if (onSearch) {
      onSearch(filters);
    }
  }

  return (
    <section className="search-section">
      <div className="container">
        <div className="search-panel">
          <div className="search-tabs">
            {transactionOptions.map((option) => (
              <button
                key={option}
                type="button"
                className={`search-tab ${
                  transactionType === option ? "active" : ""
                }`}
                onClick={() => setTransactionType(option)}
                aria-pressed={transactionType === option}
              >
                {option}
              </button>
            ))}
          </div>

          <form className="property-search-form" onSubmit={handleSearch}>
            <div className="search-field">
              <label htmlFor="location">Location</label>
              <div className="location-input">
                <MapPin size={19} aria-hidden="true" />
                <input
                  id="location"
                  type="text"
                  placeholder="City, town or locality"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                />
              </div>
            </div>
            <div className="search-field">
              <label htmlFor="property-type">Property type</label>
              <select
                id="property-type"
                value={propertyType}
                onChange={(event) => setPropertyType(event.target.value)}
              >
                <option value="">All property types</option>
                <option value="Plots & Land">Plots & Land</option>
                <option value="Residential">Residential</option>
                <option value="Cottages & Villas">Cottages & Villas</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>
            <button type="submit" className="primary-btn search-btn">
              <Search size={19} aria-hidden="true" />
              Search properties
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default SearchBar;