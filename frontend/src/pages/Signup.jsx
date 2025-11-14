import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { signup } from "../store/slices/authSlice";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const status = useSelector((s) => s.auth.status);
  const dispatch = useDispatch();
  function submit(e) {
    e.preventDefault();
    dispatch(signup(form));
  }
  return (
    <div className="max-w-md mx-auto card p-6">
      <div className="text-2xl font-semibold mb-4">Sign Up</div>
      <form onSubmit={submit} className="space-y-3">
        <input className="input" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="input" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="input" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button className="btn-primary w-full" disabled={status === "loading"}>{status === "loading" ? "Loading" : "Create account"}</button>
      </form>
    </div>
  );
}