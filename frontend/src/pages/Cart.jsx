import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { removeItem, updateItemQty, clearCart } from "../store/slices/cartSlice";

export default function Cart() {
  const { items, coupon } = useSelector((s) => s.cart);
  const dispatch = useDispatch();
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const discount = coupon ? Math.min(subtotal * 0.1, 20) : 0;
  const shipping = items.length ? 5 : 0;
  const total = subtotal - discount + shipping;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-4">
        {items.length === 0 ? (
          <div className="card p-6">Your cart is empty</div>
        ) : (
          items.map((i) => (
            <div key={i.variantId} className="card p-4 flex items-center justify-between">
              <div>
                <div className="font-medium">{i.name}</div>
                <div className="text-sm text-gray-500">${i.price}</div>
              </div>
              <div className="flex items-center gap-2">
                <input type="number" min="1" value={i.quantity} onChange={(e) => dispatch(updateItemQty({ variantId: i.variantId, quantity: parseInt(e.target.value, 10) }))} className="input w-20" />
                <button className="btn-outline" onClick={() => dispatch(removeItem(i.variantId))}>Remove</button>
              </div>
            </div>
          ))
        )}
        {items.length > 0 && (
          <button className="btn-outline" onClick={() => dispatch(clearCart())}>Clear Cart</button>
        )}
      </div>
      <div className="card p-6">
        <div className="text-xl font-semibold">Summary</div>
        <div className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
          <div className="flex justify-between"><span>Discount</span><span>${discount.toFixed(2)}</span></div>
          <div className="flex justify-between"><span>Shipping</span><span>${shipping.toFixed(2)}</span></div>
          <div className="flex justify-between font-semibold text-lg"><span>Total</span><span>${total.toFixed(2)}</span></div>
        </div>
        <Link to="/checkout" className="btn-primary mt-4 w-full text-center">Checkout</Link>
      </div>
    </div>
  );
}