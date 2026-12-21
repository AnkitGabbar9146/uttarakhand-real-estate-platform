import { Search, ClipboardList, Handshake } from "lucide-react";
const steps = [
  {
    id: 1,
    icon: Search,
    title: "Search properties",
    description:
      "Search properties by location, property type and transaction type.",
  },
  {
    id: 2,
    icon: ClipboardList,
    title: "Explore property details",
    description:
      "View property images, prices, location and available features.",
  },
  {
    id: 3,
    icon: Handshake,
    title: "Find the right property",
    description:
      "Compare available properties and choose one that suits your needs.",
  },
];
function HowItWorks() {
  return (
    <section className="section how-it-works" id="how-it-works">
      <div className="container">
        <div className="section-heading">
          <h2>How it works</h2>
          <p>Find your next property in three simple steps.</p>
        </div>
        <div className="steps-grid">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <article className="step-card" key={step.id}>
                <div className="step-icon">
                  <Icon size={28} aria-hidden="true" />
                </div>
                <span className="step-number">Step 0{step.id}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;