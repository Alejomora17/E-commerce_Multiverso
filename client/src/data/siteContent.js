/*
 * ============================================================
 *  CONTENIDO DE LA PÁGINA — Fundación Multiverso
 * ============================================================
 *  Aquí se cambia TODO el texto y las fotos del sitio.
 *  No hace falta tocar ningún otro archivo.
 *
 *  FOTOS: copia las imágenes en  client/public/images/
 *  y escribe aquí solo la ruta, por ejemplo: "/images/fundador-1.jpg"
 *  Si una foto aún no existe, la página muestra un recuadro con la
 *  inicial del nombre (no se rompe nada).
 *
 *  Todo lo que dice [PENDIENTE] es un texto de ejemplo que hay que
 *  reemplazar por el real antes de publicar.
 * ============================================================
 */

export const site = {
    name: "Fundación Multiverso",
    logo: "/logo-multiverso.png", // poner el archivo en client/public/
    contactEmail: "", // ej: "contacto@fundacionmultiverso.org" (vacío = no se muestra)
    instagram: "", // ej: "https://instagram.com/fundacionmultiverso"
    whatsapp: "", // ej: "573001234567" (con 57, sin espacios ni +)
};

export const hero = {
    eyebrow: "Fundación Multiverso",
    title: "Cuidamos a quienes siempre cuidan.",
    text:
        "Somos una fundación que acompaña a cuidadores, niños y personas con discapacidad, y a sus familias, para que nadie tenga que recorrer este camino solo.",
    // Tarjeta destacada a la derecha del inicio
    cardTitle: "Nuestro propósito",
    cardText:
        "Tejemos oportunidades para quienes cuidan y para quienes más lo necesitan.",
};

export const about = {
    title: "Quiénes somos",
    paragraphs: [
        "Fundación Multiverso nace de la experiencia de padres cuidadores y de personas que decidieron unirse para acompañar a otras familias. Sabemos lo que significa cuidar, y por eso entendemos que quien cuida también necesita ser cuidado.",
        "En Fundación Multiverso creemos en un mundo donde el cuidado también se cuida, donde la inclusión es real y donde cada persona tiene la posibilidad de vivir con dignidad, autonomía y esperanza.",
    ],
};

export const mission = {
    title: "Misión",
    // Cada elemento es un párrafo
    text: [
        "Trabajamos por mejorar la calidad de vida de personas con discapacidad, sus familias y cuidadores, promoviendo su bienestar integral, inclusión social y autonomía económica a través de proyectos sostenibles, humanos y transformadores.",
        "Creemos en el poder del cuidado, la equidad y las oportunidades para todos.",
    ],
};

export const vision = {
    title: "Visión",
    text: [
        "Ser una fundación referente en Colombia por transformar la vida de cuidadores y personas en condición de vulnerabilidad, generando modelos de proyectos sostenibles, inclusivos y replicables, que visibilicen el rol del cuidador y construyan una sociedad más justa, consciente y solidaria.",
    ],
};

/* ---------- Los niños que inspiraron la fundación ---------- */
export const inspiration = {
    title: "Nuestra inspiración",
    text:
        "Santiago y Yann Camilo son el corazón de Multiverso. Por ellos aprendimos que quien cuida también necesita ser cuidado, y que una vida en torno a la discapacidad también puede ser una vida feliz.",
    kids: [
        {
            name: "Santiago Morales Vega",
            photo: "/images/nino-1.jpg",
            caption: "", // frase corta opcional debajo de la foto
        },
        {
            name: "Yann Camilo Morales Vega",
            photo: "/images/nino-2.jpg",
            caption: "",
        },
    ],
};

/* ---------- Fundadores y su mensaje ---------- */
export const founders = {
    title: "Nuestros fundadores",
    // Mensaje grupal opcional (déjalo vacío [] si no hay)
    groupMessage: [],
    people: [
        // Cada fundador: foto, nombre, rol, su mensaje y una frase opcional.
        // Para agregar otro, copia un bloque { ... } completo.
        {
            name: "Leidy Miled Vega Mojica",
            role: "Fundadora",
            photo: "/images/fundadora-leidy-vega.jpg",
            // Cada elemento de la lista es un párrafo
            message: [
                "Soy madre de dos niños con discapacidad y cuidadora desde hace 21 años. A lo largo de este camino he vivido muchas etapas: años completamente dedicada a diagnósticos, clínicas y terapias; mucho tiempo en casa cuidando de mis hijos y, más recientemente, trabajando y desarrollando otros proyectos, sin dejar de lado mi rol de madre y cuidadora.",
                "Por eso sé lo que significa cuidar. Sé del amor, la entrega y los retos que implica, pero también he aprendido algo muy importante: quien cuida también necesita ser cuidado.",
                "De esa experiencia, y de entender que no tenemos por qué vivir este camino solos, nace Multiverso: un espacio para acompañar, apoyar y crear nuevas posibilidades para quienes cuidan.",
            ],
            quote:
                "Porque una vida en torno a la discapacidad también puede ser una vida feliz. La mía tiene retos, caos, mucho amor y, sobre todo, infinitas razones para sonreír. 🩷🩵",
        },
        {
            name: "Camilo Alejandro Morales Torres",
            role: "Fundador",
            photo: "/images/fundador-camilo-morales.jpg",
            message: [
                "Quizás nuestras historias sean diferentes, pero hay algo que nos une: el amor y la lucha por quienes amamos y cuidamos.",
                "Hoy también necesitamos pensar en nosotros, en nuestros sueños, nuestro bienestar y en las oportunidades para crecer, emprender y aportar a la economía de nuestros hogares.",
                "Porque quienes cuidamos también merecemos ser cuidados, tener oportunidades y construir nuestro propio futuro.",
                "Soy padre cuidador de dos hijos con discapacidad. Ellos no eligieron su condición, yo tampoco elegí este camino; simplemente nos correspondió recorrerlo juntos. Durante mucho tiempo me pregunté «¿por qué a nosotros?». Hoy he aprendido a preguntarme «¿para qué?». Y en esa respuesta encontré un propósito: transformar nuestra historia en oportunidades para otras familias.",
            ],
            quote: "",
        },
        {
            name: "Germán Augusto Vega Mojica",
            role: "Fundador",
            photo: "/images/fundador-german-vega.jpg",
            message:
                "Mi vocación es servir; mi manera, hacer que las cosas pasen. Por eso estoy en Multiverso.",
            quote:
                "La inteligencia es la capacidad de resolver problemas; la sabiduría es la capacidad de saber qué problemas vale la pena resolver.",
        },
    ],
};

/* ---------- Donaciones ---------- */
export const donations = {
    title: "Haz tu donación",
    text:
        "Tu aporte, por pequeño que sea, nos ayuda a acompañar a más familias. Por ahora recibimos donaciones por transferencia a la siguiente cuenta:",
    // Puedes poner una o varias cuentas (Bancolombia, Nequi, Daviplata...)
    accounts: [
        {
            bank: "[PENDIENTE] Banco",
            type: "[PENDIENTE] Ahorros / Corriente",
            number: "[PENDIENTE] 000-000000-00",
            holder: "[PENDIENTE] Fundación Multiverso",
            id: "[PENDIENTE] NIT 000.000.000-0",
        },
    ],
    afterText:
        "Si quieres, envíanos el comprobante para agradecerte personalmente. ¡Gracias por ser parte de este multiverso!",
};
