import { useState } from "react";

export default function ResetPassword() {
  const [email, setEmail] = useState("");
  function submit(e) {
    e.preventDefault();
  }
  return (
    <div className="max-w-md mx-auto card p-6">
      <div className="text-2xl font-semibold mb-4">Reset Password</div>
      <form onSubmit={submit} className="space-y-3">
        <input className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button className="btn-primary w-full">Send reset link</button>
      </form>
    </div>
  );
}