import { site } from "../data/siteContent";

const Footer = () => {
    return (
        <footer className="footer">
            <span>© {new Date().getFullYear()} {site.name}</span>
            <div className="footer__links">
                {site.facebook && (
                    <a href={site.facebook} target="_blank" rel="noreferrer">Facebook</a>
                )}
                {site.instagram && (
                    <a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a>
                )}
                {site.contactEmail && <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>}
            </div>
        </footer>
    );
};

export default Footer;
