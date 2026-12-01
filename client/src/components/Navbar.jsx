import { Link, NavLink } from "react-router";
import { site } from "../data/siteContent";

const Navbar = () => {
    return (
        <header className="navbar">
            <Link to="/" className="navbar__brand">
                <img
                    src={site.logo}
                    alt={`Logo ${site.name}`}
                    className="navbar__logo"
                    onError={(event) => {
                        event.currentTarget.style.display = "none";
                    }}
                />
                <span>Multiverso</span>
            </Link>

            <nav className="navbar__links">
                <NavLink to="/" end>Inicio</NavLink>
                <Link to="/#quienes-somos">Quiénes somos</Link>
                <Link to="/#fundadores">Fundadores</Link>
            </nav>

            <Link to="/donaciones" className="btn btn--primary">
                Donar
            </Link>
        </header>
    );
};

export default Navbar;
