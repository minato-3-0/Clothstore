import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFilters, fetchProducts } from "../store/slices/productsSlice";

export default function SearchBar() {
  const [q, setQ] = useState("");
  const filters = useSelector((s) => s.products.filters);
  const dispatch = useDispatch();
  function submit(e) {
    e.preventDefault();
    const next = { ...filters, q };
    dispatch(setFilters(next));
    dispatch(fetchProducts(next));
  }
  return (
    <form onSubmit={submit} className="flex gap-2">
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" className="input" />
      <button className="btn-primary">Search</button>
    </form>
  );
}