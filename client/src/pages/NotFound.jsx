import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="container-page py-24 text-center">
    <p className="font-display text-7xl font-semibold text-clinical-200">404</p>
    <h1 className="font-display text-2xl font-semibold text-ink mt-2">Page not found</h1>
    <p className="text-dusk-500 mt-2">The page you're looking for doesn't exist or has moved.</p>
    <Link to="/" className="btn-primary mt-6 inline-flex">Back to home</Link>
  </div>
);

export default NotFound;
