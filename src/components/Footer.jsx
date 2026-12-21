import { Link } from "react-router-dom";
const popularLocations = ["Dehradun", "Nainital", "Mussoorie", "Rishikesh"];
const currentYear = new Date().getFullYear();
function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <Link to="/" className="footer-brand">
              <div>
                <h3>Uttarakhand</h3>
                <span>REAL ESTATE</span>
              </div>
            </Link>
            <p>
              Explore homes, cottages, land and commercial properties
              across the beautiful state of Uttarakhand.
            </p>
          </div>
          <div className="footer-column">
            <h3>Explore Properties</h3>
            <ul>
              <li>
                <Link to="/properties?transactionType=Buy">
                  Buy Property
                </Link>
              </li>
              <li>
                <Link to="/properties?transactionType=Rent">
                  Rent Property
                </Link>
              </li>
              <li>
                <Link to="/properties?transactionType=Lease">
                  Lease Property
                </Link>
              </li>
              <li>
                <Link to="/#locations">Explore Locations</Link>
              </li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Quick Links</h3>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/#how-it-works">How It Works</Link>
              </li>
              <li>
                <Link to="/agents/register">Agent Registration</Link>
              </li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Popular Locations</h3>
            <ul>
              {popularLocations.map((location) => (
                <li key={location}>
                  <Link
                    to={`/properties?location=${encodeURIComponent(location)}`}
                  >
                    {location}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {currentYear} Uttarakhand Real Estate. All rights reserved.</p>
          <p>Discover your place in the hills.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;