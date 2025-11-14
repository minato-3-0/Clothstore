import { Routes, Route, NavLink } from "react-router-dom";

function ProductTable() {
  return (
    <div className="card p-6">
      <div className="text-xl font-semibold mb-4">Products</div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left">
              <th className="p-2">Name</th>
              <th className="p-2">SKU</th>
              <th className="p-2">Price</th>
              <th className="p-2">Stock</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 5 }).map((_, i) => (
              <tr key={i} className="border-t">
                <td className="p-2">Product {i + 1}</td>
                <td className="p-2">SKU-{i + 1}</td>
                <td className="p-2">$49</td>
                <td className="p-2">20</td>
                <td className="p-2"><button className="btn-outline">Edit</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function OrdersTable() {
  return (
    <div className="card p-6">
      <div className="text-xl font-semibold mb-4">Orders</div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left">
              <th className="p-2">Order</th>
              <th className="p-2">Customer</th>
              <th className="p-2">Date</th>
              <th className="p-2">Status</th>
              <th className="p-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 5 }).map((_, i) => (
              <tr key={i} className="border-t">
                <td className="p-2">#{i + 100}</td>
                <td className="p-2">John Doe</td>
                <td className="p-2">2025-01-01</td>
                <td className="p-2">Paid</td>
                <td className="p-2">$99</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SalesSummary() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      <div className="card p-4"><div className="text-sm">Revenue</div><div className="text-2xl font-bold">$12,450</div></div>
      <div className="card p-4"><div className="text-sm">Orders</div><div className="text-2xl font-bold">1,023</div></div>
      <div className="card p-4"><div className="text-sm">Conversion</div><div className="text-2xl font-bold">3.2%</div></div>
    </div>
  );
}

export default function Admin() {
  return (
    <div className="space-y-6">
      <SalesSummary />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <aside className="card p-4">
          <nav className="space-y-2">
            <NavLink to="products" className={({ isActive }) => isActive ? "text-accent" : ""}>Products</NavLink>
            <NavLink to="orders" className={({ isActive }) => isActive ? "text-accent" : ""}>Orders</NavLink>
          </nav>
        </aside>
        <section className="lg:col-span-2">
          <Routes>
            <Route path="products" element={<ProductTable />} />
            <Route path="orders" element={<OrdersTable />} />
          </Routes>
        </section>
      </div>
    </div>
  );
}