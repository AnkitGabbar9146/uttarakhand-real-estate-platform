import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Building2, CheckCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  agency: "",
  location: "",
  registrationType: "",
  consent: false,
};

function AgentRegistration() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  }

  function validateForm() {
    const newErrors = {};

    if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Please enter your full name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      newErrors.phone = "Please enter a valid 10-digit mobile number.";
    }

    if (!formData.location.trim()) {
      newErrors.location = "Please enter your operating location.";
    }

    if (!formData.registrationType) {
      newErrors.registrationType = "Please select a registration type.";
    }

    if (!formData.consent) {
      newErrors.consent = "Please confirm before continuing.";
    }

    return newErrors;
  }
  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateForm();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  }
  function resetForm() {
    setFormData(initialForm);
    setErrors({});
    setSubmitted(false);
  }

  return (
    <>
      <Navbar />
      <main className="section registration-page">
        <div className="container">
          <Link to="/" className="back-link">
            <ArrowLeft size={18} aria-hidden="true" />
            Back to home
          </Link>
          <div className="registration-grid">
            <div className="registration-info">
              <Building2 size={48} aria-hidden="true" />
              <h1>Join our property network</h1>
              <p>
                Connect with potential buyers and tenants across
                Uttarakhand by joining our property platform.
              </p>
              <h3>Who can register?</h3>
              <ul>
                <li>Independent real estate agents</li>
                <li>Property owners</li>
                <li>Real estate agencies</li>
                <li>Builders and developers</li>
              </ul>
              <div className="registration-note">
                Please fill in all required details.
                Use sample information for this preview.
              </div>
            </div>
            <div className="registration-card">
              {submitted ? (
                <div className="registration-success" role="status">
                  <CheckCircle size={56} aria-hidden="true" />
                  <h2>Form validation successful</h2>
                  <p>
                    Thank you, {formData.fullName.trim()}.
                    Your details have passed the validation checks.
                    No registration has been submitted.
                  </p>
                  <button
                    type="button"
                    className="primary-btn"
                    onClick={resetForm}
                  >
                    Fill another form
                  </button>
                  <Link to="/" className="back-link">
                    Back to home
                  </Link>
                </div>
              ) : (
                <>
                  <h2>Agent registration</h2>
                  <p className="form-description">
                    Enter your details to preview the registration process.
                  </p>
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="registration-field">
                      <label htmlFor="fullName">Full name *</label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={handleChange}
                        autoComplete="name"
                        required
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby="fullName-error"
                      />
                      <span id="fullName-error" className="field-error">
                        {errors.fullName}
                      </span>
                    </div>
                    <div className="registration-field">
                      <label htmlFor="email">Email address *</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                        required
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby="email-error"
                      />
                      <span id="email-error" className="field-error">
                        {errors.email}
                      </span>
                    </div>
                    <div className="registration-field">
                      <label htmlFor="phone">Mobile number *</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="Enter 10-digit mobile number"
                        value={formData.phone}
                        onChange={handleChange}
                        autoComplete="tel-national"
                        required
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby="phone-error"
                      />
                      <span id="phone-error" className="field-error">
                        {errors.phone}
                      </span>
                    </div>
                    <div className="registration-field">
                      <label htmlFor="agency">
                        Agency or company name (optional)
                      </label>
                      <input
                        id="agency"
                        name="agency"
                        type="text"
                        placeholder="Enter agency name"
                        value={formData.agency}
                        onChange={handleChange}
                        autoComplete="organization"
                      />
                    </div>
                    <div className="registration-field">
                      <label htmlFor="agent-location">
                        Operating location *
                      </label>
                      <input
                        id="agent-location"
                        name="location"
                        type="text"
                        placeholder="e.g. Dehradun, Nainital"
                        value={formData.location}
                        onChange={handleChange}
                        required
                        aria-invalid={Boolean(errors.location)}
                        aria-describedby="location-error"
                      />
                      <span id="location-error" className="field-error">
                        {errors.location}
                      </span>
                    </div>
                    <div className="registration-field">
                      <label htmlFor="registrationType">
                        Registration type *
                      </label>
                      <select
                        id="registrationType"
                        name="registrationType"
                        value={formData.registrationType}
                        onChange={handleChange}
                        required
                        aria-invalid={Boolean(errors.registrationType)}
                        aria-describedby="type-error"
                      >
                        <option value="">Select type</option>
                        <option value="Agent">Real Estate Agent</option>
                        <option value="Owner">Property Owner</option>
                        <option value="Agency">Real Estate Agency</option>
                        <option value="Builder">Builder or Developer</option>
                      </select>
                      <span id="type-error" className="field-error">
                        {errors.registrationType}
                      </span>
                    </div>
                    <div className="registration-consent">
                      <label>
                        <input
                          type="checkbox"
                          name="consent"
                          checked={formData.consent}
                          onChange={handleChange}
                          required
                          aria-invalid={Boolean(errors.consent)}
                          aria-describedby="consent-error"
                        />
                        <span>
                          I understand that this is a registration preview.
                        </span>
                      </label>
                      <span id="consent-error" className="field-error">
                        {errors.consent}
                      </span>
                    </div>

                    <button
                      type="submit"
                      className="primary-btn registration-submit"
                    >
                      Preview registration
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default AgentRegistration;