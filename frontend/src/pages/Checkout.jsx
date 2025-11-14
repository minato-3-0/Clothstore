import { useSelector } from "react-redux";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Checkout() {
  const { items } = useSelector((s) => s.cart);
  const [address, setAddress] = useState({ name: "", line1: "", city: "", state: "", zip: "", country: "" });
  const [payment, setPayment] = useState({ number: "", expiry: "", cvc: "" });
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0) + (items.length ? 5 : 0);
  function placeOrder() {}
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="card p-6">
          <div className="text-xl font-semibold">Shipping Address</div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input className="input" placeholder="Full name" value={address.name} onChange={(e) => setAddress({ ...address, name: e.target.value })} />
            <input className="input" placeholder="Address" value={address.line1} onChange={(e) => setAddress({ ...address, line1: e.target.value })} />
            <input className="input" placeholder="City" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} />
            <input className="input" placeholder="State" value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} />
            <input className="input" placeholder="ZIP" value={address.zip} onChange={(e) => setAddress({ ...address, zip: e.target.value })} />
            <input className="input" placeholder="Country" value={address.country} onChange={(e) => setAddress({ ...address, country: e.target.value })} />
          </div>
        </div>
        <div className="card p-6">
          <div className="text-xl font-semibold">Payment</div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input className="input" placeholder="Card number" value={payment.number} onChange={(e) => setPayment({ ...payment, number: e.target.value })} />
            <input className="input" placeholder="MM/YY" value={payment.expiry} onChange={(e) => setPayment({ ...payment, expiry: e.target.value })} />
            <input className="input" placeholder="CVC" value={payment.cvc} onChange={(e) => setPayment({ ...payment, cvc: e.target.value })} />
          </div>
        </div>
      </div>
      <div className="card p-6">
        <div className="text-xl font-semibold">Order Summary</div>
        <div className="mt-4 space-y-2 text-sm">
          {items.map((i) => (
            <div key={i.variantId} className="flex justify-between"><span>{i.name} x{i.quantity}</span><span>${(i.price * i.quantity).toFixed(2)}</span></div>
          ))}
          <div className="flex justify-between"><span>Shipping</span><span>${(items.length ? 5 : 0).toFixed(2)}</span></div>
          <div className="flex justify-between font-semibold text-lg"><span>Total</span><span>${total.toFixed(2)}</span></div>
        </div>
        <button className="btn-primary mt-4 w-full" onClick={placeOrder}>Place Order</button>
        <Link to="/cart" className="btn-outline mt-2 w-full text-center">Back to cart</Link>
      </div>
    </div>
  );
}