import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="brand" onClick={closeMenu}>
          <div>
            <h2>Uttarakhand</h2>
            <span>REAL ESTATE</span>
          </div>
        </Link>
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
        <nav
          id="main-navigation"
          className={`nav-links ${menuOpen ? "active" : ""}`}
          aria-label="Main navigation"
        >
          <Link to="/properties?transactionType=Buy" onClick={closeMenu}>
            Buy
          </Link>
          <Link to="/properties?transactionType=Rent" onClick={closeMenu}>
            Rent
          </Link>
          <Link to="/properties?transactionType=Lease" onClick={closeMenu}>
            Lease
          </Link>
          <Link to="/properties" onClick={closeMenu}>
            Explore
          </Link>
          <Link
            to="/agents/register"
            className="primary-btn"
            onClick={closeMenu}
          >
            List a property
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;