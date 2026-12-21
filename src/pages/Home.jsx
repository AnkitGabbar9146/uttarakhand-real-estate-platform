import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import PropertyCategories from "../components/PropertyCategories";
import FeaturedProperties from "../components/FeaturedProperties";
import LocationSection from "../components/LocationSection";
import HowItWorks from "../components/HowItWorks";
import AgentSection from "../components/AgentSection";
import Footer from "../components/Footer";

function Home() {
  const navigate = useNavigate();
  function handleSearch(filters) {
    const params = new URLSearchParams();
    if (filters.transactionType && filters.transactionType !== "Any") {
      params.set("transactionType", filters.transactionType);
    }
    if (filters.location) {
      params.set("location", filters.location);
    }
    if (filters.propertyType) {
      params.set("propertyType", filters.propertyType);
    }
    const query = params.toString();
    navigate(query ? `/properties?${query}` : "/properties");
  }
  function handleCategory(category) {
    handleSearch({ propertyType: category });
  }
  function handleLocation(location) {
    handleSearch({ location });
  }
  function handleAgentRegistration() {
    navigate("/agents/register");
  }
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SearchBar onSearch={handleSearch} />
        <PropertyCategories onSelect={handleCategory} />
        <FeaturedProperties />
        <LocationSection onSelect={handleLocation} />
        <HowItWorks />
        <AgentSection onRegister={handleAgentRegistration} />
      </main>
      <Footer />
    </>
  );
}

export default Home;