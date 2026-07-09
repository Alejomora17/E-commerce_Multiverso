import { Link } from "react-router";

const Home = () => {
    return (
        <main className="home">
            <section className="hero">
                <div className="hero__content">
                    <span className="eyebrow">Fundación Multiverso</span>

                    <h1>
                        Un e-commerce solidario para apoyar múltiples universos.
                    </h1>

                    <p>
                        Multiverso es una iniciativa social enfocada en cuidadores,
                        familias y comunidades en condición de vulnerabilidad. Esta
                        plataforma demo integra sitio institucional, tienda solidaria y
                        donaciones simuladas.
                    </p>

                    <div className="hero__actions">
                        <Link to="/tienda" className="btn btn--primary">
                            Ver tienda
                        </Link>

                        <Link to="/fundacion" className="btn btn--ghost">
                            Conocer fundación
                        </Link>
                    </div>
                </div>

                <div className="hero__visual">
                    <div className="orb orb--cyan"></div>
                    <div className="orb orb--pink"></div>

                    <div className="hero-card">
                        <span>Demo Fullstack</span>
                        <h2>React + Node + PostgreSQL</h2>
                        <p>
                            Productos, categorías, API REST y base de datos conectada con
                            Prisma.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;