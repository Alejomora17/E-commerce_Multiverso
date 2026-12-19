import { Navigate, Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import SocialFloat from "./components/SocialFloat";
import Home from "./pages/Home";
import Donations from "./pages/Donations";

/*
 * Versión de lanzamiento: solo Inicio y Donaciones.
 * La tienda (Store, ProductDetail, Cart, Checkout) sigue en /pages
 * pero está oculta. Para volver a activarla, recupera las rutas de
 * esta versión anterior en git y levanta el backend (server/).
 */
const App = () => {
  return (
    <>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/donaciones" element={<Donations />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />
      <SocialFloat />
    </>
  );
};

export default App;
