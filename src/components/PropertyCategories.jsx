import { Mountain, House, Trees, Building2 } from "lucide-react";
import CategoryCard from "./CategoryCard";
const categories = [
  {
    id: 1,
    title: "Plots & Land",
    description: "Residential and agricultural plots",
    icon: Mountain,
  },
  {
    id: 2,
    title: "Residential",
    description: "Apartments and independent homes",
    icon: House,
  },
  {
    id: 3,
    title: "Cottages & Villas",
    description: "Hill cottages and peaceful retreats",
    icon: Trees,
  },
  {
    id: 4,
    title: "Commercial",
    description: "Shops, offices and business spaces",
    icon: Building2,
  },
];
function PropertyCategories({ onSelect }) {
  function handleCategory(category) {
    if (onSelect) {
      onSelect(category);
    }
  }
  return (
    <section className="section property-categories">
      <div className="container">
        <div className="section-heading">
          <h2>Explore by property type</h2>
          <p>Find the right property for your needs.</p>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              title={category.title}
              description={category.description}
              icon={category.icon}
              onSelect={handleCategory}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default PropertyCategories;