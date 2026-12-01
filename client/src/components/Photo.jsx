import { useState } from "react";

// Muestra una foto; si el archivo no existe todavía, muestra la inicial del nombre.
const Photo = ({ src, alt, className = "" }) => {
    const [failed, setFailed] = useState(!src);
    const initial = (alt || "?").replace(/\[.*?\]\s*/g, "").charAt(0) || "M";

    return (
        <div className={`photo ${className}`}>
            {failed ? (
                <span className="photo__placeholder">{initial}</span>
            ) : (
                <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
            )}
        </div>
    );
};

export default Photo;
