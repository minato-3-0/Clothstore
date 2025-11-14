import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../store/slices/productsSlice";
import ProductCard from "../components/ProductCard";
import Filters from "../components/Filters";
import SearchBar from "../components/SearchBar";

export default function Shop() {
  const { items, status } = useSelector((s) => s.products);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProducts({}));
  }, [dispatch]);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="text-2xl font-semibold">Shop</div>
        <SearchBar />
      </div>
      <Filters />
      {status === "loading" ? (
        <div>Loading...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {(items.length ? items : Array.from({ length: 9 }).map((_, idx) => ({ id: idx + 10, name: "Sample Product", price: 49, image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800" }))).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}