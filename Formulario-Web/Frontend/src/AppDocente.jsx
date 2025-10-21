import RouterDocente from "./routes/RoutesDocente";
import Navbar from "./components/layouts/Navbar";
import Footer from "./components/layouts/Footer";

function AppDocente() {
  return (
    <>
      <Navbar />
      <RouterDocente />;
      <Footer />
    </>
  );
}

export default AppDocente;