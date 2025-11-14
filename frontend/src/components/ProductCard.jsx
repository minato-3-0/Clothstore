import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addItem } from "../store/slices/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const variant = product.variants && product.variants[0] ? product.variants[0] : { id: product.id, price: product.price };
  return (
    <div className="card p-4">
      <Link to={`/product/${product.id}`} className="block">
        <img src={product.image || "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800"} alt={product.name} className="w-full h-48 object-cover rounded-md" />
        <div className="mt-3 font-medium">{product.name}</div>
        <div className="text-sm text-gray-500">{product.brand || "Brand"}</div>
        <div className="mt-1 font-semibold">${variant.price || product.price || 0}</div>
      </Link>
      <button className="btn-primary mt-3 w-full" onClick={() => dispatch(addItem({ variantId: variant.id, name: product.name, price: variant.price || product.price || 0 }))}>Add to cart</button>
    </div>
  );
}