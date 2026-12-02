import { Link } from "react-router";
import Photo from "../components/Photo";
import { about, founders, hero, inspiration, mission, vision } from "../data/siteContent";

const Home = () => {
    return (
        <main className="home">
            <section className="hero" id="inicio">
                <div className="hero__content">
                    <span className="eyebrow">{hero.eyebrow}</span>
                    <h1>{hero.title}</h1>
                    <p>{hero.text}</p>

                    <div className="hero__actions">
                        <Link to="/donaciones" className="btn btn--primary">
                            Quiero donar
                        </Link>
                        <a href="#quienes-somos" className="btn btn--ghost">
                            Conócenos
                        </a>
                    </div>
                </div>

                <div className="hero__visual">
                    <div className="orb orb--cyan"></div>
                    <div className="orb orb--pink"></div>
                    <div className="hero-card">
                        <span>{hero.cardTitle}</span>
                        <p>{hero.cardText}</p>
                    </div>
                </div>
            </section>

            <section className="section" id="quienes-somos">
                <span className="eyebrow">Fundación</span>
                <h2 className="section__title">{about.title}</h2>
                <div className="section__text">
                    {about.paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                    ))}
                </div>
            </section>

            <section className="section mv-grid" id="mision">
                <article className="page-card">
                    <span className="eyebrow">{mission.title}</span>
                    {[].concat(mission.text).map((t, i) => <p key={i}>{t}</p>)}
                </article>
                <article className="page-card">
                    <span className="eyebrow">{vision.title}</span>
                    {[].concat(vision.text).map((t, i) => <p key={i}>{t}</p>)}
                </article>
            </section>

            <section className="section" id="inspiracion">
                <span className="eyebrow">Por quienes empezó todo</span>
                <h2 className="section__title">{inspiration.title}</h2>
                <p className="section__lead">{inspiration.text}</p>

                <div className="kids-grid">
                    {inspiration.kids.map((kid, i) => (
                        <figure key={i} className="kid-card">
                            <Photo src={kid.photo} alt={kid.name} className="photo--kid" />
                            <figcaption>
                                <strong>{kid.name}</strong>
                                {kid.caption && <span>{kid.caption}</span>}
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </section>

            <section className="section" id="fundadores">
                <span className="eyebrow">Equipo</span>
                <h2 className="section__title">{founders.title}</h2>

                <div className="founders-list">
                    {founders.people.map((person, i) => (
                        <article key={i} className="founder-card page-card">
                            <Photo src={person.photo} alt={person.name} className="photo--round" />
                            <div className="founder-card__body">
                                <strong className="founder-card__name">{person.name}</strong>
                                <span className="founder-card__role">{person.role}</span>
                                {[].concat(person.message || []).map((text, j) => (
                                    <p key={j}>{text}</p>
                                ))}
                                {person.quote && (
                                    <blockquote className="founder-card__quote">
                                        “{person.quote}”
                                    </blockquote>
                                )}
                            </div>
                        </article>
                    ))}
                </div>

                {founders.groupMessage.length > 0 && (
                    <blockquote className="founders-message page-card">
                        {founders.groupMessage.map((p, i) => (
                            <p key={i}>{p}</p>
                        ))}
                    </blockquote>
                )}
            </section>

            <section className="section cta">
                <h2 className="section__title">¿Quieres ayudarnos?</h2>
                <p className="section__lead">
                    Cada aporte nos permite acompañar a más familias.
                </p>
                <Link to="/donaciones" className="btn btn--primary">
                    Ver cómo donar
                </Link>
            </section>
        </main>
    );
};

export default Home;
