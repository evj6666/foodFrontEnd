import { Outlet, Navigate } from "react-router-dom";

const ProtectedRoutes = ({ requiredRole }) => {
  // Temporary auth guard until full auth logic is available.
  // Replace with real login / role checks as needed.
  const isAuthenticated = true;
  // Read a dev role from localStorage so you can switch between 'customer' and 'admin' during testing.
  // In the browser console run: localStorage.setItem('userRole','admin'); location.reload();
  const userRole = typeof window !== "undefined" ? localStorage.getItem("userRole") || "customer" : "customer";

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && userRole !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoutes;
