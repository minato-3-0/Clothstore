import { Link, Routes, Route, NavLink } from "react-router-dom";

function Profile() {
  return (
    <div className="card p-6 space-y-4">
      <div className="text-xl font-semibold">Profile</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input className="input" placeholder="Name" />
        <input className="input" placeholder="Email" />
      </div>
      <button className="btn-primary">Save</button>
    </div>
  );
}

function Orders() {
  return (
    <div className="card p-6">
      <div className="text-xl font-semibold mb-4">Orders</div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left">
              <th className="p-2">Order</th>
              <th className="p-2">Date</th>
              <th className="p-2">Status</th>
              <th className="p-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 3 }).map((_, i) => (
              <tr key={i} className="border-t">
                <td className="p-2"><Link to={`/orders/${i + 1}`}>#{i + 1}</Link></td>
                <td className="p-2">2025-01-01</td>
                <td className="p-2">Shipped</td>
                <td className="p-2">$120.00</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Wishlist() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="card p-4">Wishlist Item {i + 1}</div>
      ))}
    </div>
  );
}

function Settings() {
  return (
    <div className="card p-6 space-y-4">
      <div className="text-xl font-semibold">Settings</div>
      <div className="flex items-center gap-2">
        <input type="checkbox" />
        <span>Marketing emails</span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <aside className="card p-4">
        <nav className="space-y-2">
          <NavLink to="profile" className={({ isActive }) => isActive ? "text-accent" : ""}>Profile</NavLink>
          <NavLink to="orders" className={({ isActive }) => isActive ? "text-accent" : ""}>Orders</NavLink>
          <NavLink to="wishlist" className={({ isActive }) => isActive ? "text-accent" : ""}>Wishlist</NavLink>
          <NavLink to="settings" className={({ isActive }) => isActive ? "text-accent" : ""}>Settings</NavLink>
        </nav>
      </aside>
      <section className="lg:col-span-3">
        <Routes>
          <Route path="profile" element={<Profile />} />
          <Route path="orders" element={<Orders />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="settings" element={<Settings />} />
        </Routes>
      </section>
    </div>
  );
}