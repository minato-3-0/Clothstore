import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../store/slices/cartSlice";
import { fetchProduct } from "../store/slices/productsSlice";
import RatingStars from "../components/RatingStars";

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const product = useSelector((s) => s.products.active) || { id, name: "Sample", price: 49, description: "", images: [] };
  useEffect(() => {
    dispatch(fetchProduct(id));
  }, [dispatch, id]);
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        <img src={product.image || "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=1200"} alt={product.name} className="w-full h-96 object-cover rounded-lg" />
        <div className="grid grid-cols-4 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <img key={i} src={product.image || "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400"} alt="thumb" className="w-full h-24 object-cover rounded-md" />
          ))}
        </div>
      </div>
      <div>
        <div className="text-2xl font-semibold">{product.name}</div>
        <div className="mt-1 text-gray-500">SKU-{product.id}</div>
        <div className="mt-2">
          <RatingStars rating={4} />
        </div>
        <div className="mt-4 text-3xl font-bold">${product.price}</div>
        <div className="mt-6">
          <div className="font-medium mb-2">Size</div>
          <div className="flex gap-2">
            {["XS", "S", "M", "L", "XL"].map((s) => (
              <button key={s} className="btn-outline">{s}</button>
            ))}
          </div>
        </div>
        <button className="btn-primary mt-6" onClick={() => dispatch(addItem({ variantId: product.id, name: product.name, price: product.price }))}>Add to cart</button>
        <div className="mt-6 card p-4">
          <div className="font-semibold">Description</div>
          <div className="mt-2 text-sm text-gray-600 dark:text-gray-300">{product.description || ""}</div>
        </div>
        <div className="mt-6">
          <div className="text-xl font-semibold mb-2">Related Items</div>
          <div className="grid grid-cols-2 gap-4">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="card p-3">Related Product</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}