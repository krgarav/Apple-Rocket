import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard/Dashboard";
import Navbar from "./component/Navbar/Navbar";

import "./App.css";
import HomeNavbar from "./component/HomeNavbar/HomeNavbar";
import Auth from "./pages/Auth/Auth";
// Public route wrapper
const PublicRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? <Navigate to="/dashboard" replace /> : children;
};

const RootRedirect = () => {
  const token = localStorage.getItem("token");
  return token ? (
    <Navigate to="/dashboard" replace />
  ) : (
    <Navigate to="/auth" replace />
  );
};

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/auth" replace />;
};

export default function App() {
  return (
    <Routes>
      {/* Redirect for root path */}
      <Route path="/" element={<RootRedirect />} />

      <Route
        path="/auth"
        element={
          <PublicRoute>
            <HomeNavbar />
            <Auth />
          </PublicRoute>
        }
      />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Navbar title="Dashboard" />
            <Dashboard />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<Dashboard />} />
      </Route>
    </Routes>
  );
}
