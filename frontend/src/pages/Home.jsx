import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";

const sample = [
  { id: 1, name: "Classic Tee", price: 29, image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800" },
  { id: 2, name: "Denim Jacket", price: 89, image: "https://images.unsplash.com/photo-1520975682038-72dc8b588c12?w=800" },
  { id: 3, name: "Summer Dress", price: 59, image: "https://images.unsplash.com/photo-1520974721577-4c2a1a7d87b0?w=800" }
];

export default function Home() {
  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-xl">
        <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600" alt="Hero" className="w-full h-64 sm:h-96 object-cover" />
        <div className="absolute inset-0 bg-black/40 flex items-center">
          <div className="container-page">
            <div className="text-white text-3xl sm:text-5xl font-bold">New Season Arrivals</div>
            <Link to="/shop" className="btn-primary mt-4">Shop Now</Link>
          </div>
        </div>
      </section>
      <section>
        <div className="text-2xl font-semibold mb-4">Categories</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <Link to="/shop?gender=men" className="card p-6 text-center">Men</Link>
          <Link to="/shop?gender=women" className="card p-6 text-center">Women</Link>
          <Link to="/shop?gender=kids" className="card p-6 text-center">Kids</Link>
        </div>
      </section>
      <section>
        <div className="text-2xl font-semibold mb-4">Trending</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sample.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
}