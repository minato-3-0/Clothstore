import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center py-24">
      <div className="text-6xl font-bold">404</div>
      <div className="mt-2 text-gray-500">Page not found</div>
      <Link to="/" className="btn-primary mt-6">Go home</Link>
    </div>
  );
}