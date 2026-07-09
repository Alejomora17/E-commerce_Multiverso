import { Link, NavLink } from "react-router";
import { useCart } from "../context/CartContext";

const Navbar = () => {
    const { cartCount } = useCart();

    return (
        <header className="navbar">
            <Link to="/" className="navbar__brand">
                <img
                    src="/logo-multiverso.png"
                    alt="Logo Fundación Multiverso"
                    className="navbar__logo"
                    onError={(event) => {
                        event.currentTarget.style.display = "none";
                    }}
                />
                <span>Multiverso</span>
            </Link>

            <nav className="navbar__links">
                <NavLink to="/">Inicio</NavLink>
                <NavLink to="/fundacion">Fundación</NavLink>
                <NavLink to="/tienda">Tienda</NavLink>
                <NavLink to="/donaciones">Donaciones</NavLink>
                <NavLink to="/contacto">Contacto</NavLink>
            </nav>

            <Link to="/carrito" className="navbar__cart">
                Carrito
                <span>{cartCount}</span>
            </Link>
        </header>
    );
};

export default Navbar;