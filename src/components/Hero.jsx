import { MapPin } from "lucide-react";

import heroImage from "../assets/uttarakhand-hero.jpg";
import heroMobileImage from "../assets/uttarakhand-hero-mobile.webp";

function Hero() {
  return (
    <section className="hero">
      <picture>
        <source
          media="(max-width: 768px)"
          srcSet={heroMobileImage}
          type="image/webp"
        />

        <img
          src={heroImage}
          alt=""
          className="hero-image"
          loading="eager"
          fetchPriority="high"
        />
      </picture>
      <div className="hero-overlay" />
      <div className="container hero-content">
        <div className="hero-location">
          <MapPin size={16} aria-hidden="true" />
          <span>Uttarakhand, India</span>
        </div>
        <h1>Find your place in the hills.</h1>
        <p>Explore homes, cottages and land from across Uttarakhand.</p>
      </div>
    </section>
  );
}

export default Hero;