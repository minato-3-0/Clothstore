import { Link } from "react-router-dom";

export default function ServerError() {
  return (
    <div className="text-center py-24">
      <div className="text-6xl font-bold">500</div>
      <div className="mt-2 text-gray-500">Server error</div>
      <Link to="/" className="btn-primary mt-6">Go home</Link>
    </div>
  );
}