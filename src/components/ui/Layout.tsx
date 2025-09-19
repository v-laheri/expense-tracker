// src/components/Layout.tsx
import { Outlet, Link, useNavigate } from "react-router-dom";
import { Home, CreditCard, BarChart3, User, List } from "lucide-react";

export default function Layout() {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col p-4 space-y-6">
        <h1 className="text-2xl font-bold">Tracker</h1>
        <nav className="flex flex-col space-y-4">
          <Link to="/dashboard" className="hover:text-gray-300 flex gap-2">
            <Home size={18}/> Dashboard
          </Link>
          <Link to="/expenses" className="hover:text-gray-300 flex gap-2">
            <List size={18}/> Expenses
          </Link>
          <Link to="/subscriptions" className="hover:text-gray-300 flex gap-2">
            <CreditCard size={18}/> Subscriptions
          </Link>
          <Link to="/analytics" className="hover:text-gray-300 flex gap-2">
            <BarChart3 size={18}/> Analytics
          </Link>
          <Link to="/profile" className="hover:text-gray-300 flex gap-2">
            <User size={18}/> Profile
          </Link>
        </nav>
        <button
          onClick={() => navigate("/")}
          className="mt-auto bg-red-500 hover:bg-red-600 px-3 py-2 rounded-lg"
        >
          Logout
        </button>
      </aside>

      {/* Page Content */}
      <main className="flex-1 bg-gray-50 p-6 overflow-y-auto">
        <Outlet /> {/* ✅ renders the active page here */}
      </main>
    </div>
  );
}
