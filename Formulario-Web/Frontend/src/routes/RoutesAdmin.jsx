// src/routes/RoutesAdmin.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminDashboard from "../pages/AdminDashboard";
import Login from "../pages/Login";
import PrivateRoute from "./PrivateRoute";

function RouterAdmin() {
  return (
    <Router>
      <Routes>
        {/* Ruta pública para login */}
        <Route path="/login" element={<Login />} />

        {/* Ruta privada solo para ADMIN */}
        <Route
          path="/admin"
          element={
            <PrivateRoute element={<AdminDashboard />} requiredRole="admin" />
          }
        />

        {/* Página de acceso no autorizado (opcional) */}
        <Route
          path="/unauthorized"
          element={
            <h2 style={{ textAlign: "center", marginTop: "100px" }}>
              Acceso no autorizado
            </h2>
          }
        />
      </Routes>
    </Router>
  );
}

export default RouterAdmin;
