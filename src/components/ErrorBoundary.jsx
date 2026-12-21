import { Component } from "react";
import { AlertCircle } from "lucide-react";
class ErrorBoundary extends Component {
  state = {
    hasError: false,
  };
  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }
  render() {
    if (this.state.hasError) {
      return (
        <main className="error-page">
          <div className="error-content">
            <AlertCircle size={48} aria-hidden="true" />
            <h1>Something went wrong</h1>
            <p>
              We encountered an unexpected error.
              Please try refreshing the page.
            </p>
            <button
              type="button"
              className="primary-btn"
              onClick={() => window.location.reload()}
            >
              Refresh page
            </button>
            <a href="/" className="back-link">
              Back to home
            </a>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;