import { useState } from "react";
import { donations, site } from "../data/siteContent";

const CopyButton = ({ value }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(value.replace(/[^\d]/g, "") || value);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
        }
    };

    return (
        <button type="button" className="btn btn--ghost btn--small" onClick={handleCopy}>
            {copied ? "¡Copiado!" : "Copiar número"}
        </button>
    );
};

const Donations = () => {
    return (
        <main className="page">
            <section className="page-header">
                <span className="eyebrow">Donaciones</span>
                <h1>{donations.title}</h1>
                <p>{donations.text}</p>
            </section>

            <section className="accounts-grid">
                {donations.accounts.map((acc, i) => (
                    <article key={i} className="page-card account-card">
                        <span className="eyebrow">{acc.bank}</span>
                        <dl>
                            <div>
                                <dt>Tipo de cuenta</dt>
                                <dd>{acc.type}</dd>
                            </div>
                            <div>
                                <dt>Número</dt>
                                <dd className="account-card__number">{acc.number}</dd>
                            </div>
                            <div>
                                <dt>Titular</dt>
                                <dd>{acc.holder}</dd>
                            </div>
                            {acc.id && (
                                <div>
                                    <dt>Identificación</dt>
                                    <dd>{acc.id}</dd>
                                </div>
                            )}
                        </dl>
                        <CopyButton value={acc.number} />
                    </article>
                ))}
            </section>

            <p className="section__lead donations-after">{donations.afterText}</p>

            {(site.whatsapp || site.contactEmail) && (
                <div className="hero__actions">
                    {site.whatsapp && (
                        <a
                            className="btn btn--primary"
                            href={`https://wa.me/${site.whatsapp}`}
                            target="_blank"
                            rel="noreferrer"
                        >
                            Enviar comprobante por WhatsApp
                        </a>
                    )}
                    {site.contactEmail && (
                        <a className="btn btn--ghost" href={`mailto:${site.contactEmail}`}>
                            {site.contactEmail}
                        </a>
                    )}
                </div>
            )}
        </main>
    );
};

export default Donations;
