import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { site } from "../data/siteContent";

const Navbar = () => {
    const [logoFailed, setLogoFailed] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    // Cierra el menú con la tecla Escape
    useEffect(() => {
        if (!menuOpen) return;
        const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [menuOpen]);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className={`navbar ${menuOpen ? "navbar--open" : ""}`}>
            <Link to="/" className="navbar__brand" onClick={closeMenu}>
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

            <nav id="menu-principal" className="navbar__links">
                <NavLink to="/" end onClick={closeMenu}>Inicio</NavLink>
                <Link to="/#quienes-somos" onClick={closeMenu}>Quiénes somos</Link>
                <Link to="/#fundadores" onClick={closeMenu}>Fundadores</Link>
            </nav>

            <div className="navbar__actions">
                <Link to="/donaciones" className="btn btn--primary" onClick={closeMenu}>
                    Donar
                </Link>

                <button
                    type="button"
                    className="navbar__toggle"
                    aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
                    aria-expanded={menuOpen}
                    aria-controls="menu-principal"
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </header>
    );
};

export default Navbar;
