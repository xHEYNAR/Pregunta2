import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Formulario from "../pages/PreguntasImagenes";
import VerPregunta from "../pages/VerPregunta";
import Login from "../pages/Login";
import PrivateRoute from "./PrivateRoute"; // <-- Nuevo

function RouterDocente() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* Rutas protegidas */}
        <Route path="/" element={<PrivateRoute element={<Home />} />} />
        <Route path="/home" element={<PrivateRoute element={<Home />} />} />
        <Route
          path="/crear-pregunta/imagen"
          element={<PrivateRoute element={<Formulario />} />}
        />
        <Route
          path="/ver-pregunta/:id"
          element={<PrivateRoute element={<VerPregunta />} />}
        />
      </Routes>
    </Router>
  );
}

export default RouterDocente;
