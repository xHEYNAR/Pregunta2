// App.jsx
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";
import Navbar from "./components/layouts/Navbar";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import Home from "./pages/Home";
import PreguntasImagenes from "./pages/PreguntasImagenes";
import VerPregunta from "./pages/VerPregunta";
// import NotFound from "./pages/NotFound"; // crea uno simple si no lo tienesimport Navbar from "./components/layouts/Navbar";
import Footer from "./components/layouts/Footer";

import { isAuthenticated, isAdmin, hasRole } from "./services/authService";

// Protección de rutas para docentes
const DocenteRoute = () => {
  return isAuthenticated() && hasRole("profesor") ? (
    <Outlet />
  ) : (
    <Navigate to="/unauthorized" replace />
  );
};

// Protección de rutas para admin
const AdminRoute = () => {
  return isAuthenticated() && isAdmin() ? (
    <Outlet />
  ) : (
    <Navigate to="/unauthorized" replace />
  );
};

// Ruta inicial según login y rol
const LandingPage = () => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("userRole");

  if (token) {
    if (role === "admin") return <Navigate to="/admin" replace />;
    if (role === "profesor") return <Navigate to="/docente" replace />;
  }
  return <Navigate to="/login" replace />;
};

const Layout = () => {
  const token = localStorage.getItem("token");
  return (
    <>
      {!token && <Navbar />}
      <Outlet />
      {!token && <Footer />}
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Envoltorio general con Navbar/Footer si no está logeado */}
        <Route element={<Layout />}>
          <Route path="/login" element={<Login />} />
        </Route>

        {/* Admin protegido */}
        <Route path="/admin" element={<AdminRoute />}>
          <Route index element={<AdminDashboard />} />
        </Route>

        {/* Docente protegido */}
        <Route path="/docente" element={<DocenteRoute />}>
          <Route index element={<Home />} />
        </Route>

        {/* Rutas específicas del docente (también protegidas) */}
        <Route path="/crear-pregunta/imagen" element={<DocenteRoute />}>
          <Route index element={<PreguntasImagenes />} />
        </Route>
        <Route path="/ver-pregunta/:id" element={<DocenteRoute />}>
          <Route index element={<VerPregunta />} />
        </Route>

        {/* Página de bienvenida que redirige según el rol */}
        <Route path="/" element={<LandingPage />} />

        {/* Página no autorizada */}
        <Route
          path="/unauthorized"
          element={
            <div style={{ padding: "2rem" }}>
              <h1>No tienes permiso para acceder</h1>
            </div>
          }
        />

        {/* Fallback para rutas inexistentes */}
        {/* <Route path="*" element={<NotFound />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
