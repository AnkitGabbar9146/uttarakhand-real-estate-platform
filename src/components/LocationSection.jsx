import { MapPin, ArrowRight } from "lucide-react";
const locations = [
  {
    id: 1,
    name: "Dehradun",
    description: "City living & modern homes",
  },
  {
    id: 2,
    name: "Nainital",
    description: "Lakeside & hill properties",
  },
  {
    id: 3,
    name: "Mussoorie",
    description: "Scenic mountain homes",
  },
  {
    id: 4,
    name: "Rishikesh",
    description: "Riverside & peaceful living",
  },
  {
    id: 5,
    name: "Mukteshwar",
    description: "Hill cottages & retreats",
  },
  {
    id: 6,
    name: "Ranikhet",
    description: "Nature & hillside plots",
  },
];
function LocationSection({ onSelect }) {
  function handleLocation(locationName) {
    if (onSelect) {
      onSelect(locationName);
    }
  }
  return (
    <section className="section location-section" id="locations">
      <div className="container">
        <div className="section-heading">
          <h2>Explore popular locations</h2>
          <p>Discover properties across the beautiful towns of Uttarakhand.</p>
        </div>
        <div className="location-grid">
          {locations.map((location) => (
            <button
              key={location.id}
              type="button"
              className="location-card"
              onClick={() => handleLocation(location.name)}
            >
              <div className="location-icon">
                <MapPin size={24} aria-hidden="true" />
              </div>
              <h3>{location.name}</h3>
              <p>{location.description}</p>
              <span className="location-link">
                Explore properties
                <ArrowRight size={16} aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LocationSection;