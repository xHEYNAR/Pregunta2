import RouterAdmin from "./routes/RoutesAdmin";
import Navbar from "./components/layouts/Navbar";
import Footer from "./components/layouts/Footer";

function AppDocente() {
  return (
    <>
      <Navbar />
      <RouterAdmin />;
      <Footer />
    </>
  );
}

export default AppDocente;
