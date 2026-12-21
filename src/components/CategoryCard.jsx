import { ArrowRight } from "lucide-react";
function CategoryCard({ title, description, icon: Icon, onSelect }) {
  return (
    <button
      type="button"
      className="category-card"
      onClick={() => onSelect(title)}
    >
      <div className="category-icon">
        <Icon size={26} aria-hidden="true" />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="category-link">
        Explore properties
        <ArrowRight size={16} aria-hidden="true" />
      </span>
    </button>
  );
}

export default CategoryCard;