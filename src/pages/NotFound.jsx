import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="section not-found">
      <div className="container">
        <h1>404</h1>
        <h2>Page not found</h2>
        <p>The page you are looking for does not exist.</p>
        <Link to="/" className="primary-btn">
          Back to home
        </Link>
      </div>
    </main>
  );
}

export default NotFound;