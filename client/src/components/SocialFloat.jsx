import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { site } from "../data/siteContent";

// Botones flotantes a las redes de la fundación (esquina inferior derecha)
const SocialFloat = () => {
    const links = [
        site.facebook && { href: site.facebook, label: "Facebook de la fundación", Icon: FaFacebookF, cls: "social-float__btn--fb" },
        site.instagram && { href: site.instagram, label: "Instagram de la fundación", Icon: FaInstagram, cls: "social-float__btn--ig" },
    ].filter(Boolean);

    if (!links.length) return null;

    return (
        <div className="social-float" aria-label="Redes sociales">
            {links.map(({ href, label, Icon, cls }) => (
                <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    title={label}
                    className={`social-float__btn ${cls}`}
                >
                    <Icon aria-hidden="true" />
                </a>
            ))}
        </div>
    );
};

export default SocialFloat;
