import { useState } from "react";
import { Link, NavLink } from "react-router";
import { site } from "../data/siteContent";

const Navbar = () => {
    const [logoFailed, setLogoFailed] = useState(false);

    return (
        <header className="navbar">
            <Link to="/" className="navbar__brand">
                {logoFailed ? (
                    <span>Multiverso</span>
                ) : (
                    <img
                        src={site.logo}
                        alt={site.name}
                        className="navbar__logo"
                        onError={() => setLogoFailed(true)}
                    />
                )}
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
