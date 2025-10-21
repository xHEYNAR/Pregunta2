// src/routes/PrivateRoute.jsx
import { Navigate } from "react-router-dom";
import { isAuthenticated, hasRole } from "../services/authService";

const PrivateRoute = ({ element: Component, requiredRole }) => {
  if (!isAuthenticated()) return <Navigate to="/login" />;

  if (requiredRole && !hasRole(requiredRole))
    return <Navigate to="/unauthorized" />;

  return Component;
};

export default PrivateRoute;
