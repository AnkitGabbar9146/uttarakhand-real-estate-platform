import { ArrowRight, CheckCircle } from "lucide-react";
function AgentSection({ onRegister }) {
  function handleRegister() {
    if (onRegister) {
      onRegister();
    }
  }
  return (
    <section className="section agent-section" id="agents">
      <div className="container">
        <div className="agent-banner">
          <div className="agent-content">
            <span className="agent-label">
              For property owners and agents
            </span>
            <h2>List your property with us</h2>
            <p>
              Connect with people looking for homes, land and commercial
              properties across Uttarakhand.
            </p>
            <ul className="agent-benefits">
              <li>
                <CheckCircle size={18} aria-hidden="true" />
                Reach potential buyers and tenants
              </li>
              <li>
                <CheckCircle size={18} aria-hidden="true" />
                Showcase your property details
              </li>
              <li>
                <CheckCircle size={18} aria-hidden="true" />
                Grow your local property network
              </li>
            </ul>
            <button
              type="button"
              className="agent-btn"
              onClick={handleRegister}
            >
              Register as an agent
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AgentSection;