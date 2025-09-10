import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRole }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // not logged in → go to login
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // logged in but role mismatch → go to products
  if (allowedRole && role !== allowedRole) {
    return <Navigate to="/products" replace />;
  }

  return children;
}

export default ProtectedRoute;
