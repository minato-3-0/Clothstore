import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../store/slices/authSlice";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const status = useSelector((s) => s.auth.status);
  const dispatch = useDispatch();
  function submit(e) {
    e.preventDefault();
    dispatch(login(form));
  }
  return (
    <div className="max-w-md mx-auto card p-6">
      <div className="text-2xl font-semibold mb-4">Login</div>
      <form onSubmit={submit} className="space-y-3">
        <input className="input" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="input" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button className="btn-primary w-full" disabled={status === "loading"}>{status === "loading" ? "Loading" : "Login"}</button>
      </form>
    </div>
  );
}