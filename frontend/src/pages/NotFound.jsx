import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div>
      <h1 className="page-title">Page not found</h1>
      <p className="info-text">The page you are looking for does not exist.</p>
      <Link to="/" className="link">Go to dashboard</Link>
    </div>
  );
}

export default NotFound;
