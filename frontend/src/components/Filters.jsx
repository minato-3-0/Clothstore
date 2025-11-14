import { useDispatch, useSelector } from "react-redux";
import { setFilters } from "../store/slices/productsSlice";

export default function Filters() {
  const filters = useSelector((s) => s.products.filters);
  const dispatch = useDispatch();
  function update(e) {
    const { name, value } = e.target;
    dispatch(setFilters({ ...filters, [name]: value }));
  }
  return (
    <div className="card p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <select name="gender" value={filters.gender || ""} onChange={update} className="input">
          <option value="">All</option>
          <option value="men">Men</option>
          <option value="women">Women</option>
          <option value="kids">Kids</option>
        </select>
        <select name="size" value={filters.size || ""} onChange={update} className="input">
          <option value="">Size</option>
          <option value="XS">XS</option>
          <option value="S">S</option>
          <option value="M">M</option>
          <option value="L">L</option>
          <option value="XL">XL</option>
        </select>
        <select name="color" value={filters.color || ""} onChange={update} className="input">
          <option value="">Color</option>
          <option value="black">Black</option>
          <option value="white">White</option>
          <option value="red">Red</option>
          <option value="blue">Blue</option>
          <option value="green">Green</option>
        </select>
        <select name="rating" value={filters.rating || ""} onChange={update} className="input">
          <option value="">Rating</option>
          <option value="4">4+</option>
          <option value="3">3+</option>
          <option value="2">2+</option>
        </select>
        <input name="price_min" value={filters.price_min || ""} onChange={update} placeholder="Min price" className="input" />
        <input name="price_max" value={filters.price_max || ""} onChange={update} placeholder="Max price" className="input" />
      </div>
    </div>
  );
}