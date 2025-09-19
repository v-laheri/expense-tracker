import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import Subscriptions from "./pages/Subscriptions";
import Analytics from "./pages/Analytics";
import Profile from "./pages/Profile";
import Layout from "./components/ui/Layout";

function App() {
  const isLoggedIn = true;

  return (
    <Routes>
      {/* Login route */}
      <Route path="/" element={isLoggedIn ? <Navigate to="/dashboard" /> : <Login />} />

      {/* Protected routes wrapped with sidebar layout */}
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/subscriptions" element={<Subscriptions />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/profile" element={<Profile />} />
      </Route>
    </Routes>
  );
}

export default App;
