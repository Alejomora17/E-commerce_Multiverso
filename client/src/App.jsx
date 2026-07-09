import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import Cart from "./pages/Cart";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Store from "./pages/Store";
import Checkout from "./pages/Checkout";

const ComingSoon = ({ title, text }) => {
  return (
    <main className="page">
      <section className="page-card">
        <span className="eyebrow">Próxima sección</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </section>
    </main>
  );
};

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/fundacion"
          element={
            <ComingSoon
              title="Fundación Multiverso"
              text="Aquí construiremos la historia, misión, visión y propósito social de la fundación."
            />
          }
        />

        <Route path="/tienda" element={<Store />} />
        <Route path="/tienda/:idOrSlug" element={<ProductDetail />} />
        <Route path="/carrito" element={<Cart />} />

        <Route path="/checkout" element={<Checkout />} />

        <Route
          path="/donaciones"
          element={
            <ComingSoon
              title="Donaciones"
              text="Aquí crearemos el formulario de donaciones simuladas para la demo fullstack."
            />
          }
        />

        <Route
          path="/contacto"
          element={
            <ComingSoon
              title="Contacto"
              text="Aquí construiremos el formulario conectado al backend."
            />
          }
        />

        <Route
          path="*"
          element={
            <ComingSoon
              title="Página no encontrada"
              text="La ruta que intentaste visitar no existe."
            />
          }
        />
      </Routes>
    </>
  );
};

export default App;